/**
 * Save-time validation for flows.
 *
 * Run before activation (not on every draft save) — drafts are
 * intentionally allowed to be incomplete so users can save progress
 * mid-build. The builder calls these from BOTH client (so the user
 * sees issues live) and server (so a broken POST/PUT can't slip in
 * via direct API call).
 *
 * Issues carry `messageKey` + optional `messageParams` for i18n.
 * UI code translates via `translateValidationIssues(issues, t)`.
 */

import { INTERACTIVE_LIMITS } from "@/lib/whatsapp/meta-api";
import { AUTO_ADVANCING_NODE_TYPES, MAX_AUTO_ADVANCING_CHAIN } from "./types";

export interface ValidationIssue {
  severity: "error" | "warning";
  scope: "flow" | "trigger" | "node";
  /** Stable node_key the issue is attached to, when scope === 'node'. */
  node_key?: string;
  /** Dotted path to the bad field, e.g. 'buttons.0.title'. */
  field?: string;
  messageKey: string;
  messageParams?: Record<string, string | number>;
}

export type TranslateFn = (
  key: string,
  params?: Record<string, string | number>,
) => string;

export interface TranslatedValidationIssue extends ValidationIssue {
  message: string;
}

export function translateValidationIssues(
  issues: ValidationIssue[],
  t: TranslateFn,
): TranslatedValidationIssue[] {
  return issues.map((issue) => ({
    ...issue,
    message: t(issue.messageKey, issue.messageParams),
  }));
}

interface FlowInput {
  name: string;
  trigger_type: "keyword" | "first_inbound_message" | "manual";
  trigger_config: Record<string, unknown>;
  entry_node_id: string | null;
}

interface NodeInput {
  node_key: string;
  node_type: string;
  config: Record<string, unknown>;
}

export function validateFlowForActivation(
  flow: FlowInput,
  nodes: NodeInput[],
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (!flow.name || !flow.name.trim()) {
    issues.push({
      severity: "error",
      scope: "flow",
      field: "name",
      messageKey: "flows.validation.flow.nameRequired",
    });
  }

  issues.push(...validateTrigger(flow.trigger_type, flow.trigger_config));

  if (!flow.entry_node_id) {
    issues.push({
      severity: "error",
      scope: "flow",
      field: "entry_node_id",
      messageKey: "flows.validation.flow.entryNodeRequired",
    });
  }

  const keys = new Set(nodes.map((n) => n.node_key));
  if (nodes.length === 0) {
    issues.push({
      severity: "error",
      scope: "flow",
      messageKey: "flows.validation.flow.noNodes",
    });
  }

  if (flow.entry_node_id && !keys.has(flow.entry_node_id)) {
    issues.push({
      severity: "error",
      scope: "flow",
      field: "entry_node_id",
      messageKey: "flows.validation.flow.entryNodeNotFound",
      messageParams: { key: flow.entry_node_id },
    });
  }

  const seen = new Set<string>();
  for (const n of nodes) {
    if (seen.has(n.node_key)) {
      issues.push({
        severity: "error",
        scope: "node",
        node_key: n.node_key,
        messageKey: "flows.validation.flow.duplicateNodeKey",
        messageParams: { key: n.node_key },
      });
    }
    seen.add(n.node_key);
  }

  for (const n of nodes) {
    issues.push(...validateNode(n, keys));
  }

  if (flow.entry_node_id && keys.has(flow.entry_node_id)) {
    const reached = reachableFromEntry(flow.entry_node_id, nodes);
    for (const n of nodes) {
      if (!reached.has(n.node_key)) {
        issues.push({
          severity: "warning",
          scope: "node",
          node_key: n.node_key,
          messageKey: "flows.validation.flow.unreachableNode",
          messageParams: { key: n.node_key },
        });
      }
    }
  }

  for (const cycle of findAutoAdvancingCycles(nodes)) {
    issues.push({
      severity: "error",
      scope: "node",
      node_key: cycle[0],
      messageKey: "flows.validation.flow.autoAdvanceCycle",
      messageParams: { keys: cycle.join(", ") },
    });
  }

  const longestChain = longestAutoAdvancingChain(nodes);
  if (longestChain && longestChain.length > MAX_AUTO_ADVANCING_CHAIN) {
    issues.push({
      severity: "error",
      scope: "node",
      node_key: longestChain.start,
      messageKey: "flows.validation.flow.autoAdvanceChainTooLong",
      messageParams: {
        key: longestChain.start,
        count: longestChain.length,
        max: MAX_AUTO_ADVANCING_CHAIN,
      },
    });
  }

  return issues;
}

export function longestAutoAdvancingChain(
  nodes: NodeInput[],
): { start: string; length: number } | null {
  const autoNodes = new Map<string, NodeInput>();
  for (const n of nodes) {
    if (AUTO_ADVANCING_NODE_TYPES.has(n.node_type) && !autoNodes.has(n.node_key)) {
      autoNodes.set(n.node_key, n);
    }
  }
  const chainLength = new Map<string, number>();
  const inProgress = new Set<string>();
  const lengthFrom = (key: string): number => {
    const known = chainLength.get(key);
    if (known !== undefined) return known;
    if (inProgress.has(key)) return 0;
    inProgress.add(key);
    let longestNext = 0;
    for (const next of outgoingEdges(autoNodes.get(key)!)) {
      if (autoNodes.has(next)) longestNext = Math.max(longestNext, lengthFrom(next));
    }
    inProgress.delete(key);
    chainLength.set(key, longestNext + 1);
    return longestNext + 1;
  };

  let longest: { start: string; length: number } | null = null;
  for (const key of autoNodes.keys()) {
    const length = lengthFrom(key);
    if (!longest || length > longest.length) longest = { start: key, length };
  }
  return longest;
}

export function findAutoAdvancingCycles(nodes: NodeInput[]): string[][] {
  const autoNodes = new Map<string, NodeInput>();
  for (const n of nodes) {
    if (AUTO_ADVANCING_NODE_TYPES.has(n.node_type) && !autoNodes.has(n.node_key)) {
      autoNodes.set(n.node_key, n);
    }
  }
  const successors = (key: string): string[] =>
    outgoingEdges(autoNodes.get(key)!).filter((next) => autoNodes.has(next));

  const index = new Map<string, number>();
  const lowLink = new Map<string, number>();
  const onStack = new Set<string>();
  const stack: string[] = [];
  const cycles: string[][] = [];
  let counter = 0;

  const visit = (key: string): void => {
    index.set(key, counter);
    lowLink.set(key, counter);
    counter += 1;
    stack.push(key);
    onStack.add(key);
    for (const next of successors(key)) {
      if (!index.has(next)) {
        visit(next);
        lowLink.set(key, Math.min(lowLink.get(key)!, lowLink.get(next)!));
      } else if (onStack.has(next)) {
        lowLink.set(key, Math.min(lowLink.get(key)!, index.get(next)!));
      }
    }
    if (lowLink.get(key) !== index.get(key)) return;
    const component: string[] = [];
    let member: string;
    do {
      member = stack.pop()!;
      onStack.delete(member);
      component.push(member);
    } while (member !== key);
    if (component.length > 1 || successors(key).includes(key)) {
      const inNodeOrder = [...autoNodes.keys()].filter((k) => component.includes(k));
      cycles.push(inNodeOrder);
    }
  };

  for (const key of autoNodes.keys()) {
    if (!index.has(key)) visit(key);
  }
  return cycles;
}

// ============================================================
// Trigger
// ============================================================

function validateTrigger(
  trigger_type: FlowInput["trigger_type"],
  trigger_config: Record<string, unknown>,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (trigger_type === "keyword") {
    const keywords = Array.isArray(trigger_config.keywords)
      ? (trigger_config.keywords as unknown[])
      : null;
    if (!keywords || keywords.length === 0) {
      issues.push({
        severity: "error",
        scope: "trigger",
        field: "trigger_config.keywords",
        messageKey: "flows.validation.trigger.keywordsRequired",
      });
    } else {
      const blanks = keywords.filter(
        (k) => typeof k !== "string" || !k.trim(),
      ).length;
      if (blanks > 0) {
        issues.push({
          severity: "warning",
          scope: "trigger",
          field: "trigger_config.keywords",
          messageKey:
            blanks === 1
              ? "flows.validation.trigger.blankKeywords"
              : "flows.validation.trigger.blankKeywords_plural",
          messageParams: { count: blanks },
        });
      }
    }
  }

  return issues;
}

function validateNode(
  node: NodeInput,
  knownKeys: Set<string>,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  switch (node.node_type) {
    case "start": {
      const cfg = node.config as { next_node_key?: string };
      if (!cfg.next_node_key) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "next_node_key",
          messageKey: "flows.validation.node.startNextRequired",
        });
      } else if (!knownKeys.has(cfg.next_node_key)) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "next_node_key",
          messageKey: "flows.validation.node.startNextNotFound",
          messageParams: { key: cfg.next_node_key },
        });
      }
      break;
    }

    case "send_message": {
      const cfg = node.config as { text?: string; next_node_key?: string };
      if (!cfg.text?.trim()) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "text",
          messageKey: "flows.validation.node.sendMessageTextRequired",
        });
      }
      if (!cfg.next_node_key) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "next_node_key",
          messageKey: "flows.validation.node.sendMessageNextRequired",
        });
      } else if (!knownKeys.has(cfg.next_node_key)) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "next_node_key",
          messageKey: "flows.validation.node.sendMessageNextNotFound",
          messageParams: { key: cfg.next_node_key },
        });
      }
      break;
    }

    case "send_media": {
      const cfg = node.config as {
        media_type?: "image" | "video" | "document";
        media_url?: string;
        caption?: string;
        next_node_key?: string;
      };
      if (
        !cfg.media_type ||
        !["image", "video", "document"].includes(cfg.media_type)
      ) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "media_type",
          messageKey: "flows.validation.node.sendMediaTypeRequired",
        });
      }
      if (!cfg.media_url?.trim()) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "media_url",
          messageKey: "flows.validation.node.sendMediaFileRequired",
        });
      }
      if (cfg.caption && cfg.caption.length > INTERACTIVE_LIMITS.bodyMaxLength) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "caption",
          messageKey: "flows.validation.node.sendMediaCaptionTooLong",
          messageParams: { max: INTERACTIVE_LIMITS.bodyMaxLength },
        });
      }
      if (!cfg.next_node_key) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "next_node_key",
          messageKey: "flows.validation.node.sendMediaNextRequired",
        });
      } else if (!knownKeys.has(cfg.next_node_key)) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "next_node_key",
          messageKey: "flows.validation.node.sendMediaNextNotFound",
          messageParams: { key: cfg.next_node_key },
        });
      }
      break;
    }

    case "send_buttons": {
      const cfg = node.config as {
        text?: string;
        buttons?: Array<{
          reply_id?: string;
          title?: string;
          next_node_key?: string;
        }>;
      };
      if (!cfg.text?.trim()) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "text",
          messageKey: "flows.validation.node.sendButtonsTextRequired",
        });
      }
      const btns = cfg.buttons ?? [];
      if (btns.length < 1) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "buttons",
          messageKey: "flows.validation.node.sendButtonsMinButtons",
        });
      }
      if (btns.length > INTERACTIVE_LIMITS.maxButtons) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "buttons",
          messageKey: "flows.validation.node.sendButtonsMaxButtons",
          messageParams: { max: INTERACTIVE_LIMITS.maxButtons },
        });
      }
      const seenIds = new Set<string>();
      btns.forEach((b, i) => {
        const field = `buttons.${i}`;
        const index = i + 1;
        if (!b.reply_id?.trim()) {
          issues.push({
            severity: "error",
            scope: "node",
            node_key: node.node_key,
            field: `${field}.reply_id`,
            messageKey: "flows.validation.node.buttonReplyIdRequired",
            messageParams: { index },
          });
        } else if (seenIds.has(b.reply_id)) {
          issues.push({
            severity: "error",
            scope: "node",
            node_key: node.node_key,
            field: `${field}.reply_id`,
            messageKey: "flows.validation.node.buttonDuplicateReplyId",
            messageParams: { id: b.reply_id },
          });
        }
        if (b.reply_id) seenIds.add(b.reply_id);

        if (!b.title?.trim()) {
          issues.push({
            severity: "error",
            scope: "node",
            node_key: node.node_key,
            field: `${field}.title`,
            messageKey: "flows.validation.node.buttonTitleRequired",
            messageParams: { index },
          });
        } else if (b.title.length > INTERACTIVE_LIMITS.buttonTitleMaxLength) {
          issues.push({
            severity: "error",
            scope: "node",
            node_key: node.node_key,
            field: `${field}.title`,
            messageKey: "flows.validation.node.buttonTitleTooLong",
            messageParams: {
              index,
              max: INTERACTIVE_LIMITS.buttonTitleMaxLength,
            },
          });
        }

        if (!b.next_node_key) {
          issues.push({
            severity: "error",
            scope: "node",
            node_key: node.node_key,
            field: `${field}.next_node_key`,
            messageKey: "flows.validation.node.buttonNextRequired",
            messageParams: { index },
          });
        } else if (!knownKeys.has(b.next_node_key)) {
          issues.push({
            severity: "error",
            scope: "node",
            node_key: node.node_key,
            field: `${field}.next_node_key`,
            messageKey: "flows.validation.node.buttonNextNotFound",
            messageParams: { index, key: b.next_node_key },
          });
        }
      });
      break;
    }

    case "send_list": {
      const cfg = node.config as {
        text?: string;
        button_label?: string;
        sections?: Array<{
          title?: string;
          rows?: Array<{
            reply_id?: string;
            title?: string;
            description?: string;
            next_node_key?: string;
          }>;
        }>;
      };
      if (!cfg.text?.trim()) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "text",
          messageKey: "flows.validation.node.sendListTextRequired",
        });
      }
      if (!cfg.button_label?.trim()) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "button_label",
          messageKey: "flows.validation.node.sendListButtonLabelRequired",
        });
      }
      const sections = cfg.sections ?? [];
      const totalRows = sections.reduce(
        (sum, s) => sum + (s.rows?.length ?? 0),
        0,
      );
      if (totalRows < 1) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "sections",
          messageKey: "flows.validation.node.sendListMinRows",
        });
      }
      if (totalRows > INTERACTIVE_LIMITS.maxListRowsTotal) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "sections",
          messageKey: "flows.validation.node.sendListMaxRows",
          messageParams: { max: INTERACTIVE_LIMITS.maxListRowsTotal },
        });
      }
      const seenIds = new Set<string>();
      sections.forEach((section, si) => {
        const rows = section.rows ?? [];
        rows.forEach((row, ri) => {
          const field = `sections.${si}.rows.${ri}`;
          const rowNum = ri + 1;
          const sectionNum = si + 1;
          if (!row.reply_id?.trim()) {
            issues.push({
              severity: "error",
              scope: "node",
              node_key: node.node_key,
              field: `${field}.reply_id`,
              messageKey: "flows.validation.node.listRowReplyIdRequired",
              messageParams: { row: rowNum, section: sectionNum },
            });
          } else if (seenIds.has(row.reply_id)) {
            issues.push({
              severity: "error",
              scope: "node",
              node_key: node.node_key,
              field: `${field}.reply_id`,
              messageKey: "flows.validation.node.listDuplicateReplyId",
              messageParams: { id: row.reply_id },
            });
          }
          if (row.reply_id) seenIds.add(row.reply_id);

          if (!row.title?.trim()) {
            issues.push({
              severity: "error",
              scope: "node",
              node_key: node.node_key,
              field: `${field}.title`,
              messageKey: "flows.validation.node.listRowTitleRequired",
              messageParams: { row: rowNum },
            });
          } else if (
            row.title.length > INTERACTIVE_LIMITS.listRowTitleMaxLength
          ) {
            issues.push({
              severity: "error",
              scope: "node",
              node_key: node.node_key,
              field: `${field}.title`,
              messageKey: "flows.validation.node.listRowTitleTooLong",
              messageParams: {
                row: rowNum,
                max: INTERACTIVE_LIMITS.listRowTitleMaxLength,
              },
            });
          }
          if (
            row.description &&
            row.description.length >
              INTERACTIVE_LIMITS.listRowDescriptionMaxLength
          ) {
            issues.push({
              severity: "error",
              scope: "node",
              node_key: node.node_key,
              field: `${field}.description`,
              messageKey: "flows.validation.node.listRowDescriptionTooLong",
              messageParams: {
                row: rowNum,
                max: INTERACTIVE_LIMITS.listRowDescriptionMaxLength,
              },
            });
          }
          if (!row.next_node_key) {
            issues.push({
              severity: "error",
              scope: "node",
              node_key: node.node_key,
              field: `${field}.next_node_key`,
              messageKey: "flows.validation.node.listRowNextRequired",
              messageParams: { row: rowNum },
            });
          } else if (!knownKeys.has(row.next_node_key)) {
            issues.push({
              severity: "error",
              scope: "node",
              node_key: node.node_key,
              field: `${field}.next_node_key`,
              messageKey: "flows.validation.node.listRowNextNotFound",
              messageParams: { row: rowNum, key: row.next_node_key },
            });
          }
        });
      });
      break;
    }

    case "collect_input": {
      const cfg = node.config as {
        prompt_text?: string;
        var_key?: string;
        next_node_key?: string;
      };
      if (!cfg.prompt_text?.trim()) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "prompt_text",
          messageKey: "flows.validation.node.collectInputPromptRequired",
        });
      }
      if (!cfg.var_key?.trim()) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "var_key",
          messageKey: "flows.validation.node.collectInputVarKeyRequired",
        });
      } else if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(cfg.var_key)) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "var_key",
          messageKey: "flows.validation.node.collectInputVarKeyInvalid",
          messageParams: { key: cfg.var_key },
        });
      }
      if (!cfg.next_node_key) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "next_node_key",
          messageKey: "flows.validation.node.collectInputNextRequired",
        });
      } else if (!knownKeys.has(cfg.next_node_key)) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "next_node_key",
          messageKey: "flows.validation.node.collectInputNextNotFound",
          messageParams: { key: cfg.next_node_key },
        });
      }
      break;
    }

    case "condition": {
      const cfg = node.config as {
        subject?: "var" | "tag" | "contact_field";
        subject_key?: string;
        operator?: "equals" | "contains" | "present" | "absent";
        value?: string;
        true_next?: string;
        false_next?: string;
      };
      if (!cfg.subject || !["var", "tag", "contact_field"].includes(cfg.subject)) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "subject",
          messageKey: "flows.validation.node.conditionSubjectRequired",
        });
      }
      if (!cfg.subject_key?.trim()) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "subject_key",
          messageKey: "flows.validation.node.conditionSubjectKeyRequired",
        });
      }
      if (
        !cfg.operator ||
        !["equals", "contains", "present", "absent"].includes(cfg.operator)
      ) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "operator",
          messageKey: "flows.validation.node.conditionOperatorRequired",
        });
      } else if (
        (cfg.operator === "equals" || cfg.operator === "contains") &&
        (cfg.value === undefined || cfg.value === "")
      ) {
        issues.push({
          severity: "warning",
          scope: "node",
          node_key: node.node_key,
          field: "value",
          messageKey: "flows.validation.node.conditionValueEmpty",
          messageParams: { operator: cfg.operator },
        });
      }
      for (const branch of ["true_next", "false_next"] as const) {
        const key = cfg[branch];
        const branchLabel = branch === "true_next" ? "true" : "false";
        if (!key) {
          issues.push({
            severity: "error",
            scope: "node",
            node_key: node.node_key,
            field: branch,
            messageKey: "flows.validation.node.conditionBranchRequired",
            messageParams: { branch: branchLabel },
          });
        } else if (!knownKeys.has(key)) {
          issues.push({
            severity: "error",
            scope: "node",
            node_key: node.node_key,
            field: branch,
            messageKey: "flows.validation.node.conditionBranchNotFound",
            messageParams: { branch: branchLabel, key },
          });
        }
      }
      break;
    }

    case "set_tag": {
      const cfg = node.config as {
        mode?: "add" | "remove";
        tag_id?: string;
        next_node_key?: string;
      };
      if (!cfg.mode || !["add", "remove"].includes(cfg.mode)) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "mode",
          messageKey: "flows.validation.node.setTagModeRequired",
        });
      }
      if (!cfg.tag_id) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "tag_id",
          messageKey: "flows.validation.node.setTagTagRequired",
        });
      }
      if (!cfg.next_node_key) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "next_node_key",
          messageKey: "flows.validation.node.setTagNextRequired",
        });
      } else if (!knownKeys.has(cfg.next_node_key)) {
        issues.push({
          severity: "error",
          scope: "node",
          node_key: node.node_key,
          field: "next_node_key",
          messageKey: "flows.validation.node.setTagNextNotFound",
          messageParams: { key: cfg.next_node_key },
        });
      }
      break;
    }

    case "handoff":
    case "end":
      break;

    default:
      issues.push({
        severity: "error",
        scope: "node",
        node_key: node.node_key,
        messageKey: "flows.validation.node.unknownType",
        messageParams: { type: node.node_type },
      });
  }

  return issues;
}

export function reachableFromEntry(
  entryKey: string,
  nodes: NodeInput[],
): Set<string> {
  const byKey = new Map<string, NodeInput>();
  for (const n of nodes) byKey.set(n.node_key, n);

  const visited = new Set<string>();
  const queue: string[] = [entryKey];
  while (queue.length > 0) {
    const key = queue.shift() as string;
    if (visited.has(key)) continue;
    visited.add(key);
    const node = byKey.get(key);
    if (!node) continue;
    for (const next of outgoingEdges(node)) {
      if (!visited.has(next)) queue.push(next);
    }
  }
  return visited;
}

function outgoingEdges(node: NodeInput): string[] {
  switch (node.node_type) {
    case "start":
    case "send_message":
    case "send_media":
    case "collect_input":
    case "set_tag": {
      const cfg = node.config as { next_node_key?: string };
      return cfg.next_node_key ? [cfg.next_node_key] : [];
    }
    case "condition": {
      const cfg = node.config as {
        true_next?: string;
        false_next?: string;
      };
      const out: string[] = [];
      if (cfg.true_next) out.push(cfg.true_next);
      if (cfg.false_next) out.push(cfg.false_next);
      return out;
    }
    case "send_buttons": {
      const cfg = node.config as {
        buttons?: Array<{ next_node_key?: string }>;
      };
      return (cfg.buttons ?? [])
        .map((b) => b.next_node_key)
        .filter((k): k is string => !!k);
    }
    case "send_list": {
      const cfg = node.config as {
        sections?: Array<{ rows?: Array<{ next_node_key?: string }> }>;
      };
      const out: string[] = [];
      for (const s of cfg.sections ?? []) {
        for (const r of s.rows ?? []) {
          if (r.next_node_key) out.push(r.next_node_key);
        }
      }
      return out;
    }
    case "handoff":
    case "end":
    default:
      return [];
  }
}

import type {
  AutomationStepConfig,
  AutomationStepType,
  AutomationTriggerConfig,
  AutomationTriggerType,
} from '@/types';

import type { TranslateFn } from './trigger-meta';

export type TemplateSlug =
  | 'welcome_message'
  | 'out_of_office'
  | 'lead_qualifier'
  | 'follow_up_reminder';

export interface TemplateStepSeed {
  step_type: AutomationStepType;
  step_config: AutomationStepConfig;
  branch?: 'yes' | 'no' | null;
  /** Index (within this seed list) of the Condition parent, if nested. */
  parent_index?: number | null;
}

export interface AutomationTemplateDefinition {
  slug: TemplateSlug;
  name: string;
  description: string;
  trigger_type: AutomationTriggerType;
  trigger_config: AutomationTriggerConfig;
  steps: TemplateStepSeed[];
}

const TEMPLATE_UI_KEYS: Record<
  TemplateSlug,
  { name: string; description: string }
> = {
  welcome_message: {
    name: 'automations.templates.welcomeMessage',
    description: 'automations.templates.descriptions.welcomeMessage',
  },
  out_of_office: {
    name: 'automations.templates.outOfOffice',
    description: 'automations.templates.descriptions.outOfOffice',
  },
  lead_qualifier: {
    name: 'automations.templates.leadQualifier',
    description: 'automations.templates.descriptions.leadQualifier',
  },
  follow_up_reminder: {
    name: 'automations.templates.followUpReminder',
    description: 'automations.templates.descriptions.followUpReminder',
  },
};

/** Catalog keys for the message texts (by seed index) and keyword lists
 *  of each template, so the builder opens them in the user's locale. */
const TEMPLATE_CONTENT_KEYS: Record<
  TemplateSlug,
  { texts: Record<number, string>; keywords?: string }
> = {
  welcome_message: {
    texts: { 0: 'automations.templates.content.welcomeMessageText' },
  },
  out_of_office: {
    texts: { 1: 'automations.templates.content.outOfOfficeText' },
  },
  lead_qualifier: {
    texts: { 0: 'automations.templates.content.leadQualifierText' },
    keywords: 'automations.templates.content.leadQualifierKeywords',
  },
  follow_up_reminder: {
    texts: { 1: 'automations.templates.content.followUpReminderText' },
  },
};

export function getLocalizedTemplateContent(
  slug: TemplateSlug,
  t: TranslateFn,
): Pick<AutomationTemplateDefinition, 'steps' | 'trigger_config'> {
  const def = AUTOMATION_TEMPLATES[slug];
  const keys = TEMPLATE_CONTENT_KEYS[slug];
  const steps = def.steps.map((seed, idx) => {
    const key = keys.texts[idx];
    if (!key) return seed;
    return {
      ...seed,
      step_config: { ...seed.step_config, text: t(key) } as AutomationStepConfig,
    };
  });
  const trigger_config = keys.keywords
    ? {
        ...def.trigger_config,
        keywords: t(keys.keywords)
          .split(',')
          .map((k) => k.trim())
          .filter(Boolean),
      }
    : def.trigger_config;
  return { steps, trigger_config };
}

export function getAutomationTemplateMeta(
  t: TranslateFn,
): Record<TemplateSlug, { name: string; description: string }> {
  return (Object.keys(TEMPLATE_UI_KEYS) as TemplateSlug[]).reduce(
    (acc, slug) => {
      acc[slug] = {
        name: t(TEMPLATE_UI_KEYS[slug].name),
        description: t(TEMPLATE_UI_KEYS[slug].description),
      };
      return acc;
    },
    {} as Record<TemplateSlug, { name: string; description: string }>,
  );
}

export const AUTOMATION_TEMPLATES: Record<TemplateSlug, AutomationTemplateDefinition> = {
  welcome_message: {
    slug: 'welcome_message',
    name: 'Welcome Message',
    description: 'Auto-reply to first-time contacts with a greeting.',
    // first_inbound_message (added in PR #33) catches both brand-new
    // contacts AND manually-added/imported contacts on their first-ever
    // reply, which is what a user setting up a "welcome" automation
    // almost always wants. new_contact_created would miss the
    // manually-imported case.
    trigger_type: 'first_inbound_message',
    trigger_config: {},
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text: "Hi! 👋 Thanks for reaching out. We'll get back to you shortly.",
        },
      },
      {
        step_type: 'add_tag',
        step_config: { tag_id: '' },
      },
    ],
  },
  out_of_office: {
    slug: 'out_of_office',
    name: 'Out of Office',
    description: 'Auto-reply during off-hours so nobody is left waiting.',
    trigger_type: 'new_message_received',
    trigger_config: {},
    steps: [
      {
        step_type: 'condition',
        step_config: {
          subject: 'time_of_day',
          operand: '18:00-09:00',
        },
      },
      {
        step_type: 'send_message',
        step_config: {
          text:
            "Thanks for your message! Our team is offline right now (9am–6pm) and will reply first thing tomorrow.",
        },
        parent_index: 0,
        branch: 'yes',
      },
    ],
  },
  lead_qualifier: {
    slug: 'lead_qualifier',
    name: 'Lead Qualifier',
    description: 'Ask qualification questions to filter inbound leads.',
    trigger_type: 'keyword_match',
    trigger_config: {
      keywords: ['pricing', 'quote', 'buy'],
      match_type: 'contains',
    },
    steps: [
      {
        step_type: 'send_message',
        step_config: {
          text:
            "Great — happy to help with pricing! Quick question: roughly how many seats are you looking for?",
        },
      },
      {
        step_type: 'wait',
        step_config: { amount: 10, unit: 'minutes' },
      },
      {
        step_type: 'assign_conversation',
        step_config: { mode: 'round_robin' },
      },
    ],
  },
  follow_up_reminder: {
    slug: 'follow_up_reminder',
    name: 'Follow-up Reminder',
    description: 'Send a nudge if a contact has not replied within 24 hours.',
    trigger_type: 'new_message_received',
    trigger_config: {},
    steps: [
      {
        step_type: 'wait',
        step_config: { amount: 1, unit: 'days' },
      },
      {
        step_type: 'send_message',
        step_config: {
          text:
            "Just circling back — did you have any other questions for us? Happy to help!",
        },
      },
    ],
  },
};

export function getTemplate(slug: string): AutomationTemplateDefinition | null {
  return AUTOMATION_TEMPLATES[slug as TemplateSlug] ?? null;
}

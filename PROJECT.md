# CRM — Guia do Projeto (fork aqueleroni)

> **Leia este arquivo antes de qualquer tarefa.** Documenta o contexto do fork,
> customizações já feitas, setup local e fluxos que o agente deve seguir.
>
> **Manutenção contínua:** o agente deve **atualizar este arquivo ao final de
> cada tarefa relevante** — novas customizações, decisões, setup, integrações,
> problemas resolvidos. Objetivo: qualquer chat novo tenha contexto completo.

## Identidade

| Item | Valor |
|------|-------|
| **Produto base** | [wacrm](https://github.com/ArnasDon/wacrm) — CRM self-hosted para WhatsApp |
| **Marca do fork** | **Wp CRM** (nome padrão; white-label por conta em Configurações) |
| **Fork** | `https://github.com/aqueleroni/wacrm.git` (`origin`) |
| **Upstream (criador)** | `https://github.com/ArnasDon/wacrm.git` (`upstream`) |
| **Stack** | Next.js 16 (App Router), React 19, TypeScript, Tailwind v4, Supabase |
| **Idioma do usuário** | Português (BR) — responder sempre em PT-BR |

## Setup local

```bash
npm install
cp .env.local.example .env.local   # credenciais em .env.local (NUNCA commitar)
npm run dev                          # http://localhost:3000
```

- **Supabase project ref:** `tvssbeqafnodzvgzfbsp`
- **MCP Supabase:** configurado em `.cursor/mcp.json`
- **Agent Skills:** `.agents/skills/supabase` e `supabase-postgres-best-practices`
- **Migrations:** `supabase/migrations/` (001–**067** + `20260723230245_account_scoped_message_templates`) — no remoto também existem `046–048` Instagram (fora do repo do fork); próximas do creator devem continuar em **064+**. Rodar novas via MCP (`project-0-CRM-supabase-crm` → `apply_migration`) após sync upstream
- **Node:** `>= 22.12` (`engines` no `package.json`, exigência do upstream desde out/2026)
- **Ignorados no git:** `.codex/`, `supabase/.temp/` (ver `.gitignore`)
- **Locale padrão:** `NEXT_PUBLIC_LOCALE=pt-BR` em `.env.local`
- **Sem senha padrão** — conta criada em `/signup`

## Git — manter fork atualizado sem perder customizações

```bash
git fetch upstream
git merge upstream/main
# resolver conflitos (priorizar manter customizações deste fork + código novo do upstream)
git push origin main
```

**Regras:**
1. **Sempre commitar** customizações no fork antes de fazer merge upstream
2. Conflitos prováveis em arquivos que customizamos (auth, sidebar, branding, i18n, layout)
3. **Nunca commitar:** `.env.local`, chaves API, arquivos `.tmp_*`, `.apply_*`, `.mcp_*`
4. `upstream` já está configurado — não recriar

## Customizações deste fork (não sobrescrever sem pedir)

| Área | Arquivo(s) | O que foi feito |
|------|------------|-----------------|
| Auth UX | `login/page.tsx`, `signup/page.tsx`, `reset-password/page.tsx` | Toggle olho show/hide senha (reset-password do upstream convertido para `useT()` + olho) |
| i18n | `src/i18n/` | Locale padrão `pt-BR`; catálogos EN + PT-BR (~800+ chaves); `I18nProvider` + `useT()` / `t()` |
| i18n módulos | auth, layout, settings, dashboard, contacts, inbox, pipelines, broadcasts, automations, flows, agents, etc. | UI traduzida via `useT()` |
| i18n AI settings | `ai-config.tsx`, `ai-knowledge.tsx`, `locales/*/settings.ts` | Seção Assistente de IA completa em PT-BR |
| i18n flows templates | `flow-template-content.ts`, `templates.ts`, `node-config-form.tsx` | Textos prontos dos modelos de fluxo em PT ao clonar |
| i18n flows node keys | `flows.nodeKeys`, `nodeKeyDisplayLabel()` | IDs internos (`welcome`, `start`…) exibem rótulo PT na UI (dropdown, canvas, validação) |
| i18n inbox P1 | `locales/pt-BR/inbox.ts` | composer, actions, replyQuote, templatePicker traduzidos |
| Toasts i18n | inbox, settings.members, settings.quickReplies, agents.usage | Toasts do composer, thread, membros, respostas rápidas e uso de IA via `t()` |
| Moedas | `src/lib/currency.ts`, `locales/*/currency.ts` | Labels de moeda traduzidos (deals, settings) |
| Fonte | `src/app/fonts/SpaceGrotesk-*.ttf`, `layout.tsx` | Space Grotesk como `--font-sans` (substitui Inter) |
| Marca padrão | `public/logo-wepost.webp`, `AppLogo`, `nav.appName` | Logo wepost (branco invert) + nome **Wp CRM** |
| White-label | `031_account_branding.sql`, `branding-settings.tsx`, `use-branding.tsx` | Nome, logo e cor de destaque **por conta** em Configurações → Aparência |
| Sidebar | `sidebar.tsx` | Logo + nome dinâmicos via `useBranding()` |
| Sync upstream | merge `upstream/main` (2026-07-12) | Mantido `useT` (shim `use-translations` + `t.raw()`); **não** adotar next-intl |
| Sync upstream | merge `upstream/main` (2026-08-12) | Next 16.2.12, viewer/download mídia inbox, espelhamento inbound, broadcast resumível, webhook idempotente, RBAC WhatsApp; settings mantém `history.replaceState` |
| Quick replies | `quick-replies-manager.tsx`, `?tab=quick-replies` | Respostas rápidas + mensagens interativas no composer |
| AI usage | `agents/ai-usage.tsx`, tab Usage | Dashboard de tokens (admin) |
| Landing | `src/app/page.tsx`, `components/landing/landing-page.tsx`, `locales/*/landing.ts` | Home pública com planos Pro/Business (sem grátis); CTA signup/login |
| **IA evoluída** | `src/lib/ai/memory*.ts`, `skills.ts`, `agent-context.ts`, `crm-context.ts`, `handoff-notify.ts`, `generation-log.ts` | Memória (extração + aprovação), skills por gatilho, contexto CRM, aba **Inteligência** em Agentes |
| IA APIs | `/api/ai/memory/*`, `/api/ai/skills/*`, `/api/ai/cron/consolidate` | CRUD memória/skills + cron consolidação (~30 min idle) |
| **Coexistência WhatsApp Business** | `src/lib/whatsapp/coexistence.ts`, `webhook/route.ts` (`handleCoexistenceChange`), `embedded-signup/route.ts`, `meta-api.ts` (`requestSmbAppDataSync`) | Espelha o app no celular: `smb_message_echoes` (msg enviada pelo celular = agente, pausa flow), `history` (até 180 dias, em lote), `smb_app_state_sync` (contatos). Pede sync logo após o Embedded Signup (1x, até 24h). Doc em `docs/whatsapp-connection-troubleshooting.md` |
| IA OpenAI-compatible | `ai-config.tsx`, `api/ai/config`, `api/ai/test` | Provider do upstream mantendo nosso Select de modelos (texto livre só p/ `openai_compatible`), leitura de `api_key` via `supabaseAdmin()` (038) |
| **i18n servidor (shim `getT`)** | `src/lib/i18n/translate.ts`, `src/lib/i18n/icu-format.ts`, `messages/en.json` | Código do upstream que usa `getT(namespace)` em rotas/libs lê `messages/en.json` (manter **idêntico** ao upstream) e formata ICU `plural`/`select`. Client **nunca** importa isso |
| i18n client (shims next-intl) | `src/hooks/use-translations.ts`, `src/i18n/translate.ts` | `useTranslations('Dashboard.overview')` → `dashboard.overview.*` do nosso catálogo; `useFormatter()` via `Intl`; `useT` entende ICU plural/select |
| Dashboard novo (upstream) | `dashboard/page.tsx`, `src/lib/dashboard/`, `locales/*/dashboard-overview.ts`, migration 063 | RPC `dashboard_overview`; textos PT em `dashboard-overview.ts`; `loadActivity(db, t)` recebe o `t` do componente |
| Guard `redeem_invitation` | migration `056_account_membership_integrity.sql` | Checagem de "conta tem dados" inclui as tabelas de IA do fork (`ai_agent_memory`, `ai_agent_skills`, `ai_generation_logs`). Tabelas Instagram (046–048, só no remoto) **não** entram |
| Modelos de automação em PT | `src/lib/automations/templates.ts` (`getLocalizedTemplateContent`), `automations/new/page.tsx`, `automations.templates.content.*` | Mensagens e palavras-chave dos modelos rápidos abrem no idioma do usuário (EN segue como padrão no código, p/ API e upstream) |

**Commits publicados:**
- `54006c0` — toggle senha login/signup
- `831ab14` — i18n pt-BR
- `3e4452f` — Wp CRM + white-label
- `3961102` — PROJECT.md + cursor rules
- `656bf24` — agent skills Supabase

## Histórico do fork (atualizar a cada sessão)

| Data | O que foi feito |
|------|-----------------|
| 2026-07-04 | Clone do fork `aqueleroni/wacrm`, setup local (`npm install`, `.env.local`) |
| 2026-07-04 | Supabase `tvssbeqafnodzvgzfbsp` — MCP conectado, migrations 001–030 aplicadas |
| 2026-07-04 | Toggle olho na senha — login + signup (commit `54006c0`) |
| 2026-07-04 | Git: remote `upstream` (ArnasDon), push origin |
| 2026-07-04 | Criado `PROJECT.md` + `.cursor/rules/project-context.mdc` |
| 2026-07-04 | i18n completo PT-BR — infra `src/i18n/`; EN preservado para upstream |
| 2026-07-04 | Fonte Space Grotesk; moedas traduzidas; AI config traduzido |
| 2026-07-04 | Marca Wp CRM + logo wepost (`AppLogo`, favicon, auth pages) |
| 2026-07-04 | Modelos de fluxo: conteúdo PT-BR ao clonar template |
| 2026-07-04 | **White-label v1:** migration `031_account_branding` — `brand_name`, `brand_logo_url`, `brand_primary_color` + bucket `account-branding`; UI em Configurações → Aparência → Marca |
| 2026-07-12 | **Sync upstream/main:** merge de 51 commits; mantido i18n próprio (`useT`) + branding Wp CRM; incorporados interactive WhatsApp, quick replies, AI usage, MCP server, security fixes; migration slot grant renomeada `031`→`037` (evitar colisão com branding) |
| 2026-07-12 | Supabase remoto: aplicadas migrations `032`–`037` (knowledge INVOKER, AI polish, profiles RLS, interactive/quick_replies, dedup conversas, slot grant) |
| 2026-08-12 | **Sync upstream/main** (~127 commits desde jul/2026): ver [ArnasDon/wacrm](https://github.com/ArnasDon/wacrm); 825 testes passando; build OK |
| 2026-08-12 | Migrations upstream renomeadas **043–045** — **aplicadas** no Supabase remoto (`043_webhook_broadcast_reliability`, `044_broadcast_resume`, `045_inbound_media_mirror`) |
| 2026-08-12 | Vercel: `NEXT_PUBLIC_LOCALE=pt-BR` em Production + Development (redeploy para valer) |
| 2026-08-12 | **P0 i18n pós-merge:** chaves `settings.whatsapp.media.*` e `broadcasts.detail.resume.*` em EN + PT-BR; componentes corrigidos (espelhamento inbound + retomar disparo) |
| 2026-08-12 | Auth: logo centralizado em login, cadastro e esqueci a senha (`justify-items-center`, `object-contain`) |
| 2026-08-12 | **Fix flow builder:** menu "+ Adicionar nó" — `DropdownMenuLabel` exige `DropdownMenuGroup` (Base UI); corrigido em `flow-builder.tsx` e `flow-canvas.tsx` (regressão #336) |
| 2026-08-12 | **Pendências pós-merge:** i18n inbox P1 + toasts; labels PT para node keys; `.gitignore` `.codex/` + `supabase/.temp/`; stash `pre-upstream-merge` reintegrado parcialmente (handoff cap, rotas WhatsApp leves) — evolução completa de IA em `feat/ai-agent-evolution` |
| 2026-08-12 | i18n: automações builder, dashboard atividade, settings overview/rail, WhatsApp setup passos, broadcast step1 layout |
| 2026-08-12 | Housekeeping: migration `20260723230245_account_scoped_message_templates` no repo; i18n datas em notificações, execuções de fluxo e uso de IA |
| 2026-08-12 | **Merge `feat/ai-agent-evolution` → `main`:** IA completa (memória, skills, agent-context, handoff notify, aba Inteligência); 862 testes + build OK; stash `pre-upstream-merge` pode ser dropado |
| 2026-08-12 | **Landing `/`:** página de apresentação Wp CRM (sem plano grátis — Pro + Business); logado redireciona ao dashboard; i18n `landing.*` |
| 2026-08-12 | **Embedded Signup (B):** botão Conectar WhatsApp + `/api/whatsapp/embedded-signup`; env `NEXT_PUBLIC_META_APP_ID` + `NEXT_PUBLIC_META_EMBEDDED_SIGNUP_CONFIG_ID` (+ `META_APP_ID`/`META_APP_SECRET`) |
| 2026-08-12 | **Fix ES stuck “Conectando…”:** `extras.version: v4` + sync code/session; Cancelar + timeout 90s (`b81db2c`) |
| 2026-08-12 | **ES Coexistência:** `featureType: whatsapp_business_app_onboarding` — números já ativos no app WhatsApp Business aparecem no fluxo; conclusão vem só com `waba_id`, servidor resolve o número via `GET /{waba_id}/phone_numbers` (`listWabaPhoneNumbers`) e **pula o `/register`** |
| 2026-08-12 | **ES pop-up bloqueado (Edge):** `window.open` do SDK devolve `null` → alerta persistente com instruções por navegador + link "abrir em nova aba" (Chrome funciona normal) |
| 2026-08-12 | **ES conforme doc v4:** `extras = { setup, featureType, sessionInfoVersion: '3' }`; trata evento `ERROR` + `error_message` no CANCEL (causa do spinner infinito); `waba_ids` multi-WABA; painel **Diagnóstico da conexão** com trace copiável |
| 2026-09-22 | **Sync upstream etapa 1** (sem i18n next-intl): #519 BSUID, #536 broadcast `contact_id`, #535 motivo de falha, #505 erros Meta + pairing, #586 `+` país, #512 picker CSV broadcast. Migrations **049–051** (remoto já tinha Instagram em 046–048). 975 testes. i18n oficial (#375) fica por último. |
| 2026-09-22 | **Sync upstream etapa 2:** #516 notificações do navegador (perfil + listener realtime); #527 typing indicator da IA no WhatsApp enquanto gera auto-reply. 1007 testes. Sem deploy. |
| 2026-09-22 | **Sync upstream #500 multi-app:** `META_APP_SECRET` aceita vários secrets separados por vírgula (webhook valida contra qualquer um); doc `docs/multi-waba.md`. Sem deploy. |
| 2026-09-22 | **Deploy produção (Vercel):** push `main` (etapas 1–2 + #500); migrations 049–051 já no remoto. URL `https://wpcrm-ten.vercel.app`. |
| 2026-10-13 | **Sync upstream (out):** branch `sync/upstream-oct` via cherry-pick. Segurança (GHSA automations/SSRF/conversations, cache, redirect auth), Next 16.3.8 + bumps de deps; bugs (broadcast >1000 contatos, tags #560, verify_token, #553 #534 #562 #529 #559); features: provider **OpenAI-compatible**, **aguardar resposta** em automações, **/auth/callback + /reset-password** (reset de senha estava quebrado). Migrations renomeadas **052–055** (storage select, definer grants, ai base_url, wait-for-reply). Pulados: commits i18n next-intl (106fe5d, fbabe3f, cfbde12, 2605356, 7287c2a) — ficam com #375. 1170 testes, build ok. Migrations 052–055 **aplicadas** no remoto (via MCP `supabase-crm`). Supabase Auth: liberar `/auth/callback` nas Redirect URLs (`docs/auth-emails.md`). |
| 2026-10-13 | **Análise WA-AKG** (Baileys/QR não oficial): descartado — exige servidor 24h fora da Vercel, risco de ban, "anti-ban" é só rate limit; código manda heartbeat com URL da instalação ao autor. Escolhida a **coexistência oficial** (Embedded Signup já existente; hoje a Meta pareia o app por **código de verificação** colado no WhatsApp Business, não mais por QR). Implementado espelhamento do app: echoes, histórico, contatos + pedido de sync pós-signup. 1186 testes. **Pendente no Meta App:** assinar campos `smb_message_echoes`, `history`, `smb_app_state_sync`. |
| 2026-10-19 | **Sync upstream (out, 2ª rodada):** branch `sync/upstream-oct2` via cherry-pick, ordem segurança → correções → dashboard. Segurança: reuso de chave de IA (`canReuseStoredAiKey`), limite de corpo no webhook (413), rate limit + `no-store` no proxy de mídia, config admin. Correções: automações (claim/parked step, fuso), broadcast params JSONB, contatos, contas (guard de convite), fluxos (cancelled/transition_seq, ciclo auto-advance), status de webhook fora de ordem (`pending_message_statuses`), IA não responde após assumir conversa, paginação "carregar mais antigas" no inbox, filtros novos do inbox. **Dashboard novo** + seção Configurações → Inbox (meta de resposta). Shims `getT`/`useTranslations`/`useFormatter` + ICU para não adotar next-intl. Migrations upstream 047–054/059 renumeradas **056–063** e **aplicadas** no remoto. Node ≥ 22.12, deps atualizadas. 1552 testes, build ok. README ganhou bloco do fork para outros agentes. |
| 2026-11-26 | **Sync upstream (nov):** branch `sync/upstream-nov` via cherry-pick, ordem segurança → correções → features. Authz membership holes; engine race gaps (broadcast delivery lease, AI handoff claim); templates account-scope + named variables; dashboard/contacts integrity; login forgot-password tab order; inbox linkify+nofollow, mobile list viewport, contextmenu touch-only, contact panel breakpoint, tags no sidebar; webhook unsupported inbound reason; build worker cap. Migrations upstream renumeradas **064–067** e **aplicadas** no remoto. Deps: dagre 3.1.3, supabase-js 2.119, lucide 1.70, vitest 5.1, prettier 3.10. Pulados: i18n PT/ES nativos (#694/#695), quote-style cosmético do bubble, bumps Dependabot cegos. ~1741 testes, typecheck+build ok. |\n| 2026-10-19 | Modelos rápidos de automação: mensagens e palavras-chave traduzidas (antes vinham em inglês no builder). |

## Smoke test manual (pós-merge upstream)

Roteiro rápido em produção ou `npm run dev` (conta com WhatsApp conectado):

| # | Área | O que validar |
|---|------|----------------|
| 1 | **Inbox — mídia** | Receber foto/vídeo/doc; lightbox abre; download; espelhamento inbound (Settings → WhatsApp → mídia) |
| 2 | **Inbox — composer** | Placeholders PT; gravar nota de voz; anexar mídia; toasts em PT |
| 3 | **Inbox — thread** | Atribuir conversa; reagir a mensagem; toasts de erro em PT |
| 4 | **Broadcast resume** | Disparo interrompido → detalhe do disparo → **Retomar**; toast PT |
| 5 | **Automações** | Keyword trigger; builder PT; validação |
| 6 | **Fluxos** | Clonar "Menu de boas-vindas"; node keys mostram rótulos PT (não `existing_handoff` cru) |
| 7 | **Settings** | Overview tiles PT; membros (convite/revogar toasts PT); templates sync |
| 8 | **Auth alert** | Conta sem acesso WhatsApp — banner na dashboard |
| 9 | **Webhook** | Mensagem inbound chega (sem duplicar; idempotência 043) |

**CI local:** `npm run typecheck` + `npm test` (~1740 testes) + `npm run build` antes de deploy.

## Onde customizar branding / UI (referência)

| O quê | Onde |
|-------|------|
| **White-label (UI)** | Configurações → Aparência → **Marca e white-label** (`branding-settings.tsx`) — admin+ |
| Logo + nome sidebar | `useBranding()` + `sidebar.tsx` + `AppLogo` |
| Cor de destaque por conta | `BrandApplier` + `apply-primary-color.ts` — sobrescreve `--primary` no `<html>` |
| Logo padrão (fallback) | `public/logo-wepost.webp`, `DEFAULT_BRAND_LOGO` |
| Nome padrão (fallback) | `nav.appName` → **Wp CRM** em `locales/*/nav.ts` |
| Favicon padrão | `layout.tsx` metadata → `/logo-wepost.webp` |
| Título / metadata | `src/app/layout.tsx` → **Wp CRM** |
| Fonte | `src/app/layout.tsx` + `src/app/fonts/` — Space Grotesk |
| Cores / temas (dispositivo) | `globals.css` + `themes.ts` + Aparência (modo claro/escuro + presets) |
| Textos da UI (i18n) | `src/i18n/locales/{en,pt-BR}/*.ts` |
| Locale padrão | `DEFAULT_LOCALE = 'pt-BR'` em `src/i18n/config.ts` |

**Limitação v1 white-label:** login/cadastro ainda usam marca padrão (Wp CRM). Personalização aparece após login. White-label na tela de login exigiria subdomínio/URL por tenant (futuro).

## Convenções de código

- Seguir estilo existente do wacrm (minimal diff, sem over-engineering)
- Não alterar código não relacionado à tarefa
- Comentários só para lógica não óbvia
- Testes só se pedidos ou agregarem valor real
- **Commits:** só quando o usuário pedir; mensagem imperativa em inglês (padrão do repo)
- **i18n:** novas strings → chave em `en/` + tradução em `pt-BR/`; usar `useT()` / `t()`

## Supabase / banco

- Usar MCP `supabase-crm` (`.cursor/mcp.json`, ref `tvssbeqafnodzvgzfbsp`; no Cursor aparece como namespace `project-0-CRM-supabase-crm`) — **não** o `user-supabase` global, que aponta para outro projeto
- Skill `.agents/skills/supabase/SKILL.md`
- RLS habilitado — respeitar `account_id` / membership
- Branding: colunas em `accounts` (031); logo em bucket `account-branding/account-{id}/`
- Deletar usuário: apagar `accounts` (CASCADE) antes de `auth.users`

## Deploy

- **Produção atual:** Vercel — `https://wpcrm-ten.vercel.app`
- Variáveis: `NEXT_PUBLIC_SUPABASE_*`, `SUPABASE_SERVICE_ROLE_KEY`, `ENCRYPTION_KEY`, `META_APP_SECRET`, **`NEXT_PUBLIC_LOCALE=pt-BR`**
- Upstream recomenda também: Hostinger Managed Node.js — [wacrm.tech/docs](https://wacrm.tech/docs)

## Checklist rápido para o agente

- [ ] Li este `PROJECT.md`?
- [ ] Minha mudança preserva customizações listadas acima?
- [ ] **Atualizei `PROJECT.md`** (tabela de customizações + histórico)?
- [ ] Não estou commitando secrets nem `.tmp_*` / `.apply_*`?
- [ ] Respondi em português?
- [ ] Diff mínimo e focado na tarefa?

## Como o agente deve manter este arquivo

Ao concluir uma tarefa, adicionar em **Customizações** (se alterou código/UI) e em **Histórico** (linha com data + resumo). Exemplos:

- Branding (logo, nome, cores, fonte, white-label)
- i18n (novos módulos ou chaves)
- Novas features ou remoções de módulos
- Migrations Supabase (número + resumo)
- Sync upstream e conflitos resolvidos

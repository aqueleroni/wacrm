<!-- BEGIN:fork-aqueleroni — bloco próprio do fork; manter separado do README do upstream para evitar conflitos -->

# Wp CRM — fork de wacrm (aqueleroni)

> **Agente/dev novo: leia [`PROJECT.md`](./PROJECT.md) antes de qualquer tarefa.**
> Ele tem a tabela de customizações, o histórico completo e o checklist.
> Este bloco é o resumo de "o que é" e "como trabalhar aqui".

**O que é:** CRM de WhatsApp (inbox compartilhado, contatos, pipelines,
disparos, automações, fluxos, assistente de IA) baseado no
[wacrm](https://github.com/ArnasDon/wacrm), com marca **Wp CRM**,
white-label por conta, interface 100% em **PT-BR** e uma camada de IA
evoluída (memória, skills, contexto do CRM, handoff). Público principal:
clínicas e negócios que atendem pelo WhatsApp.

| Item | Valor |
|------|-------|
| Produção | Vercel, projeto `wpcrm` — <https://wpcrm-ten.vercel.app> |
| Banco | Supabase, ref `tvssbeqafnodzvgzfbsp` (MCP do Cursor: namespace **`project-0-CRM-supabase-crm`**; o `user-supabase` global é OUTRO projeto) |
| Git | `origin` = aqueleroni/wacrm (fork) · `upstream` = ArnasDon/wacrm (criador) |
| Stack | Next.js 16.3 (App Router), React 19, TypeScript, Tailwind v4, Supabase, Vitest |
| Node | **>= 22.12** (`engines` no `package.json`) |
| Migrations | `supabase/migrations/` **001–067**; a próxima é **068** |
| Último sync com upstream | 2026-11-26 (commits do upstream até 2026-11-17; i18n next-intl PT/ES nativos pulados) |

### Rodar e validar

```bash
npm install
cp .env.local.example .env.local   # preencher; NUNCA commitar
npm run dev                         # http://localhost:3000
npm run typecheck && npm test && npm run build   # antes de qualquer merge/deploy
```

### Regras de ouro

1. **Responder ao usuário em português (BR).** Commits em inglês, imperativo.
2. **Commit, push e deploy só quando o usuário pedir.** Nunca commitar
   `.env.local`, `.tmp_*`, `.apply_*`, chaves.
3. **i18n:** toda string nova de UI vira chave em `src/i18n/locales/en/` **e**
   `src/i18n/locales/pt-BR/`, usada com `useT()` / `t()`.
   - **Não importar `next-intl`** em `src/` — o upstream adotou, o fork não.
     Código vindo do upstream que usa `useTranslations`/`useFormatter` funciona
     via shim em `src/hooks/use-translations.ts` (mapeia `Dashboard.overview` →
     `dashboard.overview.*` no nosso catálogo).
   - No servidor (rotas de API, libs), `getT(namespace)` de
     `src/lib/i18n/translate.ts` lê `messages/en.json` (mantido **igual** ao do
     upstream) e formata ICU (`plural`/`select`) com `src/lib/i18n/icu-format.ts`.
   - **Componente client nunca importa o `getT` do servidor** (empacota o
     `en.json` e a tela fica em inglês). Passe a função de tradução do
     componente como parâmetro (ex.: `loadActivity(db, t)` no dashboard).
4. **Preservar customizações do fork** (tabela em `PROJECT.md`): olho na senha,
   Space Grotesk, marca Wp CRM + `AppLogo` + white-label (migration 031),
   modelos de fluxo em PT, IA evoluída, coexistência com o app WhatsApp Business.
5. Diff mínimo, seguindo o estilo existente.

### Atualizar a partir do upstream (método usado)

O fork divergiu demais para `git merge upstream/main` limpo. O que funciona:

1. `git fetch upstream` e listar o que é novo:
   `git log --oneline main..upstream/main`.
2. Criar branch `sync/upstream-<mês>` a partir de `main` e aplicar com
   `git cherry-pick -x <hash>` em ordem: **segurança → correções → features**.
3. Commits só de dependências (bumps de `package.json`/lock): **pular** e
   aplicar as versões manualmente no fim, rodando `npm install` uma vez.
4. Conflitos: manter nosso i18n (`useT`) e o acesso via `supabaseAdmin()` onde
   já existia; pegar a lógica nova do upstream; trocar `next-intl` pelos shims.
5. **Migrations do upstream são renumeradas** para a nossa sequência (o remoto
   tem números próprios, ex.: 031 branding e 046–048 Instagram). Ajustar também
   as referências em `supabase/ci/verify-schema.sql`.
6. Validar (`typecheck`, `test`, `build`), aplicar as migrations novas no
   Supabase via MCP (`apply_migration`, nome = nome do arquivo sem `.sql`),
   conferir com `list_migrations`, e só então fazer merge em `main`.
7. Registrar o sync no histórico do `PROJECT.md`.

### Deploy

Push em `main` (o projeto Vercel `wpcrm` faz o build) ou `vercel --prod`.
Variáveis: `NEXT_PUBLIC_SUPABASE_*`, `SUPABASE_SERVICE_ROLE_KEY`,
`ENCRYPTION_KEY`, `META_APP_SECRET`, `NEXT_PUBLIC_META_*`,
`NEXT_PUBLIC_LOCALE=pt-BR`. Confirmar que o Node da Vercel está em 22.x.

### Mapa rápido

| O quê | Onde |
|-------|------|
| Catálogos de texto (UI) | `src/i18n/locales/{en,pt-BR}/*.ts` |
| Webhook WhatsApp (inbound, status, coexistência) | `src/app/api/whatsapp/webhook/route.ts`, `src/lib/whatsapp/coexistence.ts` |
| Conexão WhatsApp (Embedded Signup) | `src/app/api/whatsapp/embedded-signup/route.ts`, `docs/whatsapp-connection-troubleshooting.md` |
| IA (auto-reply, memória, skills, conhecimento) | `src/lib/ai/` |
| Dashboard novo (RPC `dashboard_overview`) | `src/app/(dashboard)/dashboard/page.tsx`, `src/lib/dashboard/`, migration 063 |
| Automações / Fluxos | `src/lib/automations/`, `src/lib/flows/` |
| White-label | `src/components/settings/branding-settings.tsx`, `use-branding.tsx` |
| Docs extras | `docs/` (auth-emails, multi-waba, public-api, mcp, docker, marketing) |

<!-- END:fork-aqueleroni -->

---

# wacrm — CRM Template for WhatsApp

> Self-hostable CRM template for WhatsApp® — shared inbox, contacts,
> sales pipelines, broadcasts, and no-code automations. Fork it, brand
> it, host it.

<p align="center">
  <a href="https://www.hostinger.com/web-apps-hosting?REFERRALCODE=WACRMHOST">
    <img src="./.github/assets/hostinger-deploy.png" alt="Ship your Node.js app in one click — Deploy to Hostinger" width="900">
  </a>
</p>

[![License: MIT](https://img.shields.io/badge/License-MIT-violet.svg)](./LICENSE)
[![CI](https://github.com/ArnasDon/wacrm/actions/workflows/ci.yml/badge.svg)](https://github.com/ArnasDon/wacrm/actions/workflows/ci.yml)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ecf8e?logo=supabase)](https://supabase.com)
[![Stars](https://img.shields.io/github/stars/ArnasDon/wacrm?style=social)](https://github.com/ArnasDon/wacrm/stargazers)

The marketing site and self-host docs live in a separate repo:
[ArnasDon/wacrm-site](https://github.com/ArnasDon/wacrm-site)
([wacrm.tech](https://wacrm.tech)). This repo is the product —
clone or fork it to run your own CRM.

## What you get out of the box

- **Shared inbox** on the official WhatsApp Business API — multiple
  agents working one number, per-conversation assignment, status, and
  notes.
- **Contacts + tags + custom fields**, CSV import, deduplication.
- **Sales pipelines** (Kanban) with deals linked to conversations.
- **Broadcasts** with Meta-approved templates, delivery + read
  tracking, per-recipient variable substitution.
- **No-code automations** — triggers on inbound messages, new
  contacts, keywords, or schedule; conditional branches, waits,
  tags, webhooks. Visual builder.
- **AI reply assistant** — bring your own OpenAI or Anthropic key
  (stored encrypted; no per-seat AI fee, your data stays yours).
  One-click AI-drafted replies in the inbox, plus an optional
  auto-reply bot with a per-conversation cap and clean human handoff.
  Add a **knowledge base** (FAQs, policies, product docs) and it
  answers from your own content — hybrid retrieval (Postgres full-text,
  or semantic pgvector when an embeddings key is set).
- **Real-time dashboard** — response times, daily volume, pipeline
  value, cross-module activity feed.
- **Team accounts** — invite teammates by link, role-based access
  (owner / admin / agent / viewer), ownership transfer. Every install
  is account-scoped, so one shared inbox can be staffed by a whole
  team. Solo use stays single-user with zero setup.
- **Account management** — email, password, avatar, global sign-out.
- **Public REST API** (`/api/v1`) with scoped, revocable API keys —
  build your own automations on top of your CRM. See
  [docs/public-api.md](./docs/public-api.md).
- **MCP server** — drive your CRM from Claude, Cursor, and other AI
  assistants over the [Model Context Protocol](https://modelcontextprotocol.io).
  Read-only by default, opt-in writes. See [docs/mcp.md](./docs/mcp.md)
  (server in [`mcp-server/`](./mcp-server)).

## Why fork this?

This is a **template**, not a product. Forking means you get:

- **Full ownership** — your code, your Supabase project, your domain,
  your data. No SaaS lock-in, no seat pricing, no trust dance.
- **Full customisation** — add the fields your team needs, remove the
  modules you don't, redesign anything. The stack is boring on
  purpose (Next.js + Supabase + Tailwind) so the learning curve is
  short.
- **Zero ops to start** — [Hostinger](https://www.hostinger.com/web-apps-hosting?REFERRALCODE=WACRMHOST)
  Managed Node.js deploys a fork in a few clicks. No Docker, no
  Kubernetes, no infra team needed.
  ([See below ↓](#-deploy-on-hostinger-recommended))
- **Real security primitives** — token encryption (AES-256-GCM), RLS
  on every table, HMAC-verified webhooks, CSP, rate limiting, CI
  typecheck/build on every PR.

Not a framework. Not an SDK. A concrete, working CRM you can stand up
in an afternoon and make yours.

## Quick start

```bash
# Fork on GitHub first: https://github.com/ArnasDon/wacrm → Fork
git clone https://github.com/<your-username>/wacrm.git
cd wacrm
npm install
cp .env.local.example .env.local   # fill in Supabase + Meta creds
npm run dev
```

Open <http://localhost:3000>. You'll be redirected to `/login` (or
`/dashboard` if already signed in).

Prefer containers? See [docs/docker.md](./docs/docker.md) for the
Dockerfile + Docker Compose setup.

## 🚀 Deploy on Hostinger (recommended)

<p align="center">
  <a href="https://www.hostinger.com/web-apps-hosting?REFERRALCODE=WACRMHOST">
    <img src="./.github/assets/hostinger-deploy.png" alt="Ship your Node.js app in one click — Deploy to Hostinger" width="1000">
  </a>
</p>
<p align="center">
  <a href="https://wacrm.tech/docs/deployment-hostinger">
    <img src="https://img.shields.io/badge/Step--by--step_guide-wacrm.tech%2Fdocs-111?style=for-the-badge" alt="Step-by-step guide" height="44">
  </a>
</p>

**wacrm is built to run on [Hostinger](https://www.hostinger.com/web-apps-hosting?REFERRALCODE=WACRMHOST).**
It's the path we test, document, and recommend — and the fastest way
to get a production-grade CRM live without owning a VPS or a
Kubernetes cluster.

### Why Hostinger?

| | |
|---|---|
| **One-click Git deploy** | Connect your fork, push to `main`, Hostinger builds and ships it. No SSH, no Docker, no CI to wire up — this repo's own `main` deploys this way. |
| **Managed Node.js** | Next.js 16 (App Router, server actions, ISR) runs out of the box on [Premium, Business, and Cloud](https://www.hostinger.com/web-apps-hosting?REFERRALCODE=WACRMHOST) shared plans. You don't manage Node versions, processes, or reverse proxies. |
| **Free SSL + free domain** | Automatic Let's Encrypt on your custom domain (or a free one included with annual plans). HTTPS is on by default — required for the WhatsApp Business webhook. |
| **Global CDN + LiteSpeed** | Static assets cached at the edge, dynamic routes served from LiteSpeed. Snappy dashboards out of the box, no Cloudflare setup required. |
| **Env vars + logs in hPanel** | Set `SUPABASE_*`, `WHATSAPP_*`, and `ENCRYPTION_KEY` from the panel — no `.env` on the server. Live application logs in the same UI. |
| **DDoS protection + daily backups** | Built-in, no add-ons. The webhook endpoint is a public target — having protection at the edge matters. |
| **Cheaper than a VPS** | Plans start at a few dollars a month — order-of-magnitude less than a comparable managed Node.js host, and you don't pay extra for the database (that's Supabase). |
| **24/7 human support** | Live chat support in 20+ languages — useful when your CRM is the thing your team relies on to talk to customers. |

### The 60-second version

1. **Fork** this repo on GitHub.
2. In **hPanel → Websites → Create**, pick **Node.js** and connect
   your fork.
3. Paste your Supabase + Meta env vars into hPanel.
4. Push to `main`. Hostinger builds and serves it. Done.

Full walkthrough with screenshots:
**[wacrm.tech/docs/deployment-hostinger](https://wacrm.tech/docs/deployment-hostinger)**.

> _Note: wacrm is MIT-licensed and runs anywhere Node.js does
> (Vercel, Railway, your own VPS). Hostinger is recommended, not
> required._

## Documentation

Full self-host documentation — Supabase migrations, WhatsApp Business
API config, and production deploy — lives at
**[wacrm.tech/docs](https://wacrm.tech/docs)**
(source: [ArnasDon/wacrm-site](https://github.com/ArnasDon/wacrm-site)).

Key pages:
- [Getting started](https://wacrm.tech/docs/getting-started)
- [Supabase setup](https://wacrm.tech/docs/supabase-setup)
- [WhatsApp setup](https://wacrm.tech/docs/whatsapp-setup)
- [Environment variables](https://wacrm.tech/docs/environment-variables)
- [Deploy on Hostinger](https://wacrm.tech/docs/deployment-hostinger)
- [Architecture](https://wacrm.tech/docs/architecture)
- [Troubleshooting](https://wacrm.tech/docs/troubleshooting)
- [WhatsApp connection troubleshooting](./docs/whatsapp-connection-troubleshooting.md)
  — what each "Save Configuration" error means, and the Meta code /
  trace id to quote to Meta support
- [Several WABAs on one deployment](./docs/multi-waba.md) — one Meta
  App or several; how `META_APP_SECRET` takes a comma-separated list
- [Auth emails](./docs/auth-emails.md) — what Supabase must allow so
  confirmation and password-reset links come back to *your* domain
  instead of `localhost:3000`, and how `/auth/callback` handles them

## Stack

- **App** — Next.js 16 (App Router), React 19, TypeScript, Tailwind v4.
- **Data** — Supabase (Postgres + Auth + Storage + RLS).
- **WhatsApp** — Meta Cloud API (official WhatsApp Business API).

## Contributing

This is a template, not a collaborative product — the expected flow is
fork → customise → deploy, **not** upstream contribution. Bug reports
and security issues are welcome; feature PRs often belong in your fork
rather than here. Details in
[`CONTRIBUTING.md`](./CONTRIBUTING.md) and
[`.github/SECURITY.md`](./.github/SECURITY.md).

## License

[MIT](./LICENSE). Fork it, brand it, host it.

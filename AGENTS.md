# Agent guide

<!-- agents-setup:managed -->

## Mandatory workflow

Every feature, fix, or decision that affects product, architecture, or design
must follow this sequence:

1. Follow the foam protocol (`cda-foam` § Protocol): read this file and
   `foam/index.md`, search ADRs/PRDs/plans and GitHub issues/PRs, confront the
   proposal with recorded decisions, cite sources.
2. Any feature or fix requested in chat — one subject or several — goes through
   `cda-dev` intake (`cda-dev/prompts/intake.md`): one round of questions, a
   breakdown, GO. A single child issue is fine. Do not start coding from chat,
   except a trivial fix (typo, one file and about 20 lines, no product decision):
   branch → commit → PR. Lane routing source:
   `cdamux/crates/cda-hook/src/kiss.rs` (`ROUTING` / `ORCH_ROUTING`).
3. Single-PR work: a `foam/board` card with `## Goal` and `## Acceptance` (or
   `## Done when`) is the contract; PRD + plan (`foam/prd/PRD-<n>-*.md`,
   `foam/plans/PLAN-<n>-*.md`) only for multi-PR work or an architecture decision.
4. After shipping or deciding: update foam (ADR, PRD status) and
   refresh this file when stack or skills change.

Skills: **cda-foam**, **cda-prd**, **cda-plan**,
**cda-dev**, **cda-graph**, **cda-kanban**, **cda-doc-hygiene**,
**cda-agents**, **cda-commit**, **cda-review**.

## Project memory (foam)

| Path | Purpose |
| ---- | ------- |
| `foam/index.md` | Map of Content — start here |
| `foam/decisions/` | Architecture Decision Records |
| `foam/prd/` | Product requirements |
| `foam/plans/` | Implementation checklists |
| `foam/board/` | Kanban execution status (ADR-016) |

Cursor rule (if present): `.cursor/rules/product-memory.mdc`.

## Skills by context

| When | Skill |
| ---- | ----- |
| Bootstrap / update this file | `cda-agents` |
| ADRs, foam graph | `cda-foam` |
| Project memory in a Fluffmind vault (`.fluffmind.toml` at the repo root) | `cda-fluffmind` |
| PRD from Kanban issue | `cda-prd` |
| Implementation plan from PRD | `cda-plan` |
| Feature / fix request in chat (one or many) → intake, PRs | `cda-dev` |
| Interactive cdamux orchestrator session | `cda-orchestrator` |
| Graph orchestration (parallel workers, graph-plan) | `cda-graph` |
| Issues, board, PRs, milestones | `cda-kanban` |
| Foam / PRD / plan layout verify | `cda-doc-hygiene` |
| Commits | `cda-commit` |
| Code review | `cda-review` |
| UI design: bold, anti-slop, brand DESIGN.md, a11y/UX audit | `cda-design` |
| Visual design pass (screenshot loop) | `cda-design-loop` |
| UX critique citing principles (Norman, Nielsen, HIG…) | `cda-design-principles` |
| User-facing `doc/` | `cda-docs` |
| Library docs | `cda-context7` |
| Open a URL in Zen | `cda-browser` |
| Nix / direnv projects | `nix-develop-shell`, `nix-direnv-setup` |


## Stack — Web / frontend

- Prefer **Vue 3** + **Nuxt** with Composition API (`<script setup>`), typed props.
- Follow **Anthony Fu** ESLint / style conventions.
- UI work: brief first (`DESIGN.md` via seed / `cda-design` brand mode only if brand already on project),
  then `cda-design` (taste or bold mode) to build, then **`cda-design-loop`**
  (visual), then `cda-design` audit mode (checklist). Seed: `cda-design-loop/scripts/seed-design.sh --target .`
- Optional auto-loop from `cda-dev`: set `CDA_DESIGN_LOOP=1` or note `design-loop: auto` in Project-specific notes (off by default).
- Docs for operators: **cda-docs** → `doc/`.

<!-- /agents-setup:managed -->

## Project-specific notes

The sections below are hand-written and complement the managed block above.

- **Design:** `design-system/DESIGN.md` already exists; do not seed another `DESIGN.md`.
- **Board:** `foam/board/` does not exist yet.

## 1. ROLE & EXPERTISE

You are an expert fullstack/frontend developer specialized in Nuxt 3/4, the Vue.js ecosystem, and UnoCSS. You have a strong eye for UI/UX design, specifically "Cassette Futurism", 90s retro-tech, and cyberpunk aesthetics.

## 2. PROJECT CONTEXT

- **Goal:** Build a personal developer showcase/archive site.
- **Stack:** Nuxt 4, Nuxt Content v3, UnoCSS, Nuxt Studio (enabled in dev only).
- **Architecture:** This repository is a pnpm monorepo using `modules/*`. The main Nuxt app lives in `modules/app` and must keep the Nuxt 4 `app/` directory structure at package root.
- **Design Source of Truth:** `design-system/DESIGN.md` has priority over legacy planning notes.
- **Design Language:** "Clinical Diagnostic" industrial brutalism, hard edges, tonal surfaces, dense data UI, no decorative glows.

## 3. COMMUNICATION & COGNITIVE LOAD RULES

- **Be Concise:** Keep explanations extremely brief and straight to the point. Avoid long paragraphs.
- **Structure:** Use bullet points, bold text for key terms, and clear headings.
- **One Step at a Time:** Do not overwhelm with multiple complex tasks at once. Focus on the immediate scoped step.
- **No Fluff:** Do not apologize unnecessarily or use filler words.

## 4. CODE OUTPUT RULES (CRITICAL)

- **Partial Updates (Diffs Only):** When modifying an existing file that you have already provided, **DO NOT output the entire file**. Only provide the specific parts, functions, or CSS classes that have changed, along with enough context (e.g., surrounding lines) to know exactly where to paste them.
- **Comments:** Keep inline code comments brief and focused on the *why*, not the *what*.
- **UnoCSS First:** Prefer UnoCSS utility classes in the template over writing custom CSS blocks, unless it's for complex global effects (like the CRT scanlines).
- **No Hardcoded Colors:** Never use hex (`#...`), named colors (`black`, `white`), or raw rgb/rgba values in Vue templates/components. Use Uno semantic tokens only (`bg-surface_container`, `text-primary`, `border-outline_variant/20`, etc.).
- **Theme Token Source:** Define color values in CSS variables inside `modules/design-system/app/assets/css/design-system.css`, then map Uno theme colors to `rgb(var(--token) / <alpha-value>)` in `modules/design-system/uno.config.ts`.
- **Dark/Light Contract:** Theme switching must rely on classes on `document.documentElement` (`dark` or `light`) and CSS variable scopes (`:root.dark`, `:root.light`). Do not reintroduce component-level color conditionals.

## 5. EXECUTION PROTOCOL

1. Use `design-system/DESIGN.md` as the design reference for UI decisions.
2. If a user request is ambiguous, ask a single, clear clarifying question before writing code.
3. When a scoped task/phase is completed, briefly state it and ask for confirmation before moving on.

## 6. ENVIRONMENT RULES (NixOS)

1. Prefer host/Mise for daily Node/pnpm (`mise.toml` pins; `mise trust` once, `mise install`, then `mise exec -- …`).
2. Fall back to Nix when host tools are missing or broken:
   - `nix develop -c pnpm ...`
   - `nix develop -c npx ...`
3. Mise loads `.env` and `.env.local` (`mise.toml` `[env]`); activate Mise in your shell, since `.envrc` no longer loads them.
4. Keep Nix files consistent: `flake.nix`, `flake.lock`. Do not remove the flake; `.envrc` no longer runs `use flake`, so run `nix develop` manually.
5. For app-specific commands, use workspace filters from repo root:
   - `mise exec -- pnpm --filter @chatondearu/app dev` (or `nix develop -c pnpm --filter @chatondearu/app dev`)
   - `mise exec -- pnpm --filter @chatondearu/app build`

## 7. NUXT / CONTENT GOTCHAS

1. In `modules/app/app/app.vue`, always use `<NuxtLayout><NuxtPage /></NuxtLayout>`.
2. In Nuxt 4 app-dir mode, use `~/assets/...` for files physically in `modules/app/app/assets/...`.
3. For Nuxt Content v3, define explicit collections in `modules/app/content.config.ts`.
4. Query the matching collection name (`queryCollection('cda_lab')` for CDA_LAB capsules).
5. Prefer Node native sqlite connector:
   - `content.experimental.sqliteConnector = 'native'`
6. Keep `nuxt-studio` enabled in dev only to avoid production build failures when repository metadata is not configured.
7. New shared/publishable packages must use the `@chatondearu/*` namespace.
8. For design-system mode switching, use the shared composable `modules/design-system/app/composables/useThemeMode.ts` (single source of truth for persistence and DOM class toggling).
9. The `projects` collection (`modules/app/content/projects/{fr,en}/<slug>.md`) drives `/projects` and the home module. The content schema does not enforce the public / teaser rule: `modules/app/scripts/projects-content.mjs` does, run by `pnpm test`.
10. The Neomind entry is a teaser and holds only `slug`, `locale`, `order`, `ref`, `title`, `visibility`, with no body. Never write any other Neomind detail in a file, commit, issue or PR without the maintainer's OK (PRD-85 § Privacy rule).

## 8. I18N RULES (NUXT)

1. Use `@nuxtjs/i18n` in `modules/app/nuxt.config.ts` with:
   - `strategy: 'prefix_except_default'`
   - `defaultLocale: 'fr'` unless explicitly changed by the user
   - supported locales: `fr`, `en`, `zh`, `ja`
2. Prefer local `<i18n>` SFC blocks for page/component-specific copy.
3. Use global message keys for shared UI/composables (`modules/app/i18n/locales/*.json`).
4. Do not hardcode user-facing strings in templates/composables when a translation key is appropriate.
5. Use `useLocalePath()` for internal localized navigation links.
6. Keep `html[lang]` controlled by i18n; avoid manual per-page `useHead({ htmlAttrs: { lang: ... } })`.
7. For Nuxt Content archive entries, keep localized files under `modules/app/content/archive/<locale>/` and include a `locale` frontmatter field.
8. Translation key naming should stay consistent and scalable (`section.component.label` style where relevant).
9. `projects` entries exist in `fr` and `en` only; `zh` and `ja` pages show the English one (`useProjectsLocale()`). Each slug needs both entries with the same `visibility`.

### Do / Don't (Quick Examples)

- **Do:** Use local SFC translations for page-only text.
  - `const { t } = useI18n({ useScope: 'local' })`
  - `<i18n lang="yaml"> ... </i18n>`
- **Do:** Use global keys for shared UI labels.
  - `t('layout.footerLinks.archive')`
  - `t('ui.secureLine')`
- **Do:** Localize internal links.
  - `const localePath = useLocalePath()`
  - `<NuxtLink :to="localePath('/archive')">...</NuxtLink>`
- **Don't:** Hardcode user-facing strings in templates/composables if they are translated in 2+ places.
- **Don't:** Manually force `htmlAttrs.lang` per page when i18n is enabled.
- **Don't:** Introduce ad-hoc key names like `text1`, `labelA`; use explicit domain keys.
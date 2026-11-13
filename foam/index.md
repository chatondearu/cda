# Project memory

Map of Content (MOC). Start here before product or architecture decisions.

## How to use

1. **New feature** → `cda-prd` → `foam/prd/PRD-NNN-slug.md`, link ADRs.
2. **Implementation** → `cda-plan` → `foam/plans/PLAN-NNN-slug.md`.
3. **Technical choice** → `foam/decisions/ADR-NNN-slug.md`.
4. **Sync kanban** → `import-kanban.sh` refreshes [[features/shipped|shipped]] / [[features/backlog|backlog]].

## Product

- [[product/vision|Vision & positioning]]
- [[product/site-ux-audit-2026-12-29|Site UI/UX audit and project showcase plan (2026-12-29)]]

## Features

- [[features/index|Feature catalog]]
- [[features/shipped|Shipped]]
- [[features/backlog|Backlog]]

## Architecture

- _(Add topic notes under `foam/architecture/` and link ADRs here.)_

## Decisions (ADRs)

Index: [[decisions/index|All ADRs]]

_(No ADRs yet — copy [[decisions/ADR-template|ADR-template]] to record the first decision.)_

## PRDs & plans

| PRD | Status |
| --- | ------ |
| [[prd/PRD-45-twitch-first-auth|PRD-45]] | shipped |
| [[prd/PRD-46-seo-og-robots|PRD-46]] | shipped |
| [[prd/PRD-47-security-headers-umami|PRD-47]] | shipped |
| [[prd/PRD-48-protect-cv-surface|PRD-48]] | shipped |
| [[prd/PRD-49-pin-workspace-deps|PRD-49]] | partial |
| [[prd/PRD-85-projects-section|PRD-85]] · [[plans/PLAN-85-projects-section|PLAN-85]] | approved |

- PRD template: `foam/prd/template.md`
- Plan template: `foam/plans/template.md`

## Tags

`#product` `#architecture` `#deployment` `#data` `#auth`

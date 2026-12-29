# PLAN-85 — PROJETS section

- **Status**: draft
- **PRD**: [[../prd/PRD-85-projects-section|PRD-85]]
- **GitHub**: [#85](https://github.com/chatondearu/cda/issues/85)
- **Date**: 2026-12-30

## Summary

Add a `projects` content collection, a list page, a detail page and the entry points that lead to
them. Three projects get a page (Fluffmind as lead, nomorecallcenter, ai-dev-kit); Neomind is a
name-only teaser. One PR per slice, each based on `dev`.

The plan stays `draft` until PRD-85 is `approved`.

## Constraints (from ADRs)

| Source | Constraint |
| ------ | ---------- |
| ADRs | None recorded yet |
| PRD-85 § Privacy rule | No Neomind detail beyond the name, in any file, commit, issue or PR |
| `design-system/DESIGN.md` | No divider lines, no rounded corners, 0 ms transitions, text chips, corner marks on the priority module only |
| `AGENTS.md` § 4 | Uno semantic color tokens only |
| `AGENTS.md` § 7 | Explicit collection in the content config; native sqlite connector |
| `AGENTS.md` § 8 | Shared copy in the global locale files, page copy in local `<i18n>` blocks, links through `useLocalePath()` |

## Scope

### In scope

- PRD-85 requirements F1 to F12 and N1 to N6.

### Out of scope

- PRD-85 § Non-goals. Slices 4 and 5 only start if questions 7 and 8 ask for them.

## Technical approach

**Collection.** `projects`, page type, one Markdown file per project and locale, like `archive`.

| Field | Public | Teaser |
| ----- | ------ | ------ |
| `slug`, `locale`, `order`, `ref`, `title` | required | required |
| `visibility` | `public` | `teaser` |
| `tagline`, `status` (`active`, `beta`), `stack[]` | required | forbidden |
| `role`, `started`, `license`, `image`, `links.site`, `links.repo`, `links.docs`, `related[]` | optional | forbidden |
| `lead` | exactly one `true` per locale | forbidden |
| Markdown body | required, the four parts of F6 | forbidden |

- The schema stays flat, with optional fields. The public / teaser rule is enforced by the automated check, not by the schema alone.
- The "coming soon" text and `STBY` come from the locale files, so the teaser file holds nothing but the name.
- The audit also proposed a `private` visibility and more statuses. No project needs them, so they are left out.

**Locale fallback.** Current locale, then `en`, resolved per project so a partly translated set never
hides one. Same idea as the Twitch timeline, which falls back for the whole list.

**One module, two places.** The lead + cluster module is a single component used by `/projects` and
the home page.

**What the code says today** (`origin/dev` @ `446610c7`; differs from the audit in places)

| Fact | Consequence |
| ---- | ----------- |
| `HudNodeGraph` draws a linear chain linking each node to the next | It would show false links between projects; it cannot be the ecosystem map as is (slice 4) |
| `UiStatusChip` has two variants, error and secondary, at 8 px | `STBY` needs a neutral variant; the size is below N2 |
| `HudSpecLabel` rows are 9 px | Below N2: needs a larger size option |
| `HudCornerMarks` positions against its nearest positioned ancestor | The lead module must be a positioned container |
| Tertiary `UiButton` has no `>>` prefix | Add it once in the component, after checking current uses |
| The mobile dock shows the first five menu entries | A sixth entry silently hides the last one (question 1) |
| The top bar already renders the page `h1` | Project pages start at `h2` until that changes |
| The archive detail page answers 200 for an unknown slug | Do not copy that behaviour (F8) |
| The CV host redirects every path to `/` | `/projects` needs no extra guard; the home module stays in the main-host branch |
| The app package has no `test` script; the design system uses `node --test` | Add one to the app: `pnpm test` runs it in CI without further setup |

## Slices

One PR each. Issues are created once the breakdown has the maintainer's GO.

| Slice | Issue | Blocked by | Tasks | Size |
| ----- | ----- | ---------- | ----- | ---- |
| 1 | to create | PRD approved | Collection, check, both pages, Fluffmind entry | M |
| 2 | to create | 1 | nomorecallcenter, ai-dev-kit, Neomind teaser | S |
| 3 | to create | 2, questions 1 and 2 | Home module, menu, contact button | M |
| 4 | only if question 7 = B | 2 | Ecosystem map | M |
| 5 | only if question 8 = B | 2 | `zh` and `ja` entries | S |

After slice 1 the pages work but nothing links to them, so a partial list is not promoted. Slice 3
makes the section visible.

## Tasks

### Slice 1 — Fluffmind, end to end

- [ ] The `projects` collection exists with the fields above, and `fr` and `en` Fluffmind entries, lead, written from facts rechecked on its public pages.
- [ ] The automated check covers every entry: required and forbidden fields, one lead per locale, unique slug and order per locale, `related` slugs that exist. It is proven with invalid samples, including a teaser with a tagline and one with a body.
- [ ] `/projects` shows the module; with a single project it still looks intentional.
- [ ] `/projects/fluffmind` shows the spec sheet, the four parts and the links; missing optional facts leave no empty row.
- [ ] An unknown slug answers 404 with a link back to `/projects`.
- [ ] Shared copy exists in `fr`, `en`, `zh` and `ja`.

**Acceptance**

- [ ] `/projects` and `/en/projects` serve the Fluffmind name and sentence in the initial HTML.
- [ ] `/zh/projects/fluffmind` shows the English entry.
- [ ] `/projects/does-not-exist` answers 404.
- [ ] `pnpm check:ci` runs the new check and is green.

### Slice 2 — The three other projects

- [ ] nomorecallcenter and ai-dev-kit have `fr` and `en` entries. A fact not confirmed by the maintainer or a public page is left out.
- [ ] ai-dev-kit says that this site is maintained with it.
- [ ] Related projects: ai-dev-kit and Fluffmind link to each other. nomorecallcenter has no link unless question 6 confirms one.
- [ ] Neomind is a teaser entry: a row with its name, `STBY` and the "coming soon" text, not focusable and not a link.

**Acceptance**

- [ ] `/projects` shows four projects, Fluffmind first.
- [ ] `/projects/neomind` answers 404 in every locale.
- [ ] The Neomind files hold only the fields allowed in the teaser column, and the PR text adds nothing to them.
- [ ] The maintainer has approved the copy (question 4).

### Slice 3 — Entry points

- [ ] The home page shows the module before the Twitch timeline, with a link to `/projects`.
- [ ] The side menu and mobile dock follow the answer to question 1, with one word for projects in the menu, the dock and the page title.
- [ ] The hero buttons follow the answer to question 2.
- [ ] The contact page's projects button opens `/projects`.

**Acceptance**

- [ ] From `/`, the Fluffmind repository is at most two clicks away.
- [ ] At 375 px the dock contains projects, and every page that left the menu is still reachable.
- [ ] On the CV host, `/` shows only the access gate.

### Slice 4 — Ecosystem map (conditional)

- [ ] A design-system component draws a graph from explicit links, not from list order, with an accessible text equivalent. The links are the `related` data of the entries, and Neomind is not on the map.

**Acceptance**

- [ ] No line joins two projects that are not declared as related.

### Slice 5 — `zh` and `ja` entries (conditional)

- [ ] Each public project and the teaser have `zh` and `ja` entries, reviewed by a reader of the language.

**Acceptance**

- [ ] No English fallback is left on `/zh/projects` and `/ja/projects`.

### After the last slice

- [ ] PRD-85 `shipped`, this plan `done`, `foam/index.md` updated.
- [ ] `AGENTS.md` § 7 and § 8 mention the `projects` collection and the teaser rule.

## Risks & mitigations

| Risk | Mitigation |
| ---- | ---------- |
| A Neomind detail leaks through an entry, a commit or a PR | Forbidden fields fail CI; reviewers check the PR text; the privacy rule is in the PRD |
| Two epics edit the home page at once (#55) | Question 2 settles who owns what before slice 3 starts |
| Facts go stale (status, licence, links) | Short entries that point to the project's site; facts rechecked when written |
| Changing shared components alters other pages | Add variants or size options; leave the current defaults unchanged |
| Copy published before approval | Question 4 holds the merge of slices 1 and 2 |

## Test plan

Seams under test:

- [ ] **Content files → automated check** (`pnpm test`): valid entries pass, each invalid sample fails for its own reason.
- [ ] **HTTP response of a production build**: status codes and initial HTML for `/projects`, a public slug, the teaser slug and an unknown slug, in `fr` and `en`.
- [ ] **Rendered page, by eye and keyboard**: home, `/projects` and one detail page at 375, 768 and 1440 px, dark and light themes.
- [ ] **CV host**: a request with that `Host` header shows only the access gate on `/`.

## Verification

- [ ] `pnpm check:ci` and `pnpm build` green for each slice
- [ ] Remote CI green on each PR (base `dev`)
- [ ] UI slices: `cda-design-loop`, then `cda-design` in audit mode
- [ ] ADR recorded if a new architecture decision was made

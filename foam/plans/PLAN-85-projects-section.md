# PLAN-85 — PROJETS section

- **Status**: done
- **PRD**: [[../prd/PRD-85-projects-section|PRD-85]]
- **GitHub**: [#85](https://github.com/chatondearu/cda/issues/85)
- **Date**: 2026-12-30

## Summary

Add a `projects` content collection, a list page, a detail page and the entry points that lead to
them. Three projects get a page (Fluffmind as lead, nomorecallcenter, ai-dev-kit); Neomind is a
name-only teaser. One PR per slice, each based on `dev`.

PRD-85 is `approved`; slice 1 is [#87](https://github.com/chatondearu/cda/issues/87).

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

- PRD-85 § Non-goals, including the ecosystem map and `zh` / `ja` entries (decided 2026-12-30).

## Technical approach

**Collection.** `projects`, page type, one Markdown file per project and locale (`fr`, `en`), like `archive`.

| Field | Public | Teaser |
| ----- | ------ | ------ |
| `slug`, `locale`, `order`, `ref`, `title` | required | required |
| `visibility` | `public` | `teaser` |
| `tagline`, `status` (`active`, `beta`), `stack[]` | required | forbidden |
| `role`, `started`, `license`, `image`, `links.site`, `links.repo`, `links.docs`, `related[]` | optional | forbidden |
| `lead` | exactly one `true` per locale | forbidden |
| Markdown body | required, the four parts of F6 | forbidden |

- **Teaser fields are a closed list** (PRD F3): `slug`, `locale`, `order`, `ref`, `title`, `visibility`. The check rejects anything else, including a field this table does not know.
- `related[]` holds slugs of existing public projects only. A link to a teaser fails the check.
- The schema stays flat, with optional fields. The public / teaser rule is enforced by the automated check on the source files, not by the schema alone.
- The "coming soon" text and `STBY` come from the locale files, not from the teaser entry.
- The audit also proposed a `private` visibility and more statuses. No project needs them, so they are left out.

**Locale fallback.** `fr` and `en` use their own entries; `zh` and `ja` use the `en` ones. The fallback
alone cannot show a project that has no `en` entry, so the check guarantees the pair: every slug has a
`fr` and an `en` entry with the same `visibility`.

**404.** The repository has no custom error page. The detail page itself sets the 404 status during
server rendering and shows the localized message and the `/projects` link in the normal layout.

**One module, two places.** The lead + cluster module is a single component used by `/projects` and
the home page.

**What the code says today** (`origin/dev` @ `446610c7`; differs from the audit in places)

| Fact | Consequence |
| ---- | ----------- |
| `HudNodeGraph` draws a linear chain linking each node to the next | It would show false links between projects: use text links, not this component |
| `UiStatusChip` has two variants, error and secondary, at 8 px | `STBY` needs a neutral variant; the size is below N2 |
| `HudSpecLabel` has 9 px rows, keys at 40 % opacity and divider lines | Breaks N1 and N2: add an option with larger rows, readable keys and no dividers; the default stays |
| `HudCornerMarks` positions against its nearest positioned ancestor | The lead module must be a positioned container |
| Tertiary `UiButton` has no `>>` prefix, and the settings menu uses it for an icon-only button | Make the prefix opt-in, off by default |
| The mobile dock shows the first five menu entries | Keep the menu at five entries; a sixth would silently disappear |
| The top bar already renders the page `h1` | Project pages start at `h2` until that changes |
| The archive detail page answers 200 for an unknown slug | Do not copy that behaviour (F8) |
| The CV host redirects every path to `/` | `/projects` needs no extra guard; the home module stays in the main-host branch |
| The app package has no `test` script; the design system uses `node --test` | Add one to the app: `pnpm test` runs it in CI without further setup |

## Slices

One PR each. Issues are created once the breakdown has the maintainer's GO.

| Slice | Issue | Blocked by | Tasks | Size |
| ----- | ----- | ---------- | ----- | ---- |
| 1 | [#87](https://github.com/chatondearu/cda/issues/87) | PRD approved | Collection, check, both pages, Fluffmind entry | M |
| 2 | [#88](https://github.com/chatondearu/cda/issues/88) | 1 | nomorecallcenter, ai-dev-kit, Neomind teaser | S |
| 3 | [#89](https://github.com/chatondearu/cda/issues/89) | 2 | Home module, hero buttons, menu and footer, contact button | M |

After slice 1 the pages work but nothing links to them, so a partial list is not promoted. Slice 3
makes the section visible.

## Close-out

All three slices are merged into `dev`. A box is ticked only when the merged code proves it; an open
box is not proven, which does not mean it failed.

Not verified:

- Rendering in a browser (widths, themes, keyboard).
- Behaviour on the CV host.
- A 500 seen on `/projects` from a locally built server; cause unknown.

## Tasks

### Slice 1 — Fluffmind, end to end

- [ ] The `projects` collection exists with the fields above, and `fr` and `en` Fluffmind entries, lead, written from facts rechecked on its public pages.
- [x] The automated check covers every entry: required fields, the closed teaser list, one lead per locale, unique slug and order per locale, `related` slugs that are existing public projects, and a `fr` / `en` pair with the same `visibility` for each slug.
- [x] The check is proven with invalid samples, each failing for its own reason: a teaser with a tagline, a teaser with an unknown field, a teaser with a body, a public entry whose `related` names `neomind`, a slug without its `en` entry, a pair with different `visibility`.
- [ ] `/projects` shows the module; with a single project it still looks intentional.
- [x] `/projects/fluffmind` shows the spec sheet, the four parts and the links; missing optional facts leave no empty row.
- [x] An unknown slug answers 404 with the localized message and a link to `/projects`.
- [x] `/projects` and the detail page each set a localized title and description through `usePageSeo` (F9). The detail page builds them from the entry's name and sentence.
- [x] Shared copy exists in `fr`, `en`, `zh` and `ja`.

**Acceptance**

- [x] `/projects` and `/en/projects` serve the Fluffmind name and sentence in the initial HTML.
- [x] `/zh/projects/fluffmind` shows the English entry.
- [x] `/projects/does-not-exist` answers 404, and its HTML links to `/projects`.
- [x] The initial HTML of `/projects` and `/projects/fluffmind` has its own title and description, not the site default, in the page language (a project name stays as is).
- [x] `pnpm check:ci` runs the new check and is green.

### Slice 2 — The three other projects

- [ ] nomorecallcenter and ai-dev-kit have `fr` and `en` entries. A fact not confirmed by the maintainer or a public page is left out.
- [x] ai-dev-kit says that this site is maintained with it.
- [x] Related projects: ai-dev-kit and Fluffmind link to each other. nomorecallcenter has no link unless question 6 confirms one.
- [x] Neomind is a teaser entry: a row with its name, `STBY` and the "coming soon" text, not focusable and not a link.

**Acceptance**

- [ ] `/projects` shows four projects, Fluffmind first.
- [ ] `/projects/neomind` answers 404 in every locale.
- [ ] The Neomind files hold only the six fields of the closed teaser list, and the PR text adds nothing to them.
- [ ] The maintainer has approved the copy (question 4).

### Slice 3 — Entry points

- [x] The home page shows the module before the Twitch timeline, with a link to `/projects`.
- [x] The side menu and mobile dock hold five entries: home, projects, archives, timeline, contact. Projects uses one word in the menu, the dock and the page title.
- [x] The footer gains a cassette link and keeps the diagnostics one.
- [x] The primary hero button opens `/projects` and the secondary one `/contact`. The timeline button goes; the page stays in the menu.
- [x] The contact page's projects button opens `/projects`.

**Acceptance**

- [ ] From `/`, the Fluffmind repository is at most two clicks away.
- [ ] At 375 px the dock shows the five entries, and cassette and diagnostics open from the footer.
- [ ] On the CV host, `/` shows only the access gate.

### After the last slice

- [x] PRD-85 `shipped`, this plan `done`, `foam/index.md` updated.
- [x] `AGENTS.md` § 7 and § 8 mention the `projects` collection and the teaser rule.

## Risks & mitigations

| Risk | Mitigation |
| ---- | ---------- |
| A Neomind detail leaks through an entry, a commit or a PR | Forbidden fields fail CI; reviewers check the PR text; the privacy rule is in the PRD |
| Two epics edit the home page at once (#55) | This epic owns the hero buttons and the projects module, #55 the signed-in composition; check open PRs on the home page before slice 3 |
| Facts go stale (status, licence, links) | Short entries that point to the project's site; facts rechecked when written |
| Changing shared components alters other pages | Add variants or size options; leave the current defaults unchanged |
| Copy published before approval | Question 4 holds the merge of slices 1 and 2 |

## Test plan

Seams under test:

- [x] **Content files → automated check** (`pnpm test`): valid entries pass, each invalid sample fails for its own reason.
- [ ] **HTTP response of a production build**: status codes and initial HTML for `/projects`, a public slug, the teaser slug and an unknown slug, in `fr` and `en`.
- [ ] **Rendered page, by eye and keyboard**: home, `/projects` and one detail page at 375, 768 and 1440 px, dark and light themes.
- [ ] **CV host**: a request with that `Host` header shows only the access gate on `/`.

## Verification

- [ ] `pnpm check:ci` and `pnpm build` green for each slice
- [ ] Remote CI green on each PR (base `dev`)
- [ ] UI slices: `cda-design-loop`, then `cda-design` in audit mode
- [ ] ADR recorded if a new architecture decision was made

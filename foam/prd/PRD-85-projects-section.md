# PRD-85 — PROJETS section

- **Status**: approved
- **GitHub**: [#85](https://github.com/chatondearu/cda/issues/85)
- **Date**: 2026-12-30
- **Tags**: #product #content

The maintainer approves the scope. An open question holds only the slice it names (§ Open questions).

## Problem

The site is a developer showcase, but none of the current projects appears on it. The only code
showcase is `/archive`, generated from GitHub, without text, under a name that says "past".
A visitor cannot answer "what is this person building now?".

Source: [[../product/site-ux-audit-2026-12-29|site audit]], finding G1 (High) and § 3.

## Decisions already made (maintainer)

| Decision | Effect |
| -------- | ------ |
| Four projects: Fluffmind, nomorecallcenter, ai-dev-kit, Neomind | No other project in this epic |
| Fluffmind is the lead project | Large module on the home page and on `/projects` |
| Neomind may be **named**, as a "coming soon" teaser and nothing more | Replaces the anonymous slot of audit § 3.5, step 1 |
| Menu (question 1): home, projects, archives, timeline, contact | Cassette and diagnostics move to the footer; same five entries in the mobile dock |
| Home hero (question 2): "see the projects" becomes the primary button, in this epic | Contact becomes the secondary button (audit H2). [#55](https://github.com/chatondearu/cda/issues/55) covers the denser signed-in home, not these buttons |
| Ecosystem map (question 7): not now | Related projects are shown as text links only |
| Languages (question 8): entries in `fr` and `en` | `zh` and `ja` pages show the English entry |

Questions 1, 2, 7 and 8 were answered on 2026-12-30.

## Goals

- [ ] A visitor finds the current projects from the home page and from the menu.
- [ ] Each public project has a page: the problem, what it does, how it is built, where it stands.
- [ ] Neomind is announced by name only.
- [ ] Adding or updating a project is a content change, with no code change.

## Non-goals

- Rewriting the hero text, reordering the timeline or fixing the archives (audit proposals 2 and 5).
- Renaming the menu entries that stay or the existing footer links (rest of audit proposal 3).
- An ecosystem map, and `zh` or `ja` project entries.
- Replacing `/archive` or changing its GitHub sync.
- Copying the content of the projects' own sites: the page is short and points to them.
- Any description, link, date, stack or status for Neomind.
- A sitemap, a custom error page, a blog or a build log.

## Users & scenarios

| Persona | Scenario |
| ------- | -------- |
| Recruiter or client | Lands on `/`, sees the lead project, opens its page, then the repository |
| Developer | Looks for the repository, licence and stack of one project in a few seconds |
| Twitch viewer | Heard about a project live, finds it from the menu on a phone |
| Maintainer | Adds a project or announces Neomind by editing Markdown |

## Requirements

### Functional

**Content**

- [ ] F1. A `projects` content collection holds one entry per project in `fr` and in `en`. The `zh` and `ja` pages show the English entry.
- [ ] F2. An entry is either `public` or `teaser`. A public entry carries: reference code, name, one plain sentence, status, role, stack, start date, licence, links (site, repository, docs), related projects. Links and unknown facts are optional; an unknown fact is hidden, never invented. Related projects are existing **public** projects only, never a teaser.
- [ ] F3. A teaser entry holds exactly these fields: `slug`, `locale`, `order`, `ref`, `title`, `visibility`. This is a closed list: any other field, or any body text, fails the automated check (F12).
- [ ] F4. Exactly one entry per locale is the lead. A teaser cannot be the lead.

**Pages**

- [ ] F5. `/projects` lists the four projects: the lead in a large module, the others in a dense cluster, in `order`.
- [ ] F6. `/projects/<slug>` shows a public project: spec sheet, then four short parts (problem, what it does, how it is built, status and next step), its links and its related projects as text links.
- [ ] F7. The teaser row shows the name, `STBY` and a localized "coming soon" text. It is not a link.
- [ ] F8. An unknown slug, or the slug of a teaser, answers HTTP 404. The page keeps the site layout and shows a localized message with a link to `/projects`.
- [ ] F9. Both pages have their own localized title and description (`usePageSeo`).

**Entry points**

- [ ] F10. The home page shows the projects module before the Twitch timeline, with a link to `/projects`. The primary hero button opens `/projects`, the secondary one `/contact`. None of this appears on the CV host.
- [ ] F11. The side menu and the mobile dock hold the same five entries: home, projects, archives, timeline, contact. Cassette and diagnostics are reachable from the footer. The contact button `PARCOURIR_LES_PROJETS`, which opens `/archive` today, opens `/projects`.

**Safeguard**

- [ ] F12. An automated check, run by `pnpm test`, rejects entries that break F2, F3 or F4. It also requires every slug to have both a `fr` and an `en` entry with the same `visibility`.

### Non-functional

- [ ] N1. Design follows `design-system/DESIGN.md`: tonal surfaces instead of divider lines, corner marks on the lead module only, text status chips (`ACT`, `BETA`, `STBY`), no new standard icon in the module or pages.
- [ ] N2. Text that carries information is at least 0.6875 rem (DESIGN.md § 3) and reaches 4.5:1 contrast in dark and light themes. This covers the projects module and pages; the existing dock and footer styles are left to audit proposal 6.
- [ ] N3. Readable at 375, 768 and 1440 px, with no horizontal scroll and full keyboard access.
- [ ] N4. Code names are in English; every sentence and action label is in the page language, with its accents, and every code name is followed by a plain sentence.
- [ ] N5. Project images are stored in the repository, never loaded from a third party.
- [ ] N6. `pnpm check:ci` and remote CI are green.

## Privacy rule for teasers

Hiding a field in the page is not enough. This repository is public, and Nuxt Content can send a
collection's data to the browser. So **a detail that must stay private is never written** in an
entry, a commit, an issue, a PR or a test. Anything about Neomind beyond its name and "coming soon"
needs the maintainer's explicit OK first.

## Content sources

Known facts and their sources are in audit § 3.4 (public pages read on 2026-12-29). They are
rechecked on the public pages when each entry is written.

| Ref | Project | Type | Status | Still missing |
| --- | ------- | ---- | ------ | ------------- |
| `PRJ-01` | Fluffmind (lead) | public | `ACT` | role, start date, image |
| `PRJ-02` | nomorecallcenter | public | `BETA` | role, start date, choice of image |
| `PRJ-03` | ai-dev-kit | public | `ACT` | role, start date, licence |
| `PRJ-04` | Neomind | teaser | none (`STBY` shown) | nothing: name only |

## Related project memory

- Audit: [[../product/site-ux-audit-2026-12-29|Site UI/UX audit and project showcase plan]]
- ADRs: none recorded yet
- Design: `design-system/DESIGN.md`
- Neighbour: [#55](https://github.com/chatondearu/cda/issues/55) also touches the home page (composition by session)

## Open questions

None of these is decided. Each one holds what the last column names, not the whole epic.
Questions 1, 2, 7 and 8 are closed (§ Decisions already made); the others keep their number.

| # | Question | Options | Recommendation | Holds |
| - | -------- | ------- | -------------- | ----- |
| 3 | What are your role and the start date for each public project, and the licence of ai-dev-kit? | Free answer; a missing fact is hidden | Give them in one reply | None |
| 4 | Are the proposed French sentences (audit § 3.4) approved, and is `BETA` right for nomorecallcenter? | Approve or edit | Review them in the content PRs | Merge of slices 1 and 2 |
| 5 | Which images? Fluffmind's site has no capture; nomorecallcenter's has five. | **A.** You supply one capture per project. **B.** Launch without images. | B, then add them | None |
| 6 | Are nomorecallcenter and ai-dev-kit related? The audit found hints only. | Yes, with a one-line reason, or no | No link until confirmed | None |

## Success metrics

- From `/`, a public project's repository is reachable in at most two clicks.
- Three public project pages and one teaser are live in `fr` and `en`.
- Switching Neomind from teaser to public needs only a content change.

## Implementation pointer

[[../plans/PLAN-85-projects-section|PLAN-85]]

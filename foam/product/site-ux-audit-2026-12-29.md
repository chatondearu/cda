# UI/UX audit of the CDA site (chatondearu.fr) and project showcase

`#product`

- **Date:** 2026-12-29. Read-only audit, no code changed.
- **Code read:** `origin/dev` @ `4813f7c1`.
- **Method:** skill `cda-design-principles` (per-element protocol, severity, cited source). Design source: `design-system/DESIGN.md`.
- **Visual rendering seen: none.** No screenshot, no screen width. The `dev` **code** was read, plus the **text served** by the live site for 10 pages (see § 0). The table at the top of § 1 says what each finding rests on.
- **The live site is behind `dev`:** no `/login`, empty `/cda-lab`, cassette page without text.
- **Projects:** Fluffmind, nomorecallcenter and ai-dev-kit are **public** (GitHub pages load without an account). A fourth project (not yet announced) has a reserved slot only.

UI strings in `CODE_STYLE` or quoted French are kept as they appear (or are proposed to appear) in the `fr` locale.

## Top 5 proposals

1. **Create a `PROJETS` section** (content collection, list page, detail page, home module) for Fluffmind, nomorecallcenter, ai-dev-kit, plus an anonymous reserved slot for the fourth project (not yet announced). Effort **L**.
2. **Rewrite the top of the home page:** one clear sentence (who, what), primary button to the projects, projects before the Twitch timeline. Effort **S**.
3. **Redo the navigation:** `ACCUEIL · PROJETS · ARCHIVES · PARCOURS · CONTACT`, same words on desktop and mobile, footer links that say where they lead. Effort **M**.
4. **Fix `UiButton`**, which forces `type="button"`: from the code, the `/login` e-mail form cannot be submitted, and the CV gate button does nothing on click. Not reproduced in a browser. Effort **S**.
5. **Archives: status and cards.** The red `UNFINISHED` comes from the GitHub "archived" flag (15 entries out of 28, confirmed live). Replace it with a neutral status, make the whole card clickable. Effort **S**.

## Contents

- § 0 Scope
- § 1 Findings per page
- § 2 Ranked proposals
- § 3 Showcasing the projects
- § 4 Limits and open follow-ups

---

## 0. Scope

| Screen | Route | States read (code) |
| ------ | ----- | ------------------ |
| Shell | top bar, side menu, mobile dock, footer, settings menu, Umami banner | default |
| Home | `/` | default |
| Timeline | `/timeline`, `/timeline/[slug]` | default, not found |
| Archives | `/archive`, `/archive/[slug]` | default, not found |
| Contact | `/contact` | default |
| Cassette | `/cassette` | default |
| CDA_LAB | `/cda-lab` | default, empty |
| Diagnostics | `/system/diag` | default |
| Sign-in | `/login` | guest, signed in, error |
| Account, clans | `/account`, `/clans`, `/clans/[id]` | loading, error, empty, default |
| CV gate | `meHost` host, `/rx-quiet/.../career/access` | default, error |

**What was actually seen**

| Level | Pages |
| ----- | ----- |
| **Visual rendering** (screenshot, width) | none |
| **Text served by the live site** (`chatondearu.fr`, read with WebFetch on 2026-12-29) | `/`, `/en`, `/timeline`, `/archive`, `/archive/vue-maplibre`, `/archive/<unknown>`, `/contact`, `/cassette`, `/cda-lab`, `/system/diag` |
| **Live error response** | `/login` and an unknown URL answer 404 (body not read) |
| **Code only** (`dev`) | `/login`, `/account`, `/clans`, CV gate, `/timeline/[slug]`, all styles and sizes |

The served text confirms structure, labels and links. It says nothing about layout, colors or sizes.

- **Language read:** `fr` in full, `en` partly. `zh` and `ja` not reviewed.
- **Theme read:** dark. Light theme not assessed.
- **Product intent:** `foam/product/vision.md` is an empty template. Intent inferred from `AGENTS.md` ("personal developer showcase/archive site") and `foam/prd/PRD-46-seo-og-robots.md:43` ("public showcase + Twitch community gateway + separate CV host").

Source keys (the skill's `references/books.md`): **N** Norman, **K** Krug, **RUI** Refactoring UI, **L** Laws of UX, **AF** About Face, **M** Microcopy, **NN1…NN10** Nielsen, **M3** Material 3, **HIG** Apple HIG, **DS** `design-system/DESIGN.md`.

Severity scale: **Blocking**, **High**, **Medium**, **Low**. Shortened evidence paths: `pages/…`, `layouts/…`, `components/…` are under `modules/app/app/`; `i18n/…` and `content/…` under `modules/app/`; `Ui*.vue`, `Hud*.vue`, `useSystemData.ts` and `design-system.css` under `modules/design-system/app/`.

---

## 1. Findings per page

42 findings: 0 confirmed blocking · 7 high (2 of them not reproduced in a browser) · 26 medium · 9 low.

**What each finding rests on**

| Basis | Findings |
| ----- | -------- |
| Code **and** live served text | G1, G2, G3, G4, G5, G9, G10, G11, G12, G13, H1, H2, H3, H4, H6, T1, T2, T3, A1, A2, A3, A4, C1, K1, L2, D1 |
| Code only | G6, G7, G8, G14, G15, H5, T4, T5, C2, L1, LG1, LG2, LG3, AC1, CV1, CV2 |
| Seen on screen | none |

Everything about size, color, alignment or overflow is therefore a code reading, not an observation.

### 1.1 Shell (all pages)

#### G1. The current projects appear nowhere on the site — High
- Screen: whole site
- Element: showcase content
- Principle: design for the user's goals (AF, goals and personas); the home page says what the site is and what is there (K, the homepage)
- Current: no mention of Fluffmind, nomorecallcenter or ai-dev-kit in `modules/`. Across the repository, only `AGENTS.md:18,47,51` (cdamux, Fluffmind) and `foam/README.md:20` (ai-dev-kit) name them, as tools rather than as showcased projects. The only code showcase is `/archive`, generated from public non-fork GitHub repositories (`scripts/sync-github-archives.mjs:155-156`), last synced on 2026-04-22.
- Proposed: a dedicated `PROJETS` section (§ 3).

#### G2. The main navigation gives 2 of 5 slots to decorative pages — High
- Screen: side menu, mobile dock
- Element: `navItems` (`modules/design-system/app/composables/useSystemData.ts:109-115`)
- Principle: few entries, grouped by task (L, Hick; K, navigation); each screen serves a goal (AF, goals)
- Current: `BASE_ACCUEIL · CHRONO_LOG · DEPOT_ARCHIVES · CASSETTE_VOIX · DIAG_SYSTEME`. `CASSETTE_VOIX` itself says the player "will come later" (`pages/cassette.vue:81`). `DIAG_SYSTEME` shows decorative telemetry (see D1). `Contact` and `CDA_LAB` are not in the menu. The mobile dock cuts at 5 entries (`UiMobileDockNav.vue:15`).
- Proposed: `ACCUEIL · PROJETS · ARCHIVES · PARCOURS · CONTACT`. Cassette, CDA_LAB and diagnostics move to the footer under a "MODULES" heading.

#### G3. Footer links do not say where they lead — Medium
- Screen: footer
- Element: `footerLinks` (`layouts/default.vue:11-17`, `i18n/locales/fr.json:21-27`)
- Principle: speak the user's language (NN2); self-evident (K, usability laws); predictable conceptual model (N)
- Current: `TERMINAL_EXIT` → home, `OPEN_CHANNEL` → contact, `ENCRYPT_DATA` → diagnostics, `SYSTEM_HALT` → CDA_LAB, `CORE_DUMP` → archives. Outside the home page, `OPEN_CHANNEL` is the only path to contact.
- Proposed: keep the code style, name the destination: `ACCUEIL`, `CONTACT`, `DIAGNOSTIC`, `CDA_LAB`, `ARCHIVES`.

#### G4. Three different names for the same page — Medium
- Screen: side menu, dock, page titles
- Element: navigation labels (`fr.json:38-50`, `fr.json:85-99`)
- Principle: same word for the same thing (NN4); menu names are page titles (K, navigation)
- Current: `CHRONO_LOG` (menu) / `LOG` (dock) / `BROADCAST_LOG … MON_PARCOURS_EN_LIVE` (title) / `LOGIC_FLOW_CHRONO` (section). `DEPOT_ARCHIVES` / `ARCHIVE` / `ARCHIVE_REPOSITORY`. `CASSETTE_VOIX` / `VOIX` / `CASSETTE_INT // ANALOG_LOG`.
- Proposed: one word per destination, reused as is in the menu, the dock and the page `h1`.

#### G5. The top bar shows a fake system status instead of the site name — Medium
- Screen: top bar
- Element: `h1` (`UiTopBar.vue:18`, `AppSiteTopBar.vue:17-27`)
- Principle: displayed status is true (NN1); "which site, which page" always visible (K, navigation)
- Current: each page's `h1` is `REF-01/SYS_STATUS: NOMINAL`. On every page change it switches to `SYNCING` or `SCANNING` at random for 2.2 s (`useSystemData.ts:306-324`). The site name is not written, only the logo carries it. `USER: ADMIN_01` is shown to an anonymous visitor.
- Proposed: `h1` = `CHATONDEARU // <PAGE>`. The decorative status becomes secondary micro-text and stops changing at random.

#### G6. Micro-text below the legibility threshold — Medium
- Screen: mobile dock, footer, section headers, cards
- Element: classes `text-[8px]`, `text-[9px]`, `text-[10px]` with `text-primary/40`
- Principle: check contrast, do not grey out useful text (RUI, working with color); minimum micro-label size set at 0.6875 rem (DS § 3); touch targets of 44 pt / 48 dp (HIG, M3)
- Current: dock labels at 8 px and 40 % opacity (`UiMobileDockNav.vue:18,25`), footer links at 10 px and 40 % (`UiFooterLinks.vue:30,35`). Contrast **computed by hand from the tokens** (`design-system.css:9,19,24`): about 3.2:1 for `primary/40`, about 2.7:1 for `primary_fixed_dim/40`. The usual threshold for small text is 4.5:1. Dock entries have no padding: the target is the 24 px icon plus the label.
- Proposed: 11 px floor (the design source value), minimum 70 % opacity for any text carrying information, 44 px touch area per dock entry.

#### G7. The input field has no focus indicator — Medium
- Screen: `/login`, CV gate
- Element: `UiCommandInput` (`UiCommandInput.vue:47`)
- Principle: every action has visible feedback (N, feedback; NN1)
- Current: `outline-none` with no replacement style. The bottom border does not change on focus. No skip-to-content link.
- Proposed: on focus, 2 px `primary` bottom border and block cursor (DS § 5, Input Fields). Add a skip link.

#### G8. Language switching is hidden and badly named — Medium
- Screen: settings menu
- Element: `AppSettingsMenu.vue:47-78`, `modules/app/nuxt.config.ts:67-70`
- Principle: recognition over recall (NN6); user's language (NN2); convention of other sites (L, Jakob)
- Current: behind a connector icon (`settings_input_component`). Languages are labelled `Francais`, `English`, `Chinese`, `Japanese`.
- Proposed: language code visible in the top bar (`FR ▾`). Names in their own language: `Français`, `English`, `中文`, `日本語`.

#### G9. French without accents or apostrophes, French / English mix — Medium
- Screen: whole site in `fr`
- Element: `i18n/locales/fr.json`
- Principle: plain language, one voice (M, tone and voice; NN4)
- Current: "experiences", "createur", "d histoire", "s executer", "Parametres" (`fr.json:16,33,54,59`). English text in the `fr` locale: `Initializing Deep Systems` (`fr.json:154`), `PRIORITY CAPSULES`, `OTHER PUBLIC REPOSITORIES`, `DATA CAPSULE NOT FOUND` (`fr.json:95-100`), `REQUEST_CV_ACCESS` (`fr.json:123`).
- Proposed: a simple rule. **Codes** (`REF-02`, `MODULE_03`) stay in English. Every **sentence** and **action label** is in the page language, with accents.

#### G10. Standard icons against the design source, loaded from Google — Medium
- Screen: menu, dock, hero, cards, cassette
- Element: `UiMaterialIcon.vue`, `modules/design-system/nuxt.config.ts:30`
- Principle: consistency with the project's own rules (NN4); "No Standard Icons" (DS § 6)
- Current: Material Symbols everywhere, although the design system already has `HudGlyph` and `HudIcon`. The icon is ligature text without `aria-hidden`: a screen reader reads the word, and if the font fails to load the word is displayed. Confirmed in the served text: `USER: ADMIN_01settings_input_component`, links `home BASE_ACCUEIL`, `inventory_2 DEPOT_ARCHIVES`. Fonts come from Google Fonts (third-party call).
- Proposed: text labels or in-house glyphs; `aria-hidden="true"` on every decorative icon; self-hosted fonts.

#### G11. No error page, dead ends on missing content — Medium
- Screen: any unknown URL, `/archive/<unknown>`, `/timeline/<unknown>`
- Element: no `error.vue`; `v-else` blocks (`pages/archive/[slug].vue:65-70`, `pages/timeline/[slug].vue:38-43`)
- Principle: say what happened and how to continue (NN9; M, error messages); clear exit (NN3)
- Current: `DATA CAPSULE NOT FOUND` or `JALON INTROUVABLE`, with no back link in the content (the menu remains). Live, `/archive/<unknown>` is served as a normal page, without an error code. A URL outside the routes does answer 404, but the repository has no custom page for it: it is the default Nuxt error page (body not read).
- Proposed: `error.vue` in the site's language, a real 404 code, the message « Cette capsule n'existe pas ou a été déplacée » and a `RETOUR_AUX_ARCHIVES` button.

#### G12. Page titles and metadata in code names — Medium
- Screen: search results, tabs, shares
- Element: `usePageSeo`; pages without metadata
- Principle: say which site this is (K, the homepage)
- Current: default title `CDA_LAB // LOGICAL MACHINE` (`modules/app/nuxt.config.ts:44`). No metadata on `/archive`, `/archive/[slug]`, `/timeline/[slug]`, `/system/diag`. The hero title is rendered empty server-side, then typed letter by letter client-side: the source text sits in a zero-size `aria-hidden` `span` (`UiTerminalTyping.vue:2-15`). No sitemap (deferred, `public/robots.txt:3`). Confirmed in the served text: on the home page, `JOURNAL_DE_BORD / [ CHATONDEARU ] / CODE_AND_LIVE` is in no heading; the page headings are `REF-01/SYS_STATUS: NOMINAL` (h1) then `DIAGNOSTIC_v4.2` (h2, menu decoration). The archive detail page has two `h1`.
- Proposed: titles such as `ChatonDeAru — développeur web (Vue, Nuxt) · Projets`. Render the title server-side, animate only as an enhancement. One `h1` per page, the content's.

#### G13. Fictional copyright notice, no publisher identity — Medium
- Screen: footer
- Element: `ui.copyright` (`fr.json:151`)
- Principle: match the real world (NN2). **A note of taste and risk, not legal advice.**
- Current: `©2122 WEYLAND-YUTANI // LOGICAL_MACHINE_OS`, a third party's fictional brand in place of the rights holder. No legal notice page.
- Proposed: `© 2026 ChatonDeAru` and a `MENTIONS` link. Owner's call.

#### G14. Motion without a "reduced motion" guard — Low
- Screen: all
- Element: hero typing, grid canvas (`UiPageFrame.vue:136-153`), `animate-pulse`, cassette reels
- Principle: respect the reduced-motion setting (HIG, accessibility); no easing (DS § 6)
- Current: only the `.hud-motion-target` class is disabled by `prefers-reduced-motion` (`design-system.css:169-174`). The card image has a 500 ms transition (`UiArchiveCard.vue:26`), against the "0 ms" rule.
- Proposed: one global guard; stop the canvas loop when the pointer is still.

#### G15. Duplicate theme toggle — Low
- Screen: settings menu and footer
- Element: `AppSettingsMenu.vue:80-93`, `UiFooterLinks.vue:44-55`
- Principle: minimalism (NN8); same look for the same function (L, similarity)
- Current: two controls, two button styles.
- Proposed: keep one, in the settings menu.

### 1.2 Home `/`

#### H1. The hero says neither who is speaking nor what is here — High
- Screen: `/`
- Element: title and status line (`pages/index.vue:54-63`, `fr.json:57-59`, `UiHeroCommand.vue:15`)
- Principle: the home page answers "what is this, what can I do" (K, the homepage); front-load the essential (M, plain language)
- Current: `>> Initializing Deep Systems` then `JOURNAL_DE_BORD / [ CHATONDEARU ] / CODE_AND_LIVE`. The useful information only arrives in the paragraph.
- Proposed: keep the `[ CHATONDEARU ]` block, replace the two code lines with one sentence. Example for the owner to validate: « Développeur web. Je construis des outils pour mieux travailler avec les agents de code, et je le raconte en direct. » Status line: `>> 4 PROJETS ACTIFS`.

#### H2. The primary button asks for contact before showing anything — High
- Screen: `/`
- Element: hero actions (`pages/index.vue:65-72`, `fr.json:60-61`)
- Principle: one clear primary action per view (RUI, hierarchy); the label states the outcome (M, buttons and labels)
- Current: primary `ECRIRE_A_CHATON` → contact. Secondary `VOIR_MON_PARCOURS` → Twitch timeline (not a developer career). No button to the projects.
- Proposed: primary `VOIR_LES_PROJETS` → `/projects`. Secondary `ME_CONTACTER` → `/contact`.

#### H3. The Twitch timeline comes before the code — Medium
- Screen: `/`
- Element: section order (`pages/index.vue:74-85`)
- Principle: visual hierarchy follows importance (K, scanning; RUI, hierarchy)
- Current: hero, then all 5 Twitch milestones (last known stream: 2022-05-08), then 3 archives chosen by GitHub pinning, then the cassette.
- Proposed: hero → active projects → 3 archives → timeline reduced to 2 milestones with a "see all" link.

#### H4. Five cassette buttons that do nothing — Medium
- Screen: `/`, `/cassette`
- Element: `UiCassetteDeck.vue:66-113`
- Principle: what looks clickable acts (N, signifiers); every action has feedback (N, feedback)
- Current: buttons with a pressed effect, no handler, no accessible name. A screen reader reads the icon word (`play_arrow`).
- Proposed: until there is sound, make the deck decorative (`aria-hidden`, no `button`) or remove it from the home page.

#### H5. On an archive card, only a 14 px icon is clickable — Medium
- Screen: `/`, `/archive`
- Element: `UiArchiveCard.vue:39-48`
- Principle: large target for a frequent action (L, Fitts); the icon announces the right outcome (N, signifiers; L, Jakob)
- Current: neither title nor image is a link. The `open_in_new` icon usually means "external link", here it opens an internal page.
- Proposed: the whole card is the link; card footer `>> OUVRIR` (tertiary button, DS § 5).

#### H6. No "all archives" link under the 3 cards — Low
- Screen: `/`
- Element: archives section (`pages/index.vue:75-84`)
- Principle: show where to go next (K, navigation)
- Current: 3 cards, then the cassette.
- Proposed: `>> TOUTES_LES_ARCHIVES (28)`.

### 1.3 Timeline `/timeline`

#### T1. Milestone titles are codes that do not describe the event — Medium
- Screen: `/timeline`, `/`
- Element: `content/streamer-timeline/fr/*.md`
- Principle: the user's words, scannable (M, plain language; K, scanning)
- Current: `CHANNEL_INFRA_EXPANSION` for « pic historique à 73 viewers » (`channel-infra-expansion.md:6-8`). English titles in the `fr` locale.
- Proposed: a telling title, code as reference: `PIC_D_AUDIENCE — 73 VIEWERS`, `REF: TWITCHTRACKER`.

#### T2. An invented counter next to "verified public data" — Medium
- Screen: `/timeline`
- Element: `UiTimeline.vue:20`, `useTimelineVerifiedData.ts:12-21`
- Principle: displayed status is true (NN1); every extra piece of information competes with the useful one (NN8)
- Current: the header shows `TOTAL_UPTIME: 124,800.000_HRS`, a decorative value. Below, a block promises « des chiffres concrets… sans gonfler les stats ». The figures are hard-coded, dated 2026-04-23, with raw dates (`2018-10-23`).
- Proposed: remove the counter from this section; dates in local format; show the data's age (« relevé il y a 8 mois »).

#### T3. "Parcours" promises a career, the page shows a Twitch channel — Medium
- Screen: `/` → `/timeline`
- Element: `fr.json:61`, `pages/timeline.vue:21-31`
- Principle: the label announces the outcome (M, buttons and labels; NN2)
- Current: `VOIR_MON_PARCOURS` leads to the 2018-2022 streaming history.
- Proposed: name the page `PARCOURS_LIVE` or add project milestones to it (§ 3.2).

#### T4. Corner marks outside their module — Low
- Screen: `/timeline`, `/timeline/[slug]`, `/archive/[slug]`
- Element: `HudCornerMarks` inside a parent without `relative` (`pages/timeline.vue:35`, `pages/timeline/[slug].vue:16`, `pages/archive/[slug].vue:19`)
- Principle: common region carries meaning (L, common region)
- Current: from the code, the marks position against an ancestor wider than the card. Visual effect not seen.
- Proposed: add `relative` to the container.

#### T5. "See more" rendered as a large button — Low
- Screen: `/timeline`
- Element: `UiTimelineItem.vue:49-55`, `UiButton.vue:6-10`
- Principle: de-emphasize the secondary (RUI, hierarchy)
- Current: `size="sm"` is not a `UiButton` prop, the button keeps its full size.
- Proposed: tertiary variant `>> VOIR_PLUS`.

### 1.4 Archives `/archive`

#### A1. 15 of 28 projects labelled `UNFINISHED` in error red — High
- Screen: `/archive`, `/`
- Element: `UiArchiveCard.vue:18-21`, `scripts/sync-github-archives.mjs:26-28`
- Principle: match the real world (NN2); do not carry meaning by color alone, reserve red for the critical (RUI, working with color); `error_container` = "critical failures" (DS § 5, Chips)
- Current: the status comes from the GitHub "archived" flag. An archived repository is not a failed project. Count confirmed live: 15 `UNFINISHED`, 13 `NOMINAL`. The showcase thus shows more red chips (15) than neutral ones (13).
- Proposed: `ARCH` (archived) in `surface_container_highest`, `ACT` in `secondary_container`. 3 to 4 letter abbreviations as the design source asks.

#### A2. The archive detail page says nothing more than the card — Medium
- Screen: `/archive/[slug]`
- Element: `pages/archive/[slug].vue:17-64`
- Principle: remove work that serves the tool and not the goal (AF, excise)
- Current: same title, description and tech, plus the links. The Markdown body is not rendered, and all 28 `fr` bodies are the placeholder « Etendre cette capsule dans Nuxt Studio ».
- Proposed: either the card opens the repository directly, or the detail page gets real content (role, year, what was learned).

#### A3. 28 flat cards, no sorting or filter — Medium
- Screen: `/archive`
- Element: `pages/archive/index.vue:33-52`
- Principle: fewer choices per decision point, group (L, Hick; L, Miller)
- Current: 10 "priority" (including the profile repository and one project marked unfinished) and 18 "others", with no year or filter.
- Proposed: 4 to 6 highlights; the rest in a dense table (name, tech, year, status) with a tech filter. `HudTable` already exists.

#### A4. Off-palette visuals and a third-party service at display time — Low
- Screen: `/archive`
- Element: `scripts/sync-github-archives.mjs:38-62`, `UiArchiveCard.vue:23-27`
- Principle: consistency (NN4); amber palette (DS § 2)
- Current: cyan SVG thumbnails (`#6EE7F9`), dimmed to 50 % and greyscaled. Two entries load a capture from `image.thum.io` on every display.
- Proposed: thumbnails using the theme tokens; captures stored in the repository.

### 1.5 Contact `/contact`

#### C1. No Twitch or social link on a site about the channel — Medium
- Screen: `/contact`, footer
- Element: `pages/contact.vue:4-7`
- Principle: each screen serves a goal (AF, goals)
- Current: e-mail and GitHub only. Code search: no `twitch.tv`, Discord or other network link (except LinkedIn in the protected CV area).
- Proposed: add `TWITCH` and, if wanted, `DISCORD` to `CANAUX_DIRECTS` and the footer.

#### C2. E-mail link opened in a new tab — Low
- Screen: `/contact`
- Element: `pages/contact.vue:68-72`
- Principle: expected behaviour (L, Jakob)
- Current: `target="_blank"` on the `mailto:` too.
- Proposed: `_blank` for `https` links only.

"Ok" verdict: verb + object action labels (`M_ENVOYER_UN_MESSAGE`, `PARCOURIR_LES_PROJETS`), announced response time.

### 1.6 Cassette `/cassette`

#### K1. A placeholder page in the main menu that describes its own interface — Medium
- Screen: `/cassette`
- Element: `pages/cassette.vue:76-93`
- Principle: cut filler (K, omitting words); minimalism (NN8)
- Current: on `dev`, « Le deck ci-dessous est le chrome analogique ; le player audio complet arrivera plus tard. » The three blocks describe intentions, not content. Live, the page only holds the deck, with no text.
- Proposed: remove from the menu until sound arrives; one status sentence: « Aucune archive voix publiée pour l'instant. »

### 1.7 CDA_LAB `/cda-lab`

#### L1. Non-clickable capsules, in English, about the site itself — Medium
- Screen: `/cda-lab`
- Element: `pages/cda-lab/index.vue:78-115`, `content/cda_lab/*.md`
- Principle: what looks like a card opens (N, signifiers); the user's language (NN2)
- Current: 4 capsules with no link or displayed body, written in English for every language.
- Proposed: turn it into the **build log of the projects** (§ 3.2), with one page per capsule.

#### L2. The empty state gives a developer instruction, and that is what the public sees today — Medium
- Screen: empty `/cda-lab`
- Element: `pages/cda-lab/index.vue:126`
- Principle: the empty state says what will live here and what to do (M, empty states)
- Current: `AWAITING_SIGNAL // PUBLISH SOURCES UNDER content/cda_lab/`. Live, the page is empty and shows this message. On `dev`, 4 capsules exist: the release will hide it without fixing the text.
- Proposed: « Aucune expérience publiée pour l'instant. » and `>> VOIR_LES_PROJETS`.

### 1.8 Diagnostics `/system/diag`

#### D1. Browser measurements and invented values presented alike as a diagnostic — Low
- Screen: `/system/diag`
- Element: `pages/system/diag.vue`, `useSystemData.ts:232-300`
- Principle: true status (NN1). **Partly a note of taste: this is the "noise" layer the design source wants.**
- Current: the values mix real browser data with decoration. `LATENCY` is a rescaled composite of navigation timing, network RTT and resource timings, plus a scroll jitter. `MEM_LOAD` is the JS heap usage where `performance.memory` exists, otherwise an estimate from DOM size, scroll speed and device memory. `CORE TEMP` is computed from those two, with cooling when idle. Coordinates are fictional, driven by pointer, device orientation and scroll. Nothing on screen tells these apart.
- Proposed: keep out of the main menu. Label per value rather than marking the whole page `SIMULATION`: invented values (`CORE TEMP`, coordinates) as `SIM`, derived ones (`LATENCY`, `MEM_LOAD`) as estimates.

### 1.9 Sign-in `/login`

#### LG1. The e-mail form cannot be submitted — High, not reproduced in a browser
- Screen: `/login`, e-mail form
- Element: `UiButton.vue:88-95`, `pages/login.vue:184-190`
- Principle: every action has a visible result, silence reads as a breakdown (N, feedback; NN1)
- Current: `UiButton` writes `type="button"` **after** the passed-through attributes, overriding `type="submit"`. The form then has no submit button, and with two fields the Enter key does not submit either. Deduced from the code, not reproduced.
- Proposed: let `type` through (default `button`). Add a component test.

#### LG2. No "in progress" state, raw error message — Medium
- Screen: `/login`
- Element: `pages/login.vue:26-48`, `:111-131`
- Principle: show status (NN1); the error says what, why, how to fix (NN9; M, error messages)
- Current: the Twitch and Discord buttons do not change during redirection. The error message is the server's, as is.
- Proposed: `CONNEXION…` label and disabled button while waiting; translated message: « E-mail ou mot de passe incorrect. »

#### LG3. "Sign out" is the strongest button — Low
- Screen: signed-in `/login`, `/account`
- Element: `pages/login.vue:88-98`, `pages/account.vue:167-176`
- Principle: the exit action is not the primary one (RUI, hierarchy)
- Current: sign-out is solid, "open the hub" is outlined.
- Proposed: swap them.

"Ok" verdict: one column, label above field, correct types and `autocomplete`, e-mail path collapsed by default.

### 1.10 Account and clans (protected pages)

#### AC1. On error, the message and empty panels show together — Medium
- Screen: `/account`, error state
- Element: `pages/account.vue:119-140`
- Principle: state the problem and the way out (NN9)
- Current: the error block does not exclude the records, which show dashes. Advice: « Réessayez après reconnexion », with no button.
- Proposed: on error, show only the message and a `RÉESSAYER` button.

"Ok" verdict: loading, empty and error states present on `/clans` and `/clans/[id]`, back links to the hub.

### 1.11 CV gate (dedicated host and access page)

#### CV1. The `UNLOCK_CV` button does nothing on click — High, not reproduced in a browser
- Screen: `/rx-quiet/catnip-buffer/career/access`
- Element: `pages/rx-quiet/catnip-buffer/career/access.vue:107-113`, `UiButton.vue:88-95`
- Principle: visible feedback (N, feedback)
- Current: same cause as LG1. With a single field, Enter submits; the `?cv_token=` link goes through the middleware. The button click itself submits nothing. Deduced from the code.
- Proposed: same fix as LG1.

#### CV2. English labels in the `fr` locale, error with no next step — Medium
- Screen: CV gate
- Element: `fr.json:122-142`, `components/ui/UiMeAccessGate.vue:47-48`
- Principle: one voice (M, tone and voice); the error offers the next step (NN9)
- Current: `REQUEST_CV_ACCESS`, `OPEN_CONTACT_CHANNEL`, `UNLOCK_CV`, `VERIFYING…`. Error: « Jeton invalide ou expire. »
- Proposed: `DEMANDER_L_ACCÈS_AU_CV`, `DÉVERROUILLER_LE_CV`. Error: « Jeton invalide ou expiré. Demandez-en un nouveau » with the contact link.

---

## 2. Ranked proposals

Effort: **S** up to half a day · **M** one to two days · **L** three days or more. Ranked by impact on the requested goal (showcasing the projects), then by severity.

| # | Proposal | Findings | Effort |
| - | -------- | -------- | ------ |
| 1 | `PROJETS` section: collection, list, detail, home module (§ 3) | G1 | L |
| 2 | Hero: clear sentence, primary button to projects, new section order | H1, H2, H3 | S |
| 3 | Navigation: 5 task-based entries, same words everywhere, readable footer | G2, G3, G4 | M |
| 4 | `UiButton` lets `type` through; component test | LG1, CV1 | S |
| 5 | Archives: neutral status, fully clickable card, "see all" link | A1, H5, H6 | S |
| 6 | Legibility: 11 px floor, contrast, focus, dock targets, silent icons | G6, G7, G10 | M |
| 7 | `fr` copy pass (accents, apostrophes) and code / sentence rule across the 4 languages | G9, T1, CV2, G8 | M |
| 8 | Errors: `error.vue`, real 404, message and exit button | G11, AC1, L2 | S |
| 9 | Truthful indicators: site name in top bar, decoration separated from real data | G5, T2, D1 | S |
| 10 | Twitch and social links; dated Twitch data | C1, T2 | S |
| 11 | SEO: telling titles, archive metadata, server-rendered title, sitemap | G12 | M |
| 12 | Archives: dense table and filter; detail page enriched or removed | A2, A3, A4 | M |
| 13 | Decoration: cassette off the home page or inert, reduced-motion guard, one theme toggle | H4, K1, G14, G15 | S |
| 14 | Footer: real rights holder, legal notice link (owner's decision) | G13 | S |
| 15 | Fill `foam/product/vision.md` and open a PRD for the projects section (repository workflow) | — | S |

---

## 3. Showcasing the projects

### 3.1 Guiding idea

Three shelves, three visitor questions:

| Shelf | Question | Source |
| ----- | -------- | ------ |
| **PROJETS** (new) | "What is being worked on now?" | hand-written, 4 entries |
| **ARCHIVES** (existing) | "What has already been published?" | automatic GitHub sync |
| **PARCOURS** (existing) | "Who is this, live?" | Twitch timeline |

Projects do **not** go into `/archive`: that shelf is generated from public repositories, without text, and its name says "past".

### 3.2 Information architecture

```
/                      home: hero → PROJETS_ACTIFS → 3 archives → 2 milestones
/projects              list: 1 lead project + 3 modules + ecosystem map
/projects/<slug>       project detail
/archive               unchanged (statuses fixed)
/timeline              unchanged; "project launch" milestones can be added
/cda-lab               becomes the build log, capsules linked to a project
/contact
```

- **Menu:** `ACCUEIL · PROJETS · ARCHIVES · PARCOURS · CONTACT`. Mobile dock: the same five words.
- **`projects` content collection**, modelled on `archive`: `content/projects/<locale>/<slug>.md`, `locale` field.

| Field | Role |
| ----- | ---- |
| `slug`, `locale`, `order` | routing and sorting |
| `ref` | displayed reference code, e.g. `PRJ-01` |
| `title` | project name |
| `tagline` | one plain-language sentence, no code name |
| `status` | `active` · `beta` · `incubating` · `planned` |
| `visibility` | `public` · `private` · `teaser` (decides what the page may show) |
| `lead` | boolean: lead project on the home page |
| `role`, `stack[]`, `started` | spec sheet |
| `links` | `site`, `repo`, `docs`; all optional |
| `related[]` | slugs of linked projects, for the ecosystem map |

- **`visibility` is a content safeguard:** `teaser` shows only name, sentence and status, and generates no detail page. `private` generates a detail page without a repository link.
- **Cross-links:** an archive entry can carry `project: <slug>`; a CDA_LAB capsule too.

### 3.3 Page content, in the existing language

**`PROJETS_ACTIFS` home module** (asymmetry asked by DS § 6: large reading on the left, dense cluster on the right):

```
REF-02
PROJETS_ACTIFS ─────────────────────────────────────────── 04 MODULES
┌+──────────────────────────────+┐  ┌──────────────────────────────┐
│ PRJ-01                    ACT  │  │ PRJ-02  <NAME>           ACT │
│ <LEAD PROJECT NAME>            │  │ <sentence>                   │
│ <plain-language sentence>      │  ├──────────────────────────────┤
│ STACK: … · DEPUIS: …           │  │ PRJ-03  <NAME>          BETA │
│ [ OUVRIR_LA_FICHE ]  >> DÉPÔT  │  │ <sentence>                   │
└+──────────────────────────────+┘  ├──────────────────────────────┤
                                    │ PRJ-04                  STBY │
                                    │   ┼   SIGNAL_EN_ATTENTE      │
                                    └──────────────────────────────┘
                                              >> TOUS_LES_PROJETS
```

| Element | Existing component | Design source rule |
| ------- | ------------------ | ------------------ |
| Section header | `UiSectionHeader` with `code` | reference code as prefix (DS § 3) |
| Lead module | `surface_container_highest` container + `HudCornerMarks` | `+` marks reserved for the priority module (DS § 5) |
| Right cluster | `surface_container` rows, separated by tone, no rule line | "No Dividers" (DS § 5) |
| Status | `UiStatusChip`, text only: `ACT`, `BETA`, `INCB`, `STBY` | rectangular chips, abbreviations (DS § 5) |
| Reference | `HudRefCode` | reference strings in corners (DS § 5) |
| Primary action | solid `UiButton`, verb + object | one per module (DS § 5) |
| Secondary links | tertiary `UiButton` with `>>` prefix | to add: the prefix is missing in `UiButton.vue:66-67` |
| Reserved slot | `HudCrosshair` + `HudStatusLine status="standby"` | reticle at the centre of empty states (DS § 5) |
| Project capture | `HudWindow`, image treated like archive thumbnails | image container with reticle (DS § 5) |

**`/projects` page**
1. Header `REF-02 / PROJETS` and one sentence: « Quatre projets en cours. Chacun a sa fiche : le problème, ce que ça fait, où ça en est. »
2. The module above, full width.
3. **Ecosystem map:** `HudNodeGraph` or `HudConduit`. This is the only place where the design source allows amber lines: linking related data (DS § 2, Data Conduits). Links proposed in § 3.4, without the reserved slot.
4. `ME_CONTACTER` button.

**`/projects/<slug>` detail page**

```
PRJ-01                                                   ACT · PUBLIC
<NAME>
<plain-language sentence>

┌ FICHE ─────────────┐   01 / PROBLÈME
│ RÔLE      …        │   <3 to 5 lines>
│ STACK     …        │   02 / CE_QUE_ÇA_FAIT
│ DEPUIS    …        │   <short list, one capture if public>
│ ÉTAT      …        │   03 / COMMENT_C_EST_CONSTRUIT
│ LICENCE   …        │   <technical choices, link to decisions if public>
└────────────────────┘   04 / ÉTAT_ET_SUITE
[ OUVRIR_LE_SITE ] >> DÉPÔT >> DOC      <last milestone, next milestone>

PROJETS_LIÉS : PRJ-02 · PRJ-03                     << PRJ-03   PRJ-02 >>
```

- Spec sheet on the left: `HudSpecLabel` (already used on `/account`).
- Body: Markdown rendered by `ContentRenderer`, limited line length (RUI, designing text).
- Copy rule: **every code name is followed by a plain sentence** (K, self-evident; M, plain language).

### 3.4 The projects: visibility and content

**Visibility, checked on 2026-12-29**

| Project | Visibility | How it is known |
| ------- | ---------- | --------------- |
| **Fluffmind** | **public** | repository GitHub page loaded without an account; public project site |
| **nomorecallcenter** | **public** | repository GitHub page loaded without an account; public project site |
| **ai-dev-kit** | **public** | repository GitHub page loaded without an account |
| Fourth project (not yet announced) | — | reserved slot, nothing recorded |

None of the three public repositories appears in `/archive`: the sync dates from 2026-04-22. Running it again would add them to the archives, which does not replace a project page.

**Proposed entries.** Content below comes from public pages (GitHub README and each project's site) and, for ai-dev-kit, also from an installed copy of the kit (`README.md`, `PHILOSOPHY.md`). Quoted taglines are the projects' own, to be reused as is.

**PRJ-01 · FLUFFMIND** — proposed lead project (site, documentation, downloadable releases)
- Project tagline: "Write it down. Let your AI pick it up."
- Plain sentence: « Un carnet de notes en fichiers Markdown, que vous hébergez vous-même. Un éditeur par blocs pour vous, un accès encadré pour vos assistants IA. »
- Status: `ACT` · Licence: MIT · Stack: Rust (axum, SQLite), Nuxt / Vue 3, Reka UI, UnoCSS
- Three capabilities: Markdown files and links between notes as the only source; a single program, on a laptop or a server; agent access via MCP or command line, read-only or write, revocable
- Links: site `chatondearu.github.io/fluffmind`, documentation, repository, releases
- Visual: the project site has no capture, only text mock-ups. Plan a capture, or a `HudWindow` block replaying the mock-up.

**PRJ-02 · NOMORECALLCENTER**
- Project tagline: « Ils appellent. Rien ne sonne. »
- Plain sentence: « Bloqueur d'appels libre pour Android. La liste noire est partagée entre les membres d'une instance que vous hébergez. »
- Status: `BETA` (the README speaks of packaging the MVP; « Bientôt sur Google Play ») · Licence: AGPL-3.0 · Stack: Kotlin Compose (Android), Nuxt / Nitro, Postgres, Drizzle
- Three capabilities: silent rejection of blocked numbers, without Google services; common list seeded with ARCEP data, submissions validated by an administrator; no central service, the app only talks to the chosen server
- Links: site `nmcc.neomatix.ltd`, repository, APK
- Visual: the project site has 5 screenshots (home, history, rules, statistics).

**PRJ-03 · AI-DEV-KIT**
- Plain sentence: « Ma configuration partagée pour agents de code : compétences, règles et un orchestrateur de sessions, installables sur n'importe quelle machine. »
- Status: `ACT` · Licence: not visible on the page, to confirm · Stack: shell scripts, Nix, Rust (`cdamux`)
- Three capabilities: a single `SKILL.md` skill tree linked to Cursor, Claude Code and opencode; versioned project memory (decisions, requirements, plans); an orchestrator of agent sessions on tmux
- Links: repository
- Strong and already true angle: **this site is maintained with this kit** (this repository's `AGENTS.md` shows it). A « Ce site est construit avec » line links the showcase to the practice.

**PRJ-04 · reserved slot** — see § 3.5. No content proposed.

**Links between projects, for the ecosystem map** (same sources)

| From | To | Link |
| ---- | -- | ---- |
| ai-dev-kit | Fluffmind | the kit has a skill that keeps project memory in a Fluffmind vault |
| ai-dev-kit | nomorecallcenter | hints only: its README mentions a design capture loop, Nix and mise, like the kit. Owner to confirm. |
| ai-dev-kit | this site | same workflow (`AGENTS.md`, `foam/`) |

**Entry rule: short, and pointing to the project site.** Fluffmind and nomorecallcenter already have their own landing page, with their own tone. The CDA entry says in ten lines why the project exists and where it stands, then points to the site (AF, excise: no duplicate content to maintain).

### 3.5 The slot for the fourth project

**The owner decides when and what to announce.** This repository is public: a content file that names a project reveals it, even as a draft.

1. **Today:** entry with `status: planned`, `visibility: teaser`, **no name**. The 4th row of the module shows `PRJ-04`, `STBY`, the reticle and `SIGNAL_EN_ATTENTE`. No detail page, no link, no description.
2. **Once the name is approved:** the name and a sentence validated by the owner replace `SIGNAL_EN_ATTENTE`. Still no detail page.
3. **At the announcement:** switch `visibility` to `public`, write the body. The page and route appear with no code change.
4. **At launch:** `lead: true` to take the lead spot on the home page for a few weeks; a milestone in `/timeline`; a CDA_LAB capsule.

A visible and honest slot ("waiting") is better than a blank: it announces what comes next (L, Zeigarnik) without promising a date.

### 3.6 Proposed breakdown

| Slice | Content | Effort |
| ----- | ------- | ------ |
| 1 | `projects` collection, `/projects`, `/projects/[slug]`, **one** complete entry (Fluffmind) | M |
| 2 | Home module, new hero, 5-entry menu | M |
| 3 | nomorecallcenter and ai-dev-kit entries, anonymous reserved slot | S per entry |
| 4 | Ecosystem map, cross-links with archives and CDA_LAB | M |
| 5 | `en`, `zh`, `ja` translations | S per language |

This is multi-PR work: the repository workflow asks for a PRD first (`AGENTS.md`, "Mandatory workflow").

---

## 4. Limits and open follow-ups

### Not verified

- **No visual rendering.** No screenshot, local run or screen width (`curl` denied, dependencies not installed, no driven browser, no screenshots provided). Overflow, alignment, real legibility, and dock and top bar behaviour on small screens are **not** observed.
- **Live site read as text only**, through WebFetch: the page is converted to text then summarized by a small model. Reported heading levels are sometimes inferred. Used to confirm labels, links and counts, nothing more.
- **The live site is not `dev`.** Findings on `/login`, `/account`, `/clans`, the CV gate and text added on `dev` do not affect the public yet.
- **Deduced from code, not reproduced:** LG1 and CV1 (form submission), T4 (corner marks), G10 (font fallback), G6 (sizes and contrasts).
- **Contrasts** computed by hand from the color tokens, not measured on screen.
- **Project code and decisions not read.** For the three public projects: GitHub page and public site; for ai-dev-kit, also an installed copy of the kit.
- **Visibility:** "public" means the GitHub page loads without an account, on 2026-12-29.
- **Languages:** `zh` and `ja` not reviewed; `en` partly.
- **Light theme** not assessed. The design system's **Histoire sandbox** not run.
- **Protected pages** (account, clans, CV): code only, no session.
- **Performance** not measured (permanent canvas loop, third-party fonts).
- **`cda-design` audit mode not run** (web interface rules). This report covers design reasoning only.
- **Product intent:** `foam/product/vision.md` is empty, no ADR. The priorities rest on `AGENTS.md`, three PRDs and the audit brief.
- **No web search.** Only specific pages were loaded: `chatondearu.fr`, the three public GitHub repositories, the two project sites.

### Open follow-ups

- View the rendered pages at 375, 768 and 1440 px.
- Reproduce LG1 and CV1 in a browser.
- Run `cda-design` in audit mode.
- Owner decisions: the fourth project's announcement and the footer notice (G13).

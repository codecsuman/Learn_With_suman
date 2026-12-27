# Account settings and page backgrounds

This implementation integrates the three approved background, light-mode, and Profile/Settings specifications with the existing MERN application. It uses JavaScript, React, CSS gradients, Express and MongoDB; no dependencies or external services were added.

## Routes and navigation

- `/profile`: private profile for any registered account, including the owner in learner view.
- `/settings/:section?`: private learner settings. The default section is Appearance.
- `/admin/profile`: owner profile in the admin shell.
- `/admin/settings/:section?`: owner personal workspace settings.
- Settings sections: `account`, `appearance`, `backgrounds`, `learning` (learner workspace), `dashboard` (admin workspace), `security`, `accessibility`, `notifications`, `privacy`.
- The existing `RequireOwner` guard remains authoritative for admin routes. `RequireAccount` protects private learner routes. Public reading remains available without registration.
- Account controls live in the sidebar and mobile header. The quick background picker and centralized Settings use the same preference state.

## CSS architecture and background ownership

Existing palette, component colours, light token declarations, page accent identities, module colours, code highlighting and semantic colours remain unchanged. Four new page identities reuse existing surface families. The light snapshot still checks every original declaration; new page keys are permitted and separately validated.

Background rendering is independent from those surface roles:

1. `themes/background-palette.css`: all 21 supplied dark RGB colours and the light pastel palette.
2. `pages/background-presets.css`: theme-specific preset-to-token mappings and legacy colour aliases.
3. `layouts/background-effects.css`: one renderer, foundation, opacity limits, static effects, position/direction controls, neutral and Classic Light modes.
4. `pages/background-defaults.css`: supplied learner/admin page colour combinations. These apply only while Page Default is selected.
5. `components/settings.css`: account/settings layout and personal typography/density controls.

These styles are imported after the existing shell and before component/learning styles. No complete gradient engine is duplicated per page. `--page-bg-*` and numeric multipliers control the renderer. CSS owns RGB values; JavaScript owns validated identifiers and numeric preferences.

`usePageBackground` applies the renderer to the existing shell and standalone sign-in roots using `data-bg`, `data-bg-default`, `data-bg-legacy`, `data-bg-effect`, `data-bg-position`, and `data-bg-direction`. Main content stays transparent where appropriate. Card, editor, dialog and form surfaces remain opaque.

Static effects: Gradient, Aurora, Spotlight, Mesh, Grid, Minimal. Reading and operational pages use quieter defaults. Opacity maxima are deliberately restrained; 100% on a slider means the bounded design maximum, not an opaque bright colour. Mobile reduces glow intensity. Background attachment is scroll on the new renderer. Preset changes are immediate: no permanent crossfade layers, animated gradients, blur effects or animation dependencies are introduced.

Page Default restores that page's new identity. Classic Light uses the preserved original page tokens. Neutral Light/Dark disable decorative layers. Legacy Mint/Sky/Lavender/Rose/Peach/Lemon/Sage/Slate names map to the corresponding theme family and render without an unrelated aurora/grid. They remain valid migration inputs; this repository had no previous picker implementation to reuse.

Preview changes stay local to the preview until Apply to this page (or Cancel preview). Quick-picker changes apply immediately to the current page; Reset this page restores the page default. Apply to all pages and Reset workspace backgrounds require confirmation and affect only the selected theme and workspace. They never clear progress, notes, profile information or the other theme's backgrounds.

## Theme mode and interface settings

`lms-theme` continues to store the selected mode, now `light`, `dark`, or `system`. The existing pre-paint script resolves System through the OS because it treats only explicit Light/Dark choices as overrides. `ThemeContext` keeps selected mode separate from resolved theme and listens for OS changes. All toggles share that context.

Interface font size uses relative units and preserves browser zoom. Reading size/line spacing affect lesson prose independently. Density changes workspace spacing. Sidebar preference reuses the existing collapse persistence. Reduced-motion CSS always takes precedence over optional animation settings; essential focus indicators remain available. Decorative backgrounds can be disabled independently.

Revision settings change actual session shuffle defaults and the card limit. Admin list density changes list spacing; question page size drives client pagination while reorder controls keep their absolute positions.

## Persistence and conflict handling

`shared/preferences.js` validates the complete preference document for both client and server. `shared/backgrounds.js` contains identifiers and defaults; `config/pages.js` remains the route identity registry. Tests verify agreement between the registries.

Storage:

| Key | Purpose |
| --- | --- |
| `lms-theme` | Pre-paint selected theme mode |
| `lms-sidebar-collapsed` | Existing last sidebar state |
| `lws-split-width` | Existing syllabus width |
| `lws-preferences:v1:device` | Device/guest appearance preferences |
| `lws-preferences:v1:<kind>:<id>` in localStorage | Confirmed, account-scoped preference cache |
| Same account key in sessionStorage | This tab's unsynchronized draft, surviving reload |
| `lws-page-colors`, `lws-page-background-effects` | Read-only legacy migration sources; originals are preserved |
| `lws-auth-changed` | Non-sensitive cross-tab session-change signal |

Authenticated preferences are not silently seeded with another account's appearance. A new account without a server preference record preserves the existing device theme mode. Other preferences use safe defaults. A confirmed account document takes precedence over a clean cache. A dirty tab draft requires an explicit choice before remote data can replace it.

Writes debounce for 600 ms and serialize within a tab. Draft changes cancel timers, not writes already sent. The server uses compare-and-swap revisions; concurrent or stale writes return `409 PREFERENCE_CONFLICT`. Settings offers Load server version, Keep my current choices, and Retry. Unsynchronized drafts remain editable and survive reload in the same tab. Confirmed storage events update other clean tabs without initiating duplicate writes. Dirty tabs retain their own drafts.

Sign-out clears the current account cache and draft, with confirmation when unsynchronized changes exist. Profile forms warn before closing/reloading, link navigation and Cancel. Account switching clears the old account's displayed state and cache. Authentication changes are broadcast between tabs. `X-LWS-Account` binds protected client requests to the expected account: middleware verifies it against the cookie-derived identity, rejecting a stale tab before it can read or write through another account's cookie. This header never grants access; authentication and role checks remain mandatory. `/auth/me` intentionally omits the binding header so it can discover the current session.

## Database changes

`users` and `owners` receive backward-compatible defaults:

- `profile`: full name, bio, location, education, profession, website, GitHub and LinkedIn links.
- Existing `displayName` stays in its original field.
- `sessionVersion`: session invalidation counter; legacy missing values mean zero.
- `avatarPresent`, `avatarVersion`: photo metadata only.

New collections:

- `accountpreferences`: unique `(accountKind, accountId)`, validated `preferences`, `revision`, timestamps. Empty maps are preserved and API responses normalize old documents.
- `accountavatars`: unique `(accountKind, accountId)`, image MIME type, private binary bytes and timestamps. Bytes are excluded by default.

No bulk migration or production database write is needed to deploy the code. Existing credentials and study collections retain their contracts. New documents are created only when the account saves preferences or a photo. Full MongoDB backups include the new collections. The existing content backup API continues to exclude account credentials, profiles, preferences and avatars; personal export is a separate endpoint, not a full disaster-recovery backup.

## Account APIs

Every endpoint below requires `requireAccount`, derives ownership from the verified session, and sends private/no-store cache headers.

| Method | Path | Behaviour |
| --- | --- | --- |
| GET / PATCH | `/api/account/profile` | Read/update allowed profile fields |
| GET / PATCH | `/api/account/preferences` | Read/save preferences with a revision |
| PATCH | `/api/account/password` | Verify current password, replace password, revoke other sessions |
| POST | `/api/account/sessions/revoke` | Reauthenticate and revoke other sessions |
| GET / PUT / DELETE | `/api/account/avatar` | Read, replace or remove the current account photo |
| GET | `/api/account/stats` | Real private study counts and recently updated items |
| GET | `/api/account/export` | Personal profile, preferences, question/article state and note boards |

PATCH preferences body: `{ "revision": 0, "preferences": { ... } }`. A successful response includes the canonical document and incremented revision. Unknown keys, raw CSS, invalid identifiers, invalid numeric types and learner attempts to change admin workspace preferences are rejected. Numeric slider and revision-limit values are bounded. Profile fields have length and URL-protocol/host validation. Roles, username, account ownership and password hashes are never mass assigned.

Password changes reuse bcrypt cost 12, verify the current password, reject reuse and enforce the new password's 72-byte UTF-8 limit. All three authentication guards enforce session versions. A new cookie keeps the current session working; older cookies are rejected. Sensitive account actions share a 15-attempt/15-minute per-account limiter, held in process memory like the existing login limiter. Cookie, trusted-origin, CORS and HttpOnly protections are retained.

Photo uploads accept raster PNG/JPEG/WebP only, up to 2 MB and 4096 × 4096 pixels. The client decodes and re-encodes the selected image to a maximum 512-pixel PNG, stripping metadata. The server checks signatures, container bounds and dimensions; it rejects SVG, unsupported content and animated WebP. It does not run a general-purpose server image decoder. The separate MongoDB photo is atomically replaced before metadata is updated. Private photo responses use explicit MIME, nosniff and restrictive CSP. The UI revokes temporary blob URLs. Initials remain available when a photo is absent or fails to load.

Profile statistics use the current account's stored study records and note boards. Existing question titles and published file-article lineage supply activity links. Missing content is labeled archived. Streaks, time studied, enrollment and admin author attribution are not fabricated.

## Deliberate infrastructure limits

- Email addresses are not collected; email change/verification is not offered.
- No email, push or scheduled-reminder delivery exists. Notifications explains this without inactive controls.
- Timed goals and streak tracking are absent, so their settings are omitted.
- There is no device inventory; session revocation works without invented device/location information.
- Platform-wide appearance, audit administration and account deletion remain optional extensions, with no public routes or placeholder controls.
- Docker/cloud deployment, physical devices, Firefox/WebKit and screen readers require environment-specific verification.

## Deployment

The `shared/` directory must be included alongside `client/` and `server/`. Both Dockerfiles now build from repository-root context; both Compose files use those contexts. `.dockerignore` excludes credentials, dependency trees, backups and test artifacts. Example manual commands: `docker build -f server/Dockerfile .` and `docker build -f client/Dockerfile .`.

For Render/native hosting, retain the repository root and run `npm --prefix server ci --omit=dev` and `npm --prefix server start`. If a host isolates the server directory, include `shared/` as well. Vercel projects rooted at `client` must include files outside the root directory, or build from repository root with `npm --prefix client run build` and output `client/dist`. No deployment was performed by this task.

## Verification commands

PowerShell uses `npm.cmd` because the machine blocks the `npm.ps1` launcher.

```powershell
npm.cmd run lint
npm.cmd --prefix client test
npm.cmd --prefix server test
npm.cmd --prefix server run content:validate
npm.cmd --prefix client run build
npm.cmd --prefix client run test:browser
```

Browser tests use only `lms_browser_test`; server tests refuse non-`_test` databases. New suites cover profile/photo persistence, theme/system changes, background preview/apply/reset, account isolation, synchronization failure/conflicts, password changes, personal exports, required widths/themes, accessibility scans, compact menus, cross-tab drafts and account switches. A rendered-pixel test checks text/muted contrast over the composited presets at maximum intensity while semantic tokens remain unchanged.

## Verification record

Run on 2026-12-26 against the working tree:

- `npm.cmd run lint` — passed.
- `npm.cmd --prefix client test` — **56/56 tests passed**.
- `npm.cmd --prefix server test` — **255/255 tests, 54 suites passed** on `lms_test` (includes `accountSettings.test.js`).
- `npm.cmd --prefix server run content:validate` — **1384 entities, 0 errors**.
- `npm.cmd --prefix client run build` — passed, **1862 modules transformed** (CSS 123.38 kB / gzip 22.58 kB).
- `npm.cmd --prefix client run test:browser` — **83/83 passed** in one clean Chromium run (22.0 min) against isolated `lms_browser_test` (port 4175): the prior 73-test baseline plus `account-settings.spec.js` (9) and `background-contrast.spec.js` (1). The first pre-fix run passed 77/83 and caught the closed desktop account-menu layout regression fixed in `settings.css`; tracked in [`PROGRESS.md`](../PROGRESS.md).

Manual/environment QA still requires real-device checks, Firefox/WebKit, screen readers and an actual deployment target; see `PROGRESS.md` for the current list.


## Workspace component colors

Open **Settings → Appearance → Workspace colors** (or **Admin → Settings → Appearance**). The sidebar's Page background dialog also includes these controls in its Section colors tab.

Choose one of eight coordinated palettes, including Ocean & teal (recommended for learners) and Slate & indigo (recommended for admins). Each preset supplies light and dark values. Individual color inputs cover the sidebar/mobile navigation, page banner, dashboard summary cards, course/module cards, action buttons, progress panels and bars, search/filter panels, input fields, and empty states. Page backgrounds remain separately configurable.

`workspaceColors.{learner|admin}.{light|dark}` stores optional six-digit hex colors for `sidebar`, `header`, `stats`, `cards`, `accent`, `progress`, `progressFill`, `filters`, `inputs`, and `empty`. Shared validation rejects unknown keys and malformed values. Existing preferences migrate with empty color overrides. Saving uses the existing account revision/conflict handling and account-isolated caches. Applying a preset changes only the active workspace and resolved theme. Reset workspace colors removes overrides for that workspace and theme; Reset appearance clears all workspace component overrides while preserving page backgrounds and study data.

Panel and primary-button text selects black or white by relative luminance. The unit checks sample 4,096 RGB colors and enforce a 4.5:1 contrast ratio for those labels. Browser coverage checks rendered panel backgrounds, text, primary buttons, reload persistence, theme separation, workspace separation and reset behavior.


### Section color studio

The sidebar's **Page background** button now opens a neutral color studio with **Page background** and **Section colors** tabs. Section colors are available without leaving the current page. They apply to all pages in the selected learner/admin workspace and active light/dark theme.

The studio offers eight coordinated palettes: Ocean & teal, Slate & indigo, Sage & forest, Rose & plum, Cloud & cobalt, Lavender & iris, Sand & amber, and Graphite & mint. Individual controls and per-section resets also cover progress panel backgrounds (`progress`), progress bar fills (`progressFill`), search/revision filter panels (`filters`), search inputs and dropdowns (`inputs`), and empty states (`empty`). Existing saved colors keep their values; absent new fields retain the theme's defaults. The editor's own neutral surface stays independent of customized course cards and sidebar colors.


### Custom page backgrounds and additional presets

**Page background → Page background** now includes a native custom color picker, an optional second gradient color, a live preview, and a reset. Advanced background settings offer the same controls with preview/apply/cancel and the existing Apply to all pages action. Light and dark selections remain separate per page and account.

Six additional dark presets are Emerald Night, Plum Noir, Graphite Mint, Cobalt Dusk, Amber Noir and Midnight Rose. Six additional light presets are Mint Paper, Lilac Mist, Pearl Blue, Apricot Cream, Blush Linen and Sage Linen.

Background records accept `preset: 'custom'`, required six-digit `customColor`, and optional six-digit `customEndColor`. Selecting a named preset preserves custom picker values for later reuse; Reset background color removes them and restores the page default. Custom colors become theme-aware tints (10% color over a light foundation, 12% over a dark foundation), preserving the existing page text contrast without changing panel or semantic colors. The live preview shows the actual tint. Intensity, direction and other existing background settings continue to apply.

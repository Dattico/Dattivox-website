# Changelog

## [Unreleased]

### Fixed
- Footer "Privacy Policy" link (`/privacy`) returned a 404 on dattivox.com: there was no page behind it. Added a static privacy, GDPR and AI Act page at `public/privacy/index.html` (served like `/pricing`) and listed it in `public/sitemap.xml`.

### Added
- `/privacy` in English, French and Dutch. It uses the full text of "Dattivox: GDPR and AI Act Compliance" (Dec 2026), including 4.4 "Encryption by use case". The layout follows option B ("Six promises") of the proposal compliance page. Contact: privacy@dattico.com. The language follows the homepage choice (`dattivox-language` in localStorage), then `?lang=`, then the browser language; the EN/FR/NL switcher saves the choice. Without JavaScript the page shows English.
- `/privacy` wording: the platform now speaks of "our voice-to-voice models" (Amazon Nova and Azure OpenAI are still named as the underlying general-purpose models and sub-processors), and "Dutch" calls are now "Flemish" calls, in EN/FR/NL.
- `/privacy`: "Which AI models does Dattivox use?" box in the AI Act section (EN/FR/NL), listed in the contents, because customers keep asking. A link such as `/privacy#fr-models` opens the page in that language at the box.
- `/privacy`: answer to "Is it your own model, or an outside AI service?" in the models box (EN/FR/NL), plus a link to it right under the six promises. The Flemish model is now described as voice-to-voice too.

### Changed
- Hero: removed the "Call Dattivox" and "See how it works" buttons; the red phone itself is now the call button, rests closer under the subhead and pulses a soft halo while waiting (`src/components/hero/CinematicHero.{jsx,css}`).
- Hero: redrew the placeholder handset as a classic receiver (slim handle, perforated ear/mouthpiece, satin finish); the coil now leaves from the mouthpiece (`src/components/hero/telephone.js`).
- Preload the Clash Display headline font for a faster first paint (`index.html`).
- Demo phone number is now +32 466 90 80 69 (closing "Call" button and its `tel:` link, which previously showed a different number than it dialled) (`MunicipalityDemo.jsx`, `.env`).
- Lighter telephone animation: the handset is drawn once as an image instead of a live SVG with blur filters, the idle bobbing is gone so the animation loop sleeps when the phone is still, the cable is only redrawn when it moves (with fewer points), the shadow no longer uses a blur filter, and the film grain stops once the grey film is gone. Main-thread work at rest dropped ~4× (`telephone.js`, `CinematicHero.css`).

### Added
- New homepage hero (Concept A, `src/components/hero/CinematicHero.jsx`/`.css`, `telephone.js`). It opens on a grey "old film": she's overwhelmed and the red phone rings. Then "Every customer gets an answer." lands and the brand's purple curve sweeps in to show her calm with a coffee. Picking up the red phone (or "Call Dattivox") starts the **real** voice demo in the hero, and the hero turns fully purple during the call. Hanging up shows "That was one less call for your team." The story plays once, any click, key or scroll skips it, and reduced-motion visitors land straight on the final state.
- `src/hooks/useVoiceDemo.js`: the live demo (mic → 16 kHz PCM → `wss://…/demo?lang=`) taken from `Demo/OctoplanDemo.jsx`, with real call states, mic-denied and connection-error messages, mute, a call timer, audio levels for the waveform, and cleanup when leaving the page. The URL can be overridden with `VITE_DEMO_WS_URL`.
- Mobile burger menu (≤960px), which also holds "Book a demo" on small phones. Escape closes it.
- Hero copy keys `brand.hero.*` (pressure, pickup, call states, after-call, mute/end) and `brand.nav.menu` in en/fr/nl. The FR/NL lines need a native-speaker check.
- Self-hosted Clash Display Semibold/Bold (`public/fonts/`, from `TYPOS/`) so every visitor sees the headline font, not only machines that have it installed (`src/App.css`).
- Hero photos in `public/hero/` (from `public/video asset/brochure-film/assets/`).

### Changed
- The former hero right column (testimonial photo, quote, live-calls panel) now sits in its own band right after the hero. No content was removed.
- Mobile pass (`MunicipalityDemo.css`):
  - smaller header on phones;
  - journey step labels become a readable two-column list at ≤900px, where they used to overlap;
  - the flow diagram scales to fit;
  - the wide story photo no longer leaves a blank area;
  - the closing call-to-action stacks.
  - No horizontal scrolling at 360, 390, 834 or 1440px.

### Removed
- The voice demo popup and the decorative waveform from the homepage (`MunicipalityDemo.jsx`). `Demo/OctoplanDemo.jsx` itself is untouched.

### Changed
- Pricing page is now unlisted, reachable only by direct link: removed the "Pricing" header nav link (`MunicipalityDemo.jsx`, `brand.nav.pricing` in en/fr/nl), removed `/pricing` from `public/sitemap.xml`, and added `<meta name="robots" content="noindex, nofollow">` to `public/pricing/index.html`.
- Pricing page now shows the price of each extra-minute bundle (20 min €2,00 … 1 000 min €100,00, €0,10/min), copied exactly from the bundles section of `src/utils/pricing.html`; dropped the "bundle prices are included in your quote" line.

### Added
- Public pricing page at `/pricing` (`public/pricing/index.html`) using "from" pricing: Starter and Pro prices, "from €178,50" for Business, "Talk to us" for Scale/Enterprise, a ✓/— feature table per package, and extra minute bundles (sizes only; prices go in the quote). Scale/Enterprise prices, setup fees and bundle prices stay out of the public page and in proposals.
- "Pricing" link in the header nav (`MunicipalityDemo.jsx`, `brand.nav.pricing` in en/fr/nl) and a sitemap entry for the page.

### Changed
- Team section now loads the team from www.dattico.com (`/api/team`, via new `src/hooks/useTeam.js`) instead of hardcoding it, so the team is maintained only in the dattico-website repo (`src/data/team.json`). Cards show only the dattico avatar, name and role (no quotes or bios), in a compact centered layout — one row of five on desktop, two per row on phones (`MunicipalityDemo.jsx`/`.css`). If the feed can't be reached, only the section title and subtitle are shown. The feed URL can be overridden with `VITE_TEAM_URL`.

### Removed
- Hardcoded team members (`brand.team.people` in en/fr/nl locales) and the local photos `src/assets/photos/team-sergio.jpg` / `team-nathan.jpg`.

### Changed
- SEO metadata in `index.html` (title, description, keywords, Open Graph/Twitter, JSON-LD `SoftwareApplication` + `FAQPage`) rewritten to describe Dattivox as a 24/7 AI phone assistant for businesses across industries; it previously described only communes/public administrations, which is how search engines and AI tools summarised the site.
- `<html lang>` now follows the active language (`src/hooks/useTranslation.js`), and the browser-detected language is no longer saved to localStorage — only an explicit choice in the language switcher is remembered.
- `public/sitemap.xml`: removed hreflang entries that pointed all three languages to the same URL; updated `lastmod`.

### Removed
- Hidden `#seo-content` block (French/Dutch public-sector text clipped to 1px) from `index.html` — redundant now that the build prerenders real content, and hidden keyword text is a search-spam risk. Also removed same-URL hreflang links from `<head>`.

### Fixed
- The in-browser voice demo was silently broken: `launchDemo()`/`stopDemo()` and the `<OctoplanDemo>` mount were still in `MunicipalityDemo.jsx`, but no button called `launchDemo()` anymore, and the demo was mounted inside a `display: none` wrapper so even if triggered it would never be visible. Fixed by reusing the working modal pattern already proven in `DattivoxLanding.jsx` (`.demo-modal-overlay`/`.demo-modal`/`.demo-modal-close`, styles already in `DattivoxLanding.css`).
- Wired the hero section's "Call Dattivox" button (under "Every customer gets an answer.") to open this in-browser demo modal directly — per feedback, this one button on the main page is the single, obvious entry point to the demo, rather than a separate small link buried in the closing section. The closing section's "Don't take our word for it. Call Dattivox." block is untouched and still dials the real phone number.

### Removed
- The "Receptionist, Municipality of Uccle" attribution caption overlaid on the hero photo of the woman — kept the quote itself, dropped the name/title line per feedback.

### Changed
- Integrations strip: dropped the button/card chrome around "Odoo" and "Crossuite" — they're now plain clickable text links (to odoo.com and crossuite.com) with a subtle underline-on-hover, in line with keeping the site minimal and elegant instead of button-heavy.

### Fixed
- Team photos were swapped (Sergio's card showed Nathan's photo and vice versa) — swapped the file contents of `team-sergio.jpg`/`team-nathan.jpg` so each name matches its real photo again.

### Changed
- Footer logo: gave it a white background chip instead of sitting directly on the dark-purple footer, since the logo's own purple fill was nearly invisible against the near-identical purple footer background (`DattivoxLanding.css`).
- Integrations strip: replaced the Odoo/Crossuite logo images with plain company-name text cards, per feedback to drop the logos.
- Team section: removed Elie and Hugues, keeping only Sergio and Nathan; grid adjusted from 4 columns to 2.
- Team section (`MunicipalityDemo.jsx`/`.css`): added real photos for Sergio and Nathan (`src/assets/photos/team-sergio.jpg`, `team-nathan.jpg`) with a hover quote-overlay effect matching the reference design; Elie and Hugues keep their initial avatars since no photo was supplied for them.
- "Know what's happening" (visibility/analytics) section: cut the chart/number clutter — reduced `ROIStats` from 4 counters to 3, and `AnalyticsCharts` from 3 pie charts + a KPI progress card + a line chart down to a single topics pie chart plus the calls-over-time line chart. Removed the now-unused `Statistic`/`Progress` antd imports.
- Integrations strip: replaced the external CDN Odoo/Crossuite logo URLs with locally bundled assets (`src/assets/logos/odoo.webp`, `crossuite.png`), and redesigned the strip with proper white logo cards and a "+ more coming" pill instead of bare inline images, to give this section real brand presence.
- "Let people handle what needs people" section: swapped in a new user-supplied receptionist/hotel-desk handoff photo (`src/assets/photos/receptionist-handoff.webp`) in place of the previous placeholder, using the same photo-frame proportions/styling already in place.
- "From call to outcome" journey: replaced the row of numbered boxes with arrows with a single flowing SVG path graphic (animated draw-in line with stops for each stage) so the journey reads as one continuous story rather than disconnected boxes.

### Added
- Post-build prerendering step (`scripts/prerender.js`, run via `npm run build`) that renders the SPA in headless Chromium and bakes the fully-rendered `#root` markup into `dist/index.html`. This is a client-only React app with no SSR, so crawlers and AI agents that fetch raw HTML without executing JS previously only ever saw an empty `<div id="root">` plus a small hidden fallback blurb; now they get the real, current page content. Adds `puppeteer` and `serve-handler` as dev dependencies.

### Changed
- Rebuilt the homepage (`src/pages/MunicipalityDemo.jsx` and `src/pages/MunicipalityDemo.css`; `src/pages/DattivoxLanding.css` left untouched since its shared header/footer/contact/demo-modal base styles still apply) around the "Every customer gets an answer" brand direction, matched to a specific reference layout: sticky header with Product/Industries/Customers/Resources/About nav and an icon-only language switcher; hero with headline, checkmark row, and a live-calls panel overlapping a real photo with an overlaid testimonial quote; a 7-step "call to outcome" journey; a human-attention section with a real photo; an "always there" live-calls list; know-and-act, visibility/insights, and industries sections; a case-study banner; and a closing CTA banner. Restyled every section to the corporate palette (deep purple `#4C2E76`, lavender `#A286B9`, light blue `#9EB9D8` — the same colors already used in the Dattivox logo and `App.jsx`'s Ant Design theme), replacing an earlier muted-teal accent pass. Preserved all existing functionality: the OctoplanDemo voice modal, the Amplify `sendContactEmail` contact form, the EN/FR/NL language switcher, and the municipality flow/analytics visuals.
- Added a new `brand.*` translation namespace to `src/locales/en.json`, `src/locales/fr.json`, and `src/locales/nl.json` with fully translated copy for every new section; existing `municipality.*` keys were kept intact.
- Added two real photos (`src/assets/photos/receptionist-welcome.jpg`, `receptionist-testimonial.jpg`), cropped from user-supplied reference images to remove an incorrect AI-generated logo and baked-in marketing text, then re-encoded as optimized JPEGs (~40KB each, down from ~400KB PNGs) for mobile performance.
- The case-study banner's testimonial is attributed to a first-name-only pseudonym ("Maria") and the Municipality of Uccle — an identifiable full name from the reference material was removed for GDPR reasons before this ever reached committed code.

- Added a "Customer Stories" editorial section (two large, low-copy stories — Municipality of Uccle and Smiles by Maria — each following situation → problem → how Dattivox quietly handles it → human outcome → factual/placeholder proof), replacing the old small case-study banner. Corrected an earlier GDPR-driven anonymization that had incorrectly merged the placeholder name "Maria" into the Uccle attribution — the Uccle reception team is now credited without a personal name, and "Smiles by Maria" is its own distinct story with an explicit placeholder for verified results (no fabricated quotes or stats).
- Added an "Origin story" section (the real story of Dattivox starting from a missed call with a plumber) and a "Built by a small team in Brussels" section crediting the four real Dattico team members (Sergio, Nathan, Elie, Hugues) with their real roles and quotes, sourced from dattico.com/team. The "About" nav link now scrolls here instead of going nowhere.
- Rebalanced the header CTAs: "Try the voice demo" is now the prominent solid button (with a phone icon), and "Book a demo" is a lighter secondary link — reflecting that booking a demo is the follow-up action after experiencing the voice demo, not the primary ask.
- Tightened the "Know and act" section's copy to name the underlying pain point (customers on hold while staff search for answers) before the payoff line, per a sales/discovery brief on core customer problems.

- Replaced the Uccle customer story's photo with a real user-supplied image (`src/assets/photos/uccle-reception.jpg`); shown uncropped (`object-fit: contain` at its native aspect ratio) per feedback that cover-cropping cut off too much of the scene.
- Rebalanced header CTAs: "Try the voice demo" is now the prominent solid button (with a phone icon); "Book a demo" is a lighter secondary link, reflecting that booking is the natural follow-up to trying the demo, not the primary ask.
- Added a line to the "Know and act" section naming real integrations (Crossuite, Odoo, more on the way) — the discovery brief's "know your customer" value wasn't previously backed by any concrete system names.

### Changed (minimalism pass)
- Cut the site's copy substantially across every section — shorter headlines, fewer supporting lines, removed redundant subtitles/footnotes that repeated the same point twice (e.g. Always There, Visibility, Industries).
- Customer Stories: removed the "problem" paragraph and the multi-step flow-chip row from both stories, leaving eyebrow → headline → one outcome line → one proof line per story. Also removed the section's own subtitle since the closing tagline already said the same thing.
- Removed the redundant "Live in Uccle — product evidence" section (a second, heavier retelling of the Uccle story with a flow-chart mock, conversation card, and log card) since the leaner Customer Story already covers that proof point.
- Added a compact "Built to fit your business, not the other way around" differentiators row (3 short items: simple self-service configuration, integrations, competitive telephony/pricing) — consolidates the integrations mention that was previously its own sentence under "Know and act".
- Rewrote the hero's Live Calls panel to actually cycle through a rotating roster of callers (was: the same 4 fixed names just relabeling their status forever) — each caller now moves from Answered to Resolved/Transferred, then scrolls off as a new caller appears.
- Removed the header's "Try the voice demo" button as a duplicate of the hero's primary "Call Dattivox" action; "Book a demo" is the sole header CTA again. Note: this was the only trigger for the embedded OctoplanDemo voice-demo modal, so that modal is currently unreachable from the UI — flag if it should be wired up elsewhere.

- Added an integrations strip directly under the hero (above the fold) naming Odoo and Crossuite — rendered as text wordmarks in the site's own typeface, not real logo assets (none were available); swap in real logo files when provided.

### Fixed
- **The site's brand typeface (Montserrat) was never actually loading.** Every `font-family: 'Montserrat', ...` declaration across the codebase (headings, hero, buttons) was silently falling back to the browser's default system font, because no stylesheet ever loaded the Montserrat font file — only Google's Material Icons font was linked in `index.html`. Added the missing Google Fonts `<link>` for Montserrat (weights 400–800). Confirmed via the Font Loading API that Montserrat now actually loads and renders.
- Removed the caption text overlaid on the Uccle customer story's photo (kept as `alt` text for accessibility/SEO, no longer rendered over the image).
- Replaced the empty-looking gradient placeholder for the Smiles by Maria photo (still no real photo available) with a centered icon, so it reads as "photo coming soon" rather than a blank/broken box.

- Smiles by Maria's story is now text-only (no photo placeholder) until a real photo is supplied — the empty gradient box kept reading as broken/incomplete no matter how it was styled, so removing it entirely was the right call rather than continuing to patch its appearance.
- Strengthened the integrations strip: bolder copy ("Integrates directly with the systems you already run") and an accent-tinted background, so it reads as a real differentiator claim rather than a quiet footnote.

### Known issues
- `npm run lint` fails with a pre-existing, unrelated `ERR_REQUIRE_ESM` error loading `.eslintrc.js` (repo-wide ESM/CommonJS config mismatch, predates this change) — not addressed per scope.
- Main JS bundle is ~1.6MB (pre-existing, not introduced by this change) — a code-splitting pass would help load performance separately from this work.

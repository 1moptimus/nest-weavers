# Content model

_TBD – schema for Astro content collections (defined in `src/content.config.ts` when development starts)._

## Projects (planned)

title, slug, summary, location, year, category/style, cover image, gallery, before/after pairs, description.

## Implemented (see `src/content.config.ts`)

- **projects** (`src/content/projects/*.md`): title, summary, location, area (optional, map card), coordinates (lat/lng, required: sets the map pin), year, category, cover (image), gallery (images), beforeAfter (label + before/after images), order, draft, body. Drafts are hidden from the site and the map.
- **pages** (`src/content/pages/pages.json`, one entry per page id): `home`, `projects`, `nri-homeowners`, `why-us`, `about-us`, `gallery`, `contact-us`, each with heroTitle, heroText, optional `heroImage` + `heroImageAlt` (alt required when an image is set; path relative to `pages.json`; only the home page uses it so far, and only `home` exposes it in `/admin`) and optional `sections` (heading, intro, style `cards|steps|list` (centred) or `statements|columns|rows|band|timeline|faq|closing` (left-aligned, drawn by `EditorialSection.astro`), items with title and optional text), rendered by `src/components/PageSections.astro`. Routes match the existing nestweavers.com URLs.
- Editing UI: Decap CMS at `/admin`, configured in `public/admin/config.yml`. **Keep its fields in sync with the Zod schema**; a mismatch causes build failures.
- Image fields use `image()` (`astro:assets`); in Decap they are `relative: true`, so stored paths resolve from the entry file.
- Editor sign-in: GitHub OAuth via Cloudflare Pages Functions (`functions/api/auth.js`, `functions/api/callback.js`). Secrets `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` live in the Cloudflare dashboard only.

## Map

- `src/assets/hyderabad-map.svg` is generated once by `node scripts/build-hyderabad-map.mjs` from OpenStreetMap data (© OpenStreetMap contributors, ODbL). Re-run only to change the map area or styling.
- Projection shared by the script and `src/components/ProjectMap.astro`: `src/lib/mapProjection.js`. Changing `BOUNDS` requires regenerating the SVG.

## Site shell

- Navigation, social links and contact details are constants in `src/lib/site.js` (contact details are placeholders). Shared page shell: `src/layouts/BaseLayout.astro` (head/SEO, navbar, footer).
- Placeholder content is marked "Placeholder" in the page text; `PlaceholderImage.astro` stands in for photos until the client supplies them (About Us).
- Home page: `PhotoHero.astro` (full-width photo with the title on a surface-coloured panel overlapping its lower-left edge; the only page-load animation on the site), then the first three published projects with covers as alternating photo/text rows (`ProjectRows.astro`), an NRI band reusing the `nri-homeowners` heroTitle/heroText, and the map. Project pages also use `PhotoHero` (their cover; no load animation), with the facts beside the description and the gallery photos below (the cover is left out of the collage since it is the hero); a project without a cover falls back to `PageHeader`. All other pages (Projects, Why Us, About Us, Gallery, Contact Us, Thank you) open with `PageHeader.astro`: a compact left-aligned title and intro under a brand-brown rule. The same rule tops the photo-hero panel and closing sections, so it is the site's one recurring motif; the cube pattern is kept to the footer and `band` sections.
- `/projects/` lists every published project as `ProjectRows`. `/nri-homeowners/` (nav: "For NRIs") is the NRI landing page: `PhotoHero` (its own `heroImage`) with two calls to action, editable sections in the editorial layouts (concerns as statements, services as columns, visibility as a band, who we serve as columns, process as a timeline, why us as rows, FAQ as expandable questions), a strip of three projects, then any `closing` sections with the consultation button. Section layouts on the other pages: Why Us uses rows, timeline, columns and band; About Us uses columns, rows (intro only), statements, band and closing; Contact Us uses band and rows. The centred `cards`/`steps`/`list` layouts remain available in `/admin` but no page uses them now.
- The Gallery page is built from the projects collection: every photo of every published project, grouped by project. Photos open in the shared `Lightbox.astro` (also used on project pages).
- SEO: `src/pages/sitemap.xml.ts` and `src/pages/robots.txt.ts` are generated at build (pages + published projects). `BaseLayout` takes an optional `image` for `og:image` (1200x630 crop); project pages pass their cover, other pages default to the first published project's cover.
- The contact form posts to Web3Forms with the access key `PUBLIC_WEB3FORMS_KEY` (see `.env.example`); until it is set the submit button is disabled. A hidden `botcheck` field traps spam bots, and after sending, visitors land on `/thank-you/` (with JS once the message is accepted, without JS via the Web3Forms redirect; errors show inline under the button). The page shows the `thank-you` entry's text with buttons to Projects and Home (text in `pages.json`, kept out of search results and the sitemap). Optional dropdowns from the client's NRI brief (based in, property city, type, status, budget band) are editable as `enquiryFields` on the `contact-us` page entry (question + choices; the question is also the field name in the email). The NRI page buttons link to `/contact-us/#enquiry`.

## Content sources and open confirmations

Draft copy on Home, Why Us, About Us, Gallery and Contact Us is taken from the client's "DFW NRI Client Pitch" deck (6 pages) and the brand guidelines, lightly adapted for the general website. The About Us story and photos are still placeholders because the deck has no founder or mission text.

Copy on the NRI page is taken from an AI-assisted landing-page brief the client shared (2026-11-25), tightened to the site's tone. It introduces Visakhapatnam as a second primary city. The client confirmed its service claims (deep cleaning at handover, a dedicated point of contact, working with the client's architect or builder) on 2026-11-25.

Confirm with the client before launch:

- Wording adapted from the deck, especially the "For NRIs and overseas homeowners" section on Why Us.
- The two phone numbers (+91-8919487650, +91-9398676968), taken from the deck.
- The apartment budget (20-40 lakh) is deliberately NOT published: the deck labels it "for this campaign" and says it is not a quotation.
- Studio address, email and opening hours (not in the deck).
- Claims such as video consultations, 3D views and progress updates are the client's own statements; they should be confirmed as standard practice.

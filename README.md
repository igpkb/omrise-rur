# Rethinking the University — companion website

Static, server-free companion site for the book (Nandram & Bindlish, Springer 2026).

## Run locally
Double-click **launch.bat** — it syncs the cover/decks/PDFs from the book folder, zips the skill, and serves at http://localhost:8741 (falls back to opening index.html if Python is missing; maps/chat work best via the server or once deployed).

## Deploy
Double-click **deploy.bat** — Option A: Cloudflare Pages via `npx wrangler` (free); Option B: GitHub Pages via git push. First-time setup instructions are printed by the script.

## Structure
- `*.html` — thin page shells; all content renders from `data/book-data.js` via `render.js`
- `data/` — `book-data.js` (all copy), `concepts.js` (vocabulary), `scan-index.js` (map orgs — written/updated by the scheduled scan task), `consultants.js`, `skill-context.js` (Ask-AI system prompt)
- `assets/figures/` — SVG figure series (synced from the book's deliverables)
- `assets/downloads/` — skills.md + binaries synced by the bat scripts
- `site.js` — header/nav/footer chrome + helpers · `style.css` — cover-derived theme

## Updating scan data
The scheduled Claude task (runs on your laptop) rewrites `data/scan-index.js` with fresh organization signals. After it runs, redeploy with deploy.bat. Map entries are flagged "illustrative" until replaced by scanned data.

*Author-run companion site. Official book page: https://link.springer.com/book/10.1007/978-3-032-23385-1*

## Site conventions (apply to every author-book site)
Bilingual EN/NL: all copy in `data/book-data.js`+`data/concepts.js` (EN) AND `data/nl/*.nl.js` (NL) — edit both; UI strings in render.js I18N. Two-tier header: utility row (Downloads/Order/Contact + EN|NL switcher top right) above the serif primary nav. Home stat tiles carry `href` (clickable). Every scan evidence entry needs a public source URL — the report page renders a "Sources consulted" section from them. Header brand = full official title + official subtitle (smaller, accent color, from window.BOOK_EN — never translated). Scan page is map-first: map left with the selected organization's panel on its right (overall score, dimension bars, evidence, report link; strongest org preselected; quick-select chips), then the visual methodology (3-step pipeline, six dimension cards, research detail panel), self-scan last. Bump the `?v=` cache version in the HTML shells after any css/js/data change (same version on every page). Every page carries an inline SVG favicon (data-URI link tag, book initial on theme color). Bat files: goto-style, `py -3`/`python -V` detection. Before declaring any change done: `node --check` every edited .js, verify EN/NL key parity (book-data vs nl/book-data.nl, concepts vs nl/concepts.nl), and grep for TODO/console.log/localhost. Full conventions + verification checklist: `../../tools/book-to-website/AUTHOR-BOOK-PIPELINE.md`.

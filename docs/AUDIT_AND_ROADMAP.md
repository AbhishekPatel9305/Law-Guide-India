# Law Guide India — Existing Project Audit & Roadmap

Date: 27 December 2026

## 1. Existing Architecture Summary
- **Runtime:** Zero-build static HTML5, CSS3, and Vanilla JavaScript.
- **Hosting:** Vercel (`https://law-guide-india.vercel.app`) + GitHub Pages (`.github/workflows/deploy-pages.yml`).
- **Primary Dataset:** `indian-laws-data.js` (309 KB) — 75 Act/instrument records (30 Central, 37 State, 8 Union Territory), 1,482 curated section/article navigation entries covering 34 of 36 States/UTs.
- **External API Integration:** Optional read-only NeGD Nyaykosh adapter (`law-source-api.js`, `government-law-search.js`).
- **Backend / Database:** None (deliberate privacy-first, zero-cost static architecture after removing earlier OpenAI endpoint).

## 2. Audit Findings (Before Redesign)
| Area | Status | Issue Found |
| --- | --- | --- |
| `indian-laws-data.js` | Broken (Fixed) | Stray comma at index 67 created sparse hole crashing `search.html` & UT Acts in `act-reader.html`. |
| `acts.html` | Incomplete (Fixed) | Missing `Union Territory` filter option; `?state=` forced `jurisdiction="State"`. |
| Styling (`style.css`, `inner.css`, `platform.css`, `theme.css`) | Unprofessional debt | 4 overlapping stylesheets with specificity overrides, `10px–11px` micro-text in `inner.css`, inconsistent visual tone. |
| Navigation | Inconsistent | 3 different navbar versions across 12 pages. |
| Internal reading experience | Thin | `case-law.html`, `legal-help.html`, `state-laws.html`, and homepage guide cards relied heavily on external government redirects. |
| Missing core hubs | Missing | No dedicated Constitution hub, full Legal Guides library, landmark case-law database, About/Editorial/Privacy/Contact pages. |
| Search | Narrow | Searched only `indian-laws-data.js` (did not cover guides, Constitution, cases, glossary, templates). |
| Assets & SEO | Gaps | Unused `banner-image-1.jpg`, duplicate Google Fonts, missing `404.html`, `robots.txt`, `sitemap.xml`, canonical/OG tags. |

## 3. What Was Retained
- Full curated dataset (`indian-laws-data.js`, all 75 Acts & 1,482 entries).
- Offline English/Hindi/Hinglish matcher in `legal-pathway.html`.
- `law-source-api.js`, `government-law-search.js`, and `state-act-sources.js`.
- Honest source-integrity standards (`LEGAL-DATA-QUALITY-AUDIT.md`).
- Zero-build static deployment compatibility for Vercel and GitHub Pages.

## 4. What Was Implemented (v3.0 Editorial Platform)
- Unified editorial design system: `assets/css/lgi.css` (deep navy, warm ivory, charcoal, muted bronze; Source Serif 4 + Source Sans 3; print stylesheet; WCAG AA focus & contrast).
- Shared shell & runtime: `assets/js/lgi-shell.js` (utility bar, EN/HI UI toggle, grouped dropdown navigation, mobile menu, institutional footer, local reading list, read-aloud).
- Structured local knowledge modules (`assets/js/data/`): Constitution (`constitution-data.js`), Legal Guides (`guides-data.js`), Landmark Case Law (`case-law-data.js`), Legal Glossary (`glossary-data.js`), Verified Updates (`updates-data.js`), Templates & Checklists (`documents-data.js`).
- Unified cross-platform search engine: `assets/js/lgi-search.js` powering both homepage live search and `search.html`.
- 18 cohesive pages covering every section of the product specification.
- Production PostgreSQL schema & CMS blueprints: `docs/DATABASE_SCHEMA.sql`, `docs/CMS_ARCHITECTURE.md`.

## 5. Future Phased Roadmap (Post-Static Scale)
1. **Verified Bare-Act Ingestion:** Ingest verified official enacted text for Central Acts (Constitution, BNS, BNSS, BSA, Consumer 2019, RTI 2005) with section-level Gazette citations.
2. **State Coverage Completion:** Add verified official records for **Meghalaya** (Sixth Schedule ADCs) and **Delhi** (MCD / Panchayat framework), plus deepen Chhattisgarh and Himachal Pradesh indexes.
3. **Human-Reviewed Hindi Content:** Translate the 10 core Legal Guides and Constitution articles with qualified legal review before publishing.
4. **Optional Backend / CMS:** Deploy the schema in `docs/DATABASE_SCHEMA.sql` with authenticated editorial RBAC once multiple legal editors collaborate.

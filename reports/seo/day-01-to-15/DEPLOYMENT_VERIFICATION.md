# Deployment Verification Report — LISAN.PK (Days 1–15 Recovery + Day 16 Execution)

**Verification Date & Window:** 24 December 2026 (`17:15Z` – `17:28Z` UTC)  
**Production Host:** `https://www.lisan.pk`  
**Apex Host:** `https://lisan.pk` (single-hop `307` redirect to `https://www.lisan.pk` confirmed)  
**Repository / Branch:** `https://github.com/Usama-remote-worker/lisan.pk` (`main`)  
**Deployment Mechanism:** Authorized GitHub `main` → Vercel Production auto-deployment pipeline (Vercel CLI not installed locally; production deployment independently verified via live HTTPS fetches, `x-vercel-id`, `x-vercel-cache`, and rendered HTML diffing).

---

## 1. Commit Chain Deployed & Verified

| Commit | Summary | Scope |
|---|---|---|
| `adb770c` | Day 12 — certified translation guide, deadline tracker rewrite, eligibility rewrite, `/about#why-no-license` | Historical Day 12 |
| `e73a648` | Day 13 — KAUST fellowship, KSU/KAU rewrites, post-submission edit guide, program finder SEO copy | Historical Day 13 |
| `34f17bb` | Day 14 — FRC/CRC birth certificate rewrite & English↔Turkish translation hub refresh | Historical Day 14 |
| `59d5b25` | Day 15 — Saudi scholarship required documents checklist rewrite & Urdu→Turkish service launch | Historical Day 15 |
| `027a9e2` | Pillar heading normalization & editorial authorship | Prior HEAD |
| **`645334a`** | **`fix(seo): Days 1-15 recovery carryover & Day 16 heading/trust/token/analytics remediation`** (34 files changed, +331/-218 lines, added `scripts/seo-regression-check.mjs`) | **Primary Recovery + Day 16 Fix** |
| **`f5ca304`** | **`fix(seo): remove remaining 100,000+ claim on /services and tighten regression regex`** (2 files changed) | **Post-Crawl Catch Fix** |

---

## 2. Exact Commands Run & Verification Results

| Check | Exact Command | Exit Code | Result |
|---|---|---|---|
| **SEO & Trust Regression Check** | `node scripts/seo-regression-check.mjs` | `0` | **PASSED** (`238` files scanned across `src/`, `9` key Day 1–16 blog single-H1 checks passed, `0` tokens, `0` leaked directives, `0` corrupted years, `0` unverified trust claims in app/components). |
| **TypeScript Typecheck** | `npx tsc --noEmit` | `0` | **PASSED** — 0 TypeScript errors. |
| **Full Next.js Production Build** | `npm run build` (`next build`, Next.js `16.0.10` Turbopack) | `0` | **PASSED** — Compiled in `38.2s`, generated **`842/842`** static/SSG routes cleanly (including `/pricing`, `/guides/*`, `/services/translation/urdu-to-turkish`, `/blog/saudi-student-visa-pakistan`, `/scholarships/*`, `/sitemap.xml`, `/robots.txt`, `/api/quote`). |
| **Git Production Push** | `git push origin main` (`027a9e2..645334a` and `645334a..f5ca304`) | `0` | **PASSED** — Triggered Vercel automatic production build and edge promotion. |
| **Post-Deploy Live Production Crawl (62 URLs)** | `node verify_postdeploy.mjs ... reports/seo/day-01-to-15/LIVE_URL_AUDIT.csv` | `0` | **PASSED** — `sitemap.xml` `200 OK` (`269` URLs), `robots.txt` `200 OK`, all `55/55` active URLs returned `200 OK` with **`h1=1`**, self-referencing canonicals, valid indexability, and `0` remaining defect flags after `f5ca304`. All `7/7` uncreated Day 16–30 routes confirmed true `404` (`noindex`). |
| **Post-`f5ca304` `/services` Re-Verification** | `node -e "fetch('https://www.lisan.pk/services')..."` | `0` | **PASSED** — `status: 200`, `h1: 1`, `has100k: false`, `x-vercel-cache: PRERENDER`, `x-vercel-id: bom1::qpbcr-1798133283998-45f15dfc5236`, verified `2026-12-24T17:28:07.061Z`. |

---

## 3. Live Production Verification Highlights (`https://www.lisan.pk`)

### Apex → WWW Host Redirect Verification
- `https://lisan.pk/` → `307` → `https://www.lisan.pk/` (`200 OK`)
- `https://lisan.pk/pricing` → `307` → `https://www.lisan.pk/pricing` (`200 OK`)
- `https://lisan.pk/pricing/` → `307` → `https://www.lisan.pk/pricing/`
- `https://lisan.pk/blog/saudi-student-visa-pakistan` → `307` → `https://www.lisan.pk/blog/saudi-student-visa-pakistan` (`200 OK`)
- `https://lisan.pk/services/translation/urdu-to-turkish` → `307` → `https://www.lisan.pk/services/translation/urdu-to-turkish` (`200 OK`)
- *(Note: Vercel edge currently serves `307 Temporary Redirect`; upgrading to `308 Permanent Redirect` in Vercel Project Domain Settings is logged in `REDIRECT_NOINDEX_APPROVAL_QUEUE.md`.)*

### Before vs. After Live HTML Proof (Key Remediated Pages)
| Live Production URL | Pre-Fix (24 Dec Baseline) | Post-Fix (`645334a` / `f5ca304`) |
|---|---|---|
| `/` | `h1=1`, `FLAGS=[PAK_NO1, SINCE_1980]`, `100,000+` | **`200 OK`, `h1=1`, `FLAGS=[]`** |
| `/about` | `h1=1`, `FLAGS=[RATING_49, SINCE_1980]`, `10,000+`, `1984` | **`200 OK`, `h1=1`, `FLAGS=[]`**, `#why-no-license` intact |
| `/services` | `h1=1`, `FLAGS=[SINCE_1980, 100K]` | **`200 OK`, `h1=1`, `FLAGS=[]`** (`PRERENDER`, `bom1::qpbcr-1798133283998-45f15dfc5236`) |
| `/guides/apostille-pakistan` | `h1=1`, leaked `"6 November 2026 / Set the public"` directive | **`200 OK`, `h1=1`, `FLAGS=[]`** |
| `/guides/certified-translation-vs-apostille-pakistan` | `h1=1`, `FLAGS=[LINK_TOKEN, SINCE_1980]` (`__LINK_TOKEN_0/1/2__`) | **`200 OK`, `h1=1`, `FLAGS=[]`** (3 real links live) |
| `/blog/upcoming-deadlines-ksu-kau-2026-spring-2027` | **`h1=4`**, `FLAGS=[SINCE_1980]` | **`200 OK`, `h1=1`, `FLAGS=[]`** |
| `/blog/uscis-marriage-certificate-translation` | **`h1=2`**, `FLAGS=[SINCE_1980]` | **`200 OK`, `h1=1`, `FLAGS=[]`** |
| `/saudi-scholarships/program-finder` | **`h1=2`**, `FLAGS=[SINCE_1980]` | **`200 OK`, `h1=1`, `FLAGS=[]`** |
| `/services/translation/arabic-translation` (+ 15 `[slug]` pages) | **`h1=2`**, `FLAGS=[50K, RATING_49, SINCE_1980]` | **`200 OK`, `h1=1`, `FLAGS=[]`** |
| `/blog/required-documents-saudi-scholarship-2026` | `h1=1`, title/H1 `2026?27` corruption | **`200 OK`, `h1=1`, title `2026–27`, `FLAGS=[]`** |
| `/blog/saudi-student-visa-pakistan` (Day 16 Primary) | **`h1=75`**, `FLAGS=[SINCE_1980]` | **`200 OK`, `h1=1`, `FLAGS=[]`** |
| `/services/ukvi-certified-translation` | `h1=1`, `FLAGS=[SINCE_1980, 100PCT_CLAIM]` | **`200 OK`, `h1=1`, `FLAGS=[]`** |
| `/scholarships/islamic-university-of-madinah` | `h1=1`, `FLAGS=[SINCE_1980, 100PCT_CLAIM]` | **`200 OK`, `h1=1`, `FLAGS=[]`** |

---

## 4. Remaining Scoped Blockers (Honest Access / Content / Approval Boundaries)

1. **`BLOCKED_ACCESS` (Live Analytics / Search Console Admin Consoles):** Direct authenticated access to Google Search Console (live 16-month API) and GA4 DebugView/GTM container admin is not present in this environment. Code-level GA4/GTM integration (`GTM-WTR79JCL` + `G-TK7C4ZDDRT`), privacy compliance (zero PII sent to `dataLayer`/`gtag`), and form double-fire fix (`data-track-manual="true"`) were verified in code and live HTML; GSC analysis used the repository's 495-row `seo/gsc-export.csv.csv`.
2. **`BLOCKED_NEEDS_APPROVAL` (Redirects, Merges & Programmatic Pruning):** All legacy blog redirect candidates (including `/blog/fard-translation-service-in-lahore` and 6 Saudi Embassy overlap posts), service consolidations, and 268 zero-click `/locations/*` URLs remain untouched and queued in `REDIRECT_NOINDEX_APPROVAL_QUEUE.md`. Business founding year confirmation (`1980` vs `1984` vs `1986`) is queued in `OFFICIAL_SOURCE_VERIFICATION.md`.
3. **`AWAITING_CHATGPT_COPY` (Day 16 Parallel & Days 17–30):** Standalone `/services/translation/turkish-to-english` (Day 16 `A:T09`) and Days 17–30 new pages/refreshes (starting with Day 17 `/services/attestation/uae` using the verified UAE Islamabad/Karachi combined digital attestation workflow) await approved ChatGPT Markdown files in `seo/`.

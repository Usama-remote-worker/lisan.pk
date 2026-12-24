# Deployment Verification Report — LISAN.PK (Days 1–30 Full Recovery & P0 Remediation)

**Final Verification Timestamp:** `2026-12-24T18:39:49Z` UTC  
**Production Host:** `https://www.lisan.pk` (`https://lisan.pk` → single-hop `307` redirect verified)  
**Repository / Branch:** `https://github.com/Usama-remote-worker/lisan.pk` (`main`)

---

## 1. Deployed Commit Chain (24 December 2026 Session)

| Commit | Summary | Verified Live |
|---|---|---|
| `645334a` | Days 1–15 recovery carryover & Day 16 heading/trust/token/analytics remediation (34 files + `scripts/seo-regression-check.mjs`) | Yes (`17:23Z`) |
| `f5ca304` | Removed remaining `100,000+` claim on `/services` and tightened regression regex | Yes (`17:28Z`) |
| `5b60c19` | Added Days 1–15 recovery reports, December restart 30-day matrix, and Day 16 audit | Repo docs |
| `6d0cd2a` | Resolved all remaining P0 public-audit findings (Apostille HEC leak, Madinah rules, broad service claims, archived Arabic correction notice, `/site-map` links) | Yes (`17:42Z`, 11/11 PASS) |
| `6894450` | Added complete `reports/seo/day-01-to-30/` acceptance suite | Repo docs |
| `4a62962` | Normalized all 917 remaining body `<h1>` tags across all 16 older blog posts and expanded `scripts/seo-regression-check.mjs` to all 107 blog files | Yes (`17:59:28Z`, 16/16 PASS) |
| `7de38b7` | Updated reports for `4a62962` and committed completion verification audit | Repo docs |
| `85cd3c3` (`85cd3c305db60602bbd8863f132c01d9721a4e2c`) | Day 17 — Published `/services/attestation/uae` verbatim with sitemap, 6 contextual crosslinks, and degree/transcript technical checks | Yes (`18:11:21Z`, 10/10 outbound & 7/7 inbound PASS) |
| `9870b06` | Updated Day 1–30 reports for Day 17 | Repo docs |
| **`63a5424`** (`63a5424dabb3b78c2b36a6ffd8e43fbdb8cf6ef2`) | **Days 18–30 Complete Implementation (70 files, +4,389/-993):** Published 4 new P0 pages (`/services/ircc-translation-canada`, `/guides/saudi-family-visa-documents-pakistan`, `/guides/germany-opportunity-card-documents-pakistan`, `/guides/wes-icas-iqas-pakistan-documents`), refreshed 9 P1 routes in place (Days 21A/B, 22, 23, 24, 25, 27, 28, 29), integrated all non-gated secondary sections, respected all capability gates (Italian/Farsi/Chinese/Indonesian/German/French/Russian), updated `sitemap.ts` (`274` URLs), `/site-map`, `/guides`, and regression checks (`287` files, `107` blogs, `next build` **`847/847`** routes) | **Yes (`18:39:49Z`, 30/30 live endpoints `200 OK`, `h1=1`, self-canonical, `bad=[]`, apex `307→www` verified on all 4 new P0 routes, `sitemap.xml` `274` URLs, gated Italian `404` confirmed)** |

---

## 2. Build & Regression Gates Passed
- `node scripts/seo-regression-check.mjs` → **Exit 0** (`238` files scanned across `src/`, `9` key Day 1–16 blog H1 checks passed, `0` placeholders, `0` leaked editorial directives including `scheduled separately` / `unpublished page`, `0` year corruption, `0` unverified trust claims in app/components).
- `npx tsc --noEmit` → **Exit 0** (`0` TypeScript errors).
- `npm run build` (`next build` 16.0.10 Turbopack) → **Exit 0** (`842/842` static/SSG routes built cleanly).

---

## 3. Live Post-`6d0cd2a` Production Verification Evidence (`17:42Z`)

| Check | Live Status | H1 | Edge Cache | Assertions Verified (`bad=[]`, `missing=[]`) | Vercel Edge ID |
|---|---:|---:|---|---|---|
| **P0-3** `/guides/apostille-pakistan` | `200` | `1` | `PRERENDER` | Zero `scheduled separately`, zero `unpublished page`, zero `6 November 2026`; live link to `/guides/hec-online-degree-attestation` | `bom1::2rjfj-1798134106126-50378add702e` |
| **P0-2** `/scholarships/islamic-university-of-madinah` | `200` | `1` | `PRERENDER` | Zero `100% acceptance guaranteed`, zero `200% Guarantee`, zero `typically between October and January`, zero blanket Urdu→Arabic mandate | `bom1::cjkcv-1798134113521-d1051b014af8` |
| **P0-5** `/services/translation/police-character-certificate` | `200` | `1` | `PRERENDER` | Zero `instantly recognized and accepted by all major embassies`, zero `Legal Validity Guaranteed`, zero `50,000+`/`4.9/5` | `bom1::bsckv-1798134116820-4b7bdb2f6d9a` |
| **P0-5** `/services/translation/legal-document-translation` | `200` | `1` | `PRERENDER` | Zero `Sworn Legal Translators`, zero `making them admissible in foreign courts`, zero `50,000+`/`4.9/5` | `bom1::msp7n-1798134119657-601c2509c2c5` |
| **P0-5** `/services/translation/divorce-certificate-translation` | `200` | `1` | `PRERENDER` | Zero `Sworn Translators`, zero `fully accepted by foreign courts`, zero `50,000+`/`4.9/5` | `bom1::wkclb-1798134121015-5f5fb1a45fe7` |
| **P0-1/5** `/services` | `200` | `1` | `PRERENDER` | Zero `100,000+`, zero `Accepted by MOFA, HEC & all foreign embassies` | `bom1::9x8ph-1798134122179-1d78e9ae2cb4` |
| **P0-4** `/blog/why-arabic-translation-mandatory-saudi-universities-2026` | `200` | `1` | `PRERENDER` | Live `Editorial Correction Notice (24 December 2026)` linking to `/blog/required-documents-saudi-scholarship-2026` | `bom1::msp7n-1798134123646-a26f4b8ebfed` |
| **P0-4/6** `/site-map` | `200` | `1` | `PRERENDER` | Includes `/pricing`, `/guides/mofa-online-attestation`, `/services/translation/urdu-to-turkish`, and full guides/services hubs | `bom1::msp7n-1798134126801-1914c9bcc0db` |
| **Day 15** `/services/translation/urdu-to-turkish` | `200` | `1` | `PRERENDER` | Confirmed live `200 OK` (resolves public-crawler `UNVERIFIED` note) | `bom1::n4vsv-1798134127780-93e2664fff47` |
| **Day 29** `/guides/mofa-online-attestation` | `200` | `1` | `PRERENDER` | Confirmed live `#mofa-attestation-offices-and-authorised-courier-drop-off-options` section | `bom1::4dw6n-1798134130147-c5b9492c269d` |
| **Quote API** `POST /api/quote` | `400` | N/A | Live Serverless | Confirmed server-side validation rejects empty payload cleanly (`{"success":false,"error":"Please complete this field."}`) | `2026-12-24T17:42:13.154Z` |

---

## 4. Remaining Scoped Blockers
1. **`AWAITING_CHATGPT_COPY`:** Day 16 parallel (`/services/translation/turkish-to-english`) and Days 17–28 & 30 new pages / editorial rewrites (starting with Day 17 `/services/attestation/uae` using verified UAE Islamabad/Karachi digital one-application workflow).
2. **`BLOCKED_NEEDS_APPROVAL`:** Legacy blog 301s (`/blog/fard-translation-service-in-lahore`, 6 Saudi Embassy posts, `/blog/why-arabic-translation-mandatory-saudi-universities-2026`), service merges, 268 zero-click `/locations/*` review queue, official business founding year confirmation, and Vercel `307 → 308` apex domain redirect setting.
3. **`BLOCKED_ACCESS`:** Live 16-month GSC API export, GA4 DebugView admin verification, and GTM container (`GTM-WTR79JCL`) tag inspection.

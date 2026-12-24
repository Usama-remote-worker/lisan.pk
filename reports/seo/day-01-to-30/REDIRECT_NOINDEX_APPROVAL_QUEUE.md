# Redirect, Consolidation & Noindex Approval Queue — LISAN.PK

**Audit Date:** 24 December 2026  
**Policy:** Per owner instructions and the December 2026 Restart Contract, **zero unapproved 301/308 redirects, deletions, merges, or noindex directives were executed automatically**. All candidate URLs below remain live and indexable in their current state pending explicit owner sign-off.

**GSC Data Basis:** Repo snapshot [`seo/gsc-export.csv.csv`](../../../seo/gsc-export.csv.csv) (495 URLs) and overlap audits (`seo/day04_blog_city_canonical_inventory.csv`, `seo/day05_saudi_article_overlap_audit.csv`, `seo/day06_arabic_article_overlap_audit.csv`). Note: Direct live GSC API/OAuth access was not available in this session; figures below reflect the repository's exported GSC dataset and should be cross-checked against current 16-month live GSC before executing any permanent redirect.

---

## 1. High-Priority Blog Overlap & Consolidation Candidates (DO NOT AUTO-REDIRECT)

| Candidate URL | Current Live State (24 Dec 2026) | GSC Export Metrics | Proposed Canonical Target | Risk Assessment & Recommended Action | Owner Decision Needed |
|---|---|---|---|---|---|
| `/blog/fard-translation-service-in-lahore` | `200 OK`, index, in sitemap | **17 clicks / 217 imp / pos 5.72** | `/blog/urdu-to-english-fard-translation-in-lahore` (6 clicks / 81 imp) | **HIGH RISK if redirected blindly:** Competing URL currently earns *more* clicks than the Day 10 refreshed target. Contains legacy `"40+ Years"` and AI-stat filler. **Recommendation:** Keep live until refreshed or explicitly approved for 301 after checking current live 90d GSC. | [ ] Approve 301 / [ ] Refresh in place / [ ] Hold |
| `/blog/saudi-embassy-approved-translation-services-pakistan` | `200 OK`, index, in sitemap | **29 clicks / 531 imp / pos 5.18** | `/blog/saudi-embassy-attested-document-translation-process-pakistan` (18 clicks / 768 imp) | **HIGH RISK:** Earning significant clicks, but title/copy implies official Saudi Embassy approval. **Recommendation:** Request ChatGPT rewrite in place to preserve equity rather than 301, OR approve 301 only if live GSC shows decline. | [ ] ChatGPT Rewrite / [ ] Approve 301 |
| `/blog/saudi-embassy-approved-translation-pakistan` | `200 OK`, index, in sitemap | 4 clicks / 330 imp / pos 6.88 | `/blog/saudi-embassy-attested-document-translation-process-pakistan` | **MEDIUM RISK:** Implies embassy licensing; overlaps Day 5 canonical. | [ ] Approve 301 / [ ] ChatGPT Rewrite |
| `/blog/saudi-mofa-attested-arabic-translation-services-pakistan` | `200 OK`, index, in sitemap | 3 clicks / 116 imp / pos 9.77 | `/blog/saudi-embassy-attested-document-translation-process-pakistan` | **MEDIUM RISK:** Legacy Saudi MOFA stamp phrasing conflicts with 2026 apostille/ratification rules. | [ ] Approve 301 / [ ] ChatGPT Rewrite |
| `/blog/arabic-translation-services-saudi-scholarship-pakistan` | `200 OK`, index, in sitemap | 1 click / 55 imp / pos 7.60 | `/blog/required-documents-saudi-scholarship-2026` or `/services/translation/arabic-translation` | **LOW-MEDIUM RISK:** Contains legacy `"100% acceptance guarantee from Saudi Cultural Attaché"` claim (queued in `seo/day05_editorial_corrections_needed.md`). | [ ] Approve 301 / [ ] ChatGPT Rewrite |
| `/blog/translation-services-accepted-by-saudi-embassy-in-pakistan` | `200 OK`, index, in sitemap | 1 click / 31 imp / pos 5.00 | `/blog/saudi-embassy-attested-document-translation-process-pakistan` | **LOW-MEDIUM RISK:** Outdated embassy/apostille framing + `"100% embassy-compliant"` claim. | [ ] Approve 301 / [ ] ChatGPT Rewrite |
| `/blog/attested-translation-for-saudi-scholarship` | `200 OK`, index, in sitemap | 0 clicks / 114 imp / pos 5.58 | `/blog/required-documents-saudi-scholarship-2026` | **LOW RISK:** Claims physical MOFA/embassy stamps required before initial online portal upload. | [ ] Approve 301 / [ ] ChatGPT Rewrite |
| `/blog/why-arabic-translation-mandatory-saudi-universities-2026` | `200 OK`, index, in sitemap | 0 clicks / 21 imp / pos 7.43 | `/blog/required-documents-saudi-scholarship-2026` | **LOW RISK (Day 18 cleanup):** Slug and premise assert universal Arabic translation mandate, conflicting with Day 15/18 accuracy rules. | [ ] Approve 301 / [ ] ChatGPT Rewrite |
| `/blog/arabic-translation-services-pakistan` | `200 OK`, index, in sitemap | 0 clicks / 45 imp / pos 7.13 | `/services/translation/arabic-translation` | **LOW RISK:** Title contains `"100% Embassy Approved"` and competes with service hub. | [ ] Approve 301 / [ ] ChatGPT Rewrite |

---

## 2. Service URL Consolidation Proposals (Days 6, 9, 10, 16, 18, 24)

| Legacy / Overlapping URL | Current State | Proposed Action | Notes |
|---|---|---|---|
| `/translation-english-to-arabic` vs `/services/translation/arabic-translation` | Both `200 OK`, index, in sitemap | Keep both distinct (exact E→A transactional vs broad Arabic hub) OR approve consolidation | Day 6 approved copy lives at `/translation-english-to-arabic` with cross-links to `/services/translation/arabic-translation` and `/services/translation/urdu-to-arabic`. |
| `/certified-document-translation/nadra-nikahnama` vs `/services/translation/nikah-nama-marriage-certificate` | Both `200 OK`, index, in sitemap | Propose 301 consolidation to `/services/translation/nikah-nama-marriage-certificate` | Pending owner approval & live GSC click verification. |
| `/certified-document-translation/legal-documents` vs `/services/translation/legal-translation` vs `/services/translation/legal-document-translation` | All `200 OK`, index, in sitemap | Consolidate under `/services/translation/legal-document-translation` (Day 24 plan) | Do NOT merge or redirect before Day 24 approved ChatGPT copy & owner sign-off. |
| `/certified-document-translation/degree-transcript` (3 GSC clicks) vs `/services/translation/degree-translation` (1 GSC click) vs `/services/translation/academic-degree-transcript` (11 GSC clicks) | All `200 OK`, index, in sitemap | Propose consolidation to `/services/translation/academic-degree-transcript` (Day 17 `B:T17` / `A:T30`) | Keep urgent-intent blog `/blog/urgent-degree-translation-arabic-pakistan` (2 GSC clicks) & `/blog/transcript-translation-for-saudi-scholarship` live. Do NOT merge service routes until ChatGPT copy + owner sign-off. |
| `/translate-turkish-to-english` vs `/services/translation/turkish-translation` vs planned `/services/translation/turkish-to-english` | `/translate-turkish-to-english` is `200 OK` (`noindex, follow`, not in sitemap); `/services/translation/turkish-translation` is `200 OK` (`index`, 18 GSC clicks) and already covers both directions | Decide whether to (a) publish dedicated `/services/translation/turkish-to-english` once ChatGPT copy is provided, OR (b) keep consolidated on `/services/translation/turkish-translation` | Flagged as Day 16 `AWAITING_CHATGPT_COPY` / architectural choice. |

---

## 3. Programmatic City & Combination URL Review Queues (Strictly Preserved — Zero Auto-Noindex)

Per Section C of the Master Prompt and Operating Principle #4 of the December Restart plan, **no automated noindex, deletion, or sitemap stripping was performed** on programmatic clusters:

| Cluster | Repo / GSC Count | Current Indexability State | Recommended Review Protocol |
|---|---|---|---|
| **Zero-click `/locations/*` city/service URLs** | **268 zero-click URLs** (vs **92 click-earning URLs**) in `seo/gsc-export.csv.csv` — including Day 18 `B:T22` city×UKVI and Day 28 4 city×PCC noindex proposals | 29 city hubs + 66 allowlisted city×service pages are in `sitemap.xml` and indexable; non-allowlisted combinations remain excluded from sitemap | Pull fresh 16-month GSC export; keep all click-earning `/locations/lahore/*`, `/locations/karachi/*`, `/locations/islamabad/*` pages; submit explicit per-URL noindex/prune batch for owner approval before modifying `ALLOWLISTED_LOCATION_SUBPAGES`. |
| **Programmatic Language Pairs (`/translate-[source]-to-[target]`)** | 168 routes (SSG via `next.config.ts` rewrite) | Currently `noindex, follow`, excluded from `sitemap.xml` | Already safely noindexed at template level (`src/app/translate/[source]/[target]/page.tsx`); do not remove rewrites (`next.config.ts` invariant). |
| **Programmatic Document Templates (`/[document]-translation-services`)** | 13 routes (SSG via `next.config.ts` rewrite) | Currently `noindex, follow`, excluded from `sitemap.xml` | Already safely noindexed at template level (`src/app/services/document/[document]/page.tsx`); unsupported `"100% acceptance"` copy removed in this recovery pass. |
| **Embassy Directory Pages (`/embassies/[slug]`)** | 45 routes | Currently `noindex, nofollow`, excluded from `sitemap.xml` | Preserved per Phase 2 decision record until Phase 5 demand review. |
| **Previously Authorized Redirects (Already Active in `next.config.ts`)** | 9 expired May 2026 deadline/duplicate blog posts | Active `308/301` permanent redirects in `next.config.ts` and excluded from `sitemap.ts` | Preserved untouched; verified not reintroduced into sitemap. |

---

## 4. Domain-Level Host Redirect Observation (Infrastructure Setting)

- Live probe on 24 December 2026 confirmed apex `https://lisan.pk/*` redirects to `https://www.lisan.pk/*` with **HTTP `307 Temporary Redirect`** (single-hop, clean path preservation, e.g., `https://lisan.pk/pricing` → `307` → `https://www.lisan.pk/pricing` → `200 OK`).
- **Recommendation for Owner (Vercel Dashboard):** Upgrade the apex-to-`www` domain redirect in Vercel Project Settings → Domains from `307 Temporary` to **`308 Permanent Redirect`** (or `301`) to pass full permanent canonical consolidation signals to search engines. (Cannot be changed via repo code because host redirect occurs at the Vercel edge layer before Next.js routing.)

# Issue Fix Register — LISAN.PK (All P0 Public-Audit & Days 1–30 Technical Defects)

**Audit & Remediation Date:** 24 December 2026  
**Deployed Fix Commits:** `645334a` → `f5ca304` → **`6d0cd2a`**  
**Audit Sources Reconciled:**
1. Master Prompt Section B (10 External-Audit Defects)
2. `seo/LISAN_PK_December_2026_Resume_Days_16_to_30.md`
3. `seo/LISAN_PK_30_Day_SEO_Live_Audit_Dec_24_2026 (1).md` (6 Confirmed Public P0 Issues)

---

## Part 1 — All 6 Confirmed Public P0 Issues (`LISAN_PK_30_Day_SEO_Live_Audit_Dec_24_2026 (1).md`)

| P0 # | Confirmed Public Issue | Exact File(s) & Root Cause | Fix Implemented & Commit | Final Status |
|---|---|---|---|---|
| **P0-1** | **Homepage & global trust claims:** `"Pakistan's #1"`, `"100,000+ satisfied clients"`, `"since 1980"`, embassy-approval implications | `src/components/home/Hero.tsx`, `WhyChooseUs.tsx`, `TestimonialSection.tsx`, `Testimonials.tsx`, `TrustSection.tsx`, `src/app/layout.tsx`, `src/app/about/page.tsx`, `src/app/services/page.tsx`, `src/app/services/layout.tsx`, `src/components/seo/JsonLd.tsx` | Purged all unverified `#1`, client-count, rating (`4.9/5`), guarantee (`100%`), and contradicted founding-year (`1980`/`1984`/`40+`) claims across core templates & metadata (`645334a`, `f5ca304`, `6d0cd2a`). Kept verified founder fact (`Muhammad Iftikhar Zahid — MA in Arabic and Islamiyat`). | **FIXED_AND_VERIFIED** |
| **P0-2** | **Madinah page (`/scholarships/islamic-university-of-madinah`):** `"100% acceptance guaranteed"`, `"all documents must be accompanied by certified Arabic translations"`, undated seasonal `"October and January"` prediction | `src/app/scholarships/[slug]/page.tsx` (lines 134 & 199) and `src/data/scholarship-universities.ts` (`islamic-university-of-madinah` lines 163–204) | Removed `"100% acceptance guaranteed"` (`645334a`), replaced universal Arabic-translation mandate with conditional program-specific guidance, removed `"October and January"` seasonal prediction, and clarified faculty instruction language (`6d0cd2a`). Full Day 22 ChatGPT refresh still queued in `DAY_01_TO_30_ACCEPTANCE_MATRIX.md`. | **FIXED_AND_VERIFIED** (P0 cleaned; Day 22 full copy `AWAITING_CHATGPT_COPY`) |
| **P0-3** | **Apostille editorial leaks on `/guides/apostille-pakistan`:** (a) `"for scheduled publication on 6 November 2026. Set the public publication date..."` AND (b) `"A dedicated LISAN.PK HEC guide is scheduled separately; do not rely on an unpublished page."` | `src/app/guides/apostille-pakistan/page.tsx` (line 677 & line 357) | Removed scheduling note at line 677 (`645334a`) and replaced line 357 HEC unpublished-page note with a direct live link to `/guides/hec-online-degree-attestation` (`6d0cd2a`). Added regression pattern `scheduled separately\|do not rely on an unpublished page` to `scripts/seo-regression-check.mjs`. | **FIXED_AND_VERIFIED** |
| **P0-4** | **Conflicting old scholarship content on `/site-map`:** `"Why Arabic Translation is Mandatory for Saudi Universities (2026 Update)"` contradicted Day 15's conditional rule | `src/content/blog/why-arabic-translation-mandatory-saudi-universities-2026.md` & `src/app/site-map/page.tsx` | Added a prominent, dated **Editorial Correction Notice (24 December 2026)** at the top of `why-arabic-translation-mandatory-saudi-universities-2026.md` linking directly to `/blog/required-documents-saudi-scholarship-2026` (`6d0cd2a`), without executing an unauthorized 301 redirect or rewriting the body. Queued in `REDIRECT_NOINDEX_APPROVAL_QUEUE.md` for owner decision. Also expanded `/site-map` to list all new Day 1–15 canonical guides & services (`6d0cd2a`). | **FIXED_AND_VERIFIED** (Correction live; 301/rewrite `BLOCKED_NEEDS_APPROVAL`) |
| **P0-5** | **Broad/universal embassy recognition, court admissibility & `"sworn translator"` claims on service pages** (`/services`, `/services/translation/police-character-certificate`, `/legal-document-translation`, `/divorce-certificate-translation`, etc.) | `src/app/services/page.tsx`, `src/app/services/translation/[slug]/page.tsx`, `src/app/services/ukvi-certified-translation/page.tsx`, `src/app/services/uscis-certified-translation/**`, `src/app/services/document/[document]/page.tsx`, `src/app/certified-document-translation/page.tsx`, `src/app/english-to-spanish-translation-services/page.tsx` | Removed `"Accepted by MOFA, HEC & all foreign embassies"`, `"Sworn Translators"`, `"instantly recognized and accepted by all major embassies"`, `"fully admissible in Pakistani/foreign courts"`, `"Legal Validity Guaranteed"`, and `"100% Acceptance Guarantee"`, replacing them with authority-specific caveats (`645334a`, `6d0cd2a`). Also fixed duplicate `h1=2 → 1` across all 16 `[slug]` service pages. | **FIXED_AND_VERIFIED** |
| **P0-6** | **Fard cannibalization risk on `/site-map`:** both `/blog/urdu-to-english-fard-translation-in-lahore` (6 GSC clicks) and `/blog/fard-translation-service-in-lahore` (17 GSC clicks) live | `src/content/blog/fard-translation-service-in-lahore.md` | **Intentionally NOT auto-redirected** because the legacy URL holds higher baseline clicks (17 vs 6). Documented with GSC metrics & options in `REDIRECT_NOINDEX_APPROVAL_QUEUE.md`. | **BLOCKED_NEEDS_APPROVAL** |

---

## Part 2 — Remaining Days 1–16 Technical Defects Resolved & Verified

- **Raw `__LINK_TOKEN_0/1/2__` on `/guides/certified-translation-vs-apostille-pakistan`:** Replaced with exact approved links from Day 5 Markdown (`645334a`).
- **Day 15 Title/H1 Encoding (`2026?27` → `2026–27`):** Fixed in `src/content/blog/required-documents-saudi-scholarship-2026.md` (`645334a`).
- **Single-H1 Enforcement Sitewide:**
  - `/blog/saudi-student-visa-pakistan` (Day 16): `75 H1s → 1 H1` (`645334a`)
  - `/blog/upcoming-deadlines-ksu-kau-2026-spring-2027` (Day 1): `4 H1s → 1 H1` (`645334a`)
  - `/blog/uscis-marriage-certificate-translation` (Day 9): `2 H1s → 1 H1` (`645334a`)
  - `/saudi-scholarships/program-finder` (Day 13): `2 H1s → 1 H1` (`645334a`)
  - All 16 `/services/translation/[slug]` routes: `2 H1s → 1 H1` (`645334a`)
- **GA4/GTM Form Lead Double-Fire Fix:** Guarded `AnalyticsTracker.tsx` with `data-track-manual="true"` on `ContactForm.tsx` (`645334a`).
- **Automated Regression Script:** `scripts/seo-regression-check.mjs` runs across all 239 `src/` files and all 107 blog files (`645334a`, `f5ca304`, `6d0cd2a`, `4a62962`).
- **Day 17 Bonus Technical Fixes (`85cd3c3`):**
  - Removed literal `\n` characters rendering inside JSX on `src/app/services/translation/page.tsx` (line 104).
  - Removed legacy `"HEC Approved Workflow"` title and `"Accepted Worldwide: Our stamps are accepted by WES, HEC, MOFA..."` overclaim on `src/app/certified-document-translation/degree-transcript/page.tsx`.
- **Day 17 Secondary Open Blockers (`B:T17` / `A:T30` — Recorded Honestly, Not Auto-Merged):**
  - Overlapping degree/transcript service URLs remain live pending owner consolidation approval & ChatGPT copy: `/services/translation/academic-degree-transcript` (11 GSC clicks), `/services/translation/degree-translation` (1 GSC click), and `/certified-document-translation/degree-transcript` (3 GSC clicks).
  - Urgent-intent earning blog `/blog/urgent-degree-translation-arabic-pakistan` (2 GSC clicks) and `/blog/transcript-translation-for-saudi-scholarship` (1 GSC click) are preserved intact with `200 OK` and `1 H1`.
- **Days 18–30 Additional Defects Fixed & Explicit Approval Tickets (`63a5424`):**
  - Removed internal cluster tags (`(A:S03)`, `(B:T20)`, `(A:T47)`, `(B:T05)`, `(A:T46)`, `(B:T02)`) from public cards on `src/app/guides/page.tsx`.
  - Removed legacy `"100% Acceptance Rate for Embassy Submissions in Islamabad"` badge on `src/app/translation-services-islamabad/page.tsx`.
  - **`CASE_STUDY_APPROVAL_REQUIRED` (Day 21 — `A:T43`):** Travel-agency/scholarship case-study block intentionally **not published**; requires real client consent, anonymized original + translation samples, non-identifying workflow, real timelines, and verified outcome before publishing.
  - **`AWAITING_CAPABILITY_APPROVAL` (Conditional Language Pairs — Part C):** Standalone commercial pages intentionally **not published** pending owner confirmation of qualified human translators: Italian (`/services/translation/italian-translation`, Day 19), Persian/Farsi (Day 19), English→Chinese (Day 24), Indonesian B2B upgrade (Day 25), German & French pairs (Day 27), Turkish→Urdu standalone (Day 29), and Russian pairs (Day 30).

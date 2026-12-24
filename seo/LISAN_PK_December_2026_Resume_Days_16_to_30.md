# LISAN.PK — DECEMBER 2026 RESTART: DAYS 16–30

**Prepared:** 24 December 2026  
**Original master plan:** 30-Day Unified SEO Implementation Plan (3 November–2 December 2026).  
**Scope:** Resume by *task number*, not stale November publication dates. Do not restart Days 1–15 or blindly republish duplicate content.

## Operating principles

1. **ChatGPT authors ALL publication-ready copy.** Antigravity implements that approved copy and verifies technical behaviour. Do not use Antigravity to independently write, paraphrase, shorten, or regenerate blog/service-page content. If required copy is missing, label it `AWAITING_CHATGPT_COPY` and move to non-editorial verification work.
2. Do not assume a planned NEW page is absent. Inspect repository, production page, sitemap, canonicals, redirects and GSC. **Prefer updating an existing eligible canonical** to creating a competing page. Maintain stable high-performing URLs.
3. **No invented government fees, deadlines, policies, approval guarantees, client cases, reviews, legal translator credentials, or pricing.** Use current official primary sources and record `last_fact_checked` separately from the real publication date.
4. Owner approval required for 301/308 redirects, large merges, noindex/robots changes, deletion, removing city pages, significant pricing changes, or claims about actual licensed services. Place them in the approval queue; do not silently execute.
5. Each day has **primary asset plus parallel original-audit tasks**, including internal links, schema, metadata, crosslinks, source verification, conversion instrumentation and release testing. Publishing just one article is insufficient.
6. Do not declare completion until live production is confirmed with source evidence: status/redirect, final canonical, title/description, one H1, structured data if appropriate, mobile check, sitemap indexability, internal links, and quote CTA.

## Recovery carryover from Days 1–15 — close in parallel

- Preserve previously approved content and fixes. Reconcile last reported commits through `027a9e2` with actual `origin/main` and deployed production; confirm whether the uncommitted Day 5 `__LINK_TOKEN_0__` / `_1__` / `_2__` patch was committed and deployed.
- Search for and remove public `__LINK_TOKEN_*`, `{{VERIFY}}`, internal draft instructions and unsupported guarantees. Distinguish text *denying* a guarantee from a positive promise.
- Audit sitewide founding-year inconsistency, unverified `100%`/`200%`/`100k+`/`4.9` marketing assertions; replace only with verified owner-approved copy.
- Confirm Day 15 scholarship-document checklist actually uses conditional/recipient-specific Arabic translation and HEC/IBCC/apostille rules; confirm Urdu→Turkish service, redirects, canonical and links.
- Finish the six recovery reports at `reports/seo/day-01-to-15/` if absent. Do not claim recovery completed without evidence.

## Remaining master-plan execution map

| Day | Primary deliverable and route | Parallel / secondary work | December release rule |
|---|---|---|---|
| **16** | Saudi student visa after acceptance; originally planned `/guides/saudi-student-visa-pakistan` | Turkish→English document translation service `A:T09` | **Already live at `/blog/saudi-student-visa-pakistan` (verified externally 24 Dec).** Preserve that existing URL unless approved otherwise; audit depth, sources, heading hierarchy, CTA; do not duplicate under `/guides/`. Check the Turkish→English route and request approved copy if absent. |
| **17** | UAE attestation from Pakistan; `/services/attestation/uae` | Degree/transcript Arabic translation; preserve urgent-intent earning blog `B:T17`, `A:T30` | **Source update needed:** UAE Islamabad/Karachi currently describe a combined *digital* UAE embassy+UAE MoFA application, following Pakistani MOFA authentication for Pakistan-issued documents in ordinary cases. Do not present a universal old-style separate `HEC → Pakistan MOFA → UAE Embassy → MOFAIC` manual chain. |
| **18** | IRCC translation rules and affidavit; `/services/ircc-translation-canada` | Correct universal Arabic-mandate claims; UKVI service and URL-consolidation proposals | Require primary IRCC rules and distinguish certified translator status vs affidavit for non-certified translators. No unsupported “IRCC certified.” |
| **19** | Italian translation for family reunification; `/services/translation/italian-translation` | Nikah Nama English/Arabic, birth-certificate services, conditional Farsi and Italian pairs | Check Italian mission and applicable family reunion checklist; only publish language pairs with confirmed capability. |
| **20** | Saudi family visit visa documents; `/guides/saudi-family-visa-documents-pakistan` | FRC, CNIC/NICOP, salary/bank certificate services | Verify actual Saudi family visa category, document and authentication chain from official sources. |
| **21** | Free Study in Saudi portal vs optional private assistance; refresh existing cost and eligibility pages | IATA/DTS Umrah and fee transparency | Make free/paid distinction explicit; no invented promises. |
| **22** | Islamic University of Madinah admission requirements; refresh existing scholarship page | SECP/Chamber corporate translation | Dates/recommendation language from iu.edu.sa, not aggregator posts. |
| **23** | Khula/Talaq/divorce translation; refresh existing service | Accepted-student next steps, medical report translation, Saudi visa corroboration | Differentiate decree, effectiveness certificate and registration record according to receiving body. Avoid duplicating Day 16 visa content. |
| **24** | Legal/FIR/court/POA translation; consolidate to `/services/translation/legal-document-translation` | Spanish/Chinese service pair changes and POA enhancement | Validate current MOFA SOP, especially personal attendance, and do not execute merges without approval. |
| **25** | IATA/DTS Umrah agency translation service cleanup | Pricing crosslinks, English→Indonesian conditional page | Remove template bleed/`{{VERIFY}}`; no unsupported affiliation claim. |
| **26** | Germany Opportunity Card document guide `/guides/germany-opportunity-card-documents-pakistan` | Lahore and Islamabad local service quality | Verify current German mission legalisation/verification policy and document-specific translations; one probe page only. |
| **27** | Saudi scholarship field/level hub (engineering PhD, Islamic studies, MBBS) | Female scholarships, Masters/PhD, approved German/French service pairs, program finder | Do not imply MBBS fully funded without program evidence; compare actual 2027 offerings. |
| **28** | Police character certificate service; country-specific apostille vs embassy rules | English→Urdu hub, navigation + crosslink quality | Do not auto-noindex any location × PCC pages; approval queue first. |
| **29** | MOFA office/courier section in existing online attestation guide | Turkish translation hub, technical final audit | **Update existing guide, not create city-variant pages.** Verify government office/courier list. |
| **30** | WES/ICAS/IQAS Pakistan document evaluation guide linked from Canada/IRCC | KPI review, conditional Russian pairs, Saudi work visa document-chain probe | Verify each evaluating organisation's actual Pakistan instructions; compare GSC/GA4 and issue next-30-day priority queue. |

## Day 16 immediate action (the next execution step)

**Official source to consult:** https://studyinsaudi.sa/en/VisaOptions , https://studyinsaudi.sa/en/faq . The official Study in Saudi long-term educational-visa page includes admission, valid passport, medical/insurance and other requirements by visa category. Do not assume Wafid is mandatory for every student.

**Public article already identified:** https://www.lisan.pk/blog/saudi-student-visa-pakistan . The originally proposed `/guides/saudi-student-visa-pakistan` did not load through the external crawler; that alone does not prove it is a 404, so confirm via HTTP from deployed build.

1. Compare published article against the Day 16 K02 primary and supporting queries: `saudi student visa from pakistan`, `saudi education visa documents`, `medical report for saudi student visa`, `police certificate for saudi student visa`, `saudi student visa apostille`, `saudi student visa processing time pakistan`, `saudi student iqama`.
2. Check for heading-level errors: the article’s externally extracted markup suggests step labels may have been emitted as extra H1s. Verify actual rendered DOM/HTML and enforce **exactly one primary H1** without changing approved copy.
3. Ensure the article distinguishes **university acceptance**, **final admission**, **educational visa information submitted**, **actual issued visa**, and **post-arrival residency**, without assuming uniform processing times.
4. Confirm whether `/services/translation/turkish-to-english` or a better established canonical for Turkish→English already exists. **If no approved copy is present, mark `AWAITING_CHATGPT_COPY` rather than inventing text.**
5. Check, test, and deploy only safe approved changes. Record each live verification URL and timestamp. Complete Day 16 only when both editorial and parallel implementation criteria pass; otherwise mark `PARTIAL` with exact blocker.

## Day 17 official-source correction (mandatory before writing)

UAE Ministry of Foreign Affairs / Embassy Islamabad official service page:  
https://www.mofa.gov.ae/en/Missions/Islamabad/Services/Services-for-Individuals/Attestation-Information

Karachi UAE mission:  
https://www.mofa.gov.ae/en/Missions/Karachi-Pakistan/Services/Services-for-Individuals/Attestation-Information

The embassy pages describe **one application for two UAE attestations** and physical-original pickup for Pakistan-issued documents even though the output can be digital. The Pakistan Ministry of Foreign Affairs attestation ordinarily precedes this UAE process; document-type exceptions may apply. Avoid falsely implying applicants always need three separate in-person visits. Do not promise UAE court/legal translation recognition without verifying licensed translation requirements.

## Antigravity instructions — execution contract

- First inventory Git branch, commits, working tree, existing content routes and SEO reports. Respect uncommitted work; never wipe it without consent.
- Reconcile planned vs actually present URLs, collecting HTTP status/redirect/canonical and GSC evidence if available.
- Produce `reports/seo/december-restart/MASTER_PROGRESS_MATRIX.md` with rows for days 01–30: `DONE_VERIFIED`, `LIVE_NEEDS_FIX`, `PARTIAL`, `NOT_FOUND_CONFIRMED`, `AWAITING_CHATGPT_COPY`, `APPROVAL_REQUIRED`, `CANNOT_VERIFY` (distinguish 404 from crawler error).
- Close safe leftover Day 1–15 defects and complete the Day 16 validation and Turkish→English parallel task when approved copy is present.
- Execute `tsc --noEmit`, lint, tests, `next build`, follow established deployment path, and verify production. If credentials/deployment setup prevent deployment, report that blocker with exact commands/results rather than claiming success.
- Use December fact-check dates, preserve true original publication dates, and do not mass-change dates to signal freshness.
- Do not change route strategy or canonicals simply to match the old PDF: source freshness, existing link equity, search data and approved choices take precedence.
- Post-each-day deliver: publication files changed, source audit, URL checks, redirect/noindex approval requests, git commit, deployment verification and next-day blockers.

## Official facts checked (24 December 2026)

- Saudi Study in Saudi visa pathways: https://studyinsaudi.sa/en/VisaOptions
- Saudi Study in Saudi FAQ: https://studyinsaudi.sa/en/faq
- UAE Islamabad digital attestation: https://www.mofa.gov.ae/en/Missions/Islamabad/Services/Services-for-Individuals/Attestation-Information
- UAE Karachi digital attestation: https://www.mofa.gov.ae/en/Missions/Karachi-Pakistan/Services/Services-for-Individuals/Attestation-Information

**Status of actual deployments:** No repository or production changes were executed while preparing this restart brief. Public pages were sampled, not a complete authenticated repository/GSC crawl.

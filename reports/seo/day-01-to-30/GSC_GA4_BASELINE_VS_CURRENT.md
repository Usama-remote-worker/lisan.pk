# GSC & GA4 Baseline vs. Current Assessment — LISAN.PK (Days 1–30)

**Assessment Date:** 24 December 2026  
**Honesty & Access Boundary:** Direct authenticated API/console access to **Google Search Console (live 16-month property)** and **Google Analytics 4 (DebugView / Reports)** is **not available** in this environment (`BLOCKED_ACCESS` / `CANNOT_VERIFY` for live post-November KPI delta). All metrics below are strictly grounded in the repository's exported GSC dataset ([`seo/gsc-export.csv.csv`](../../../seo/gsc-export.csv.csv), 495 URLs; [`seo/gsc-queries.csv.csv`](../../../seo/gsc-queries.csv.csv)) and live client-side instrumentation code audits.

---

## 1. Repository GSC Baseline Snapshot (`seo/gsc-export.csv.csv`)

### Top Commercial & Scholarship URLs (Baseline Benchmark)
| URL | Baseline Clicks | Baseline Impressions | Avg CTR | Avg Position | Segment | Current Live Technical State (24 Dec 2026) |
|---|---:|---:|---:|---:|---|---|
| `/consultancy/saudi-scholarship` | 1,506 | 27,432 | 5.49% | 4.34 | Scholarship Consultancy | `200 OK`, `1 H1`, in sitemap, 0 defect flags |
| `/` | 286 | 4,448 | 6.43% | 5.91 | Branded / Core | `200 OK`, `1 H1`, `#1`/`since 1980`/`100,000+` purged |
| `/blog/required-documents-saudi-scholarship-2026` | 101 | 6,518 | 1.55% | 5.14 | Scholarship Info | `200 OK`, `1 H1`, Day 15 rewrite + `2026–27` title fixed |
| `/services/translation/nikah-nama-marriage-certificate` | 67 | 2,238 | 2.99% | 5.96 | Paid Translation | `200 OK`, `1 H1`, Day 2 Nikah Nama vs MRC live |
| `/locations/lahore/nikah-nama-translation` | 55 | 626 | 8.79% | 3.69 | Local Translation | `200 OK`, preserved (in allowlisted sitemap) |
| `/blog/upcoming-deadlines-ksu-kau-2026-spring-2027` | 51 | 3,089 | 1.65% | 5.37 | Scholarship Info | `200 OK`, `h1: 4→1` fixed, closed Sep–Oct window explicit |
| `/blog/nikah-nama-arabic-translation` | 49 | 2,157 | 2.27% | 6.55 | Translation Info | `200 OK`, `1 H1`, preserved for Arabic intent |
| `/blog/saudi-embassy-approved-translation-services-pakistan` | 29 | 531 | 5.46% | 5.18 | Legacy Overlap | `200 OK`, held in approval queue (high click equity) |
| `/blog/saudi-embassy-attested-document-translation-process-pakistan` | 18 | 768 | 2.34% | 7.24 | Attestation Info | `200 OK`, `1 H1`, Day 5 apostille rewrite live |
| `/services/translation/turkish-translation` | 18 | 420 | 4.29% | 5.50 | Paid Translation | `200 OK`, `1 H1`, Day 14 dual-direction hub live |
| `/blog/fard-translation-service-in-lahore` | 17 | 217 | 7.83% | 5.72 | Legacy Overlap | `200 OK`, held in approval queue (outperforms Day 10 URL) |
| `/blog/urdu-to-english-fard-translation-in-lahore` | 6 | 81 | 7.41% | 6.12 | Property Info | `200 OK`, `1 H1`, Day 10 rewrite live |
| `/blog/uscis-marriage-certificate-translation` | 5 | 43 | 11.63% | 5.53 | Paid / Visa Info | `200 OK`, `h1: 2→1` fixed, Day 9 rewrite live |
| `/services/translation/arabic-translation` | 2 | 96 | 2.08% | 4.46 | Paid Translation | `200 OK`, `h1: 2→1` fixed, `50k`/`4.9` purged |
| `/translation-english-to-arabic` | 0 | 15 | 0.00% | 12.33 | Paid Translation | `200 OK`, `1 H1`, Day 6 replacement live |

### Programmatic `/locations/*` Baseline Segmentation
- **Click-earning `/locations/*` URLs:** `92` URLs (must be preserved; top performers include `/locations/lahore/nikah-nama-translation` with 55 clicks, `/locations/karachi/nikah-nama-translation` with 12 clicks, `/locations/peshawar/nikah-nama-translation` with 8 clicks).
- **Zero-click `/locations/*` URLs in export:** `268` URLs (preserved without auto-noindex; queued for line-by-line review against fresh 16-month GSC data).

---

## 2. GA4 / GTM Conversion & Privacy Instrumentation Audit (Code & Live HTML)

| Component | Configured Implementation | Finding & Action Taken (24 Dec 2026) | Live Backend Status |
|---|---|---|---|
| **Tag Containers** | `GTM-WTR79JCL` + direct `gtag('config', 'G-TK7C4ZDDRT', { send_page_view: true })` in `src/app/layout.tsx` | **CAUTION:** Verify inside GTM (`GTM-WTR79JCL`) that no second GA4 Configuration / `page_view` tag fires for `G-TK7C4ZDDRT`, which would double-count `page_view`. Cannot inspect GTM container tags without GTM access. | `BLOCKED_ACCESS` (verify in GTM admin) |
| **Quote Form Lead Tracking** | `ContactForm.tsx` calls `POST /api/quote`, then `trackLeadEvent("form")` on `res.ok && data.success` | **FIXED IN `645334a`:** Previously, `AnalyticsTracker.tsx`'s global capturing `submit` listener fired `trackLeadEvent("form")` on EVERY form submit (even validation failures) and double-fired with `ContactForm.tsx`. Added `data-track-manual="true"` guard so `generate_lead` fires strictly once after verified server `200`. | Code & live HTML verified; GA4 DebugView `BLOCKED_ACCESS` |
| **WhatsApp / Phone / Quote Click Tracking** | `AnalyticsTracker.tsx` + `src/lib/analytics.ts` fires `generate_lead` + `conversion_{type}` with `transport_type: "beacon"` and 500ms dedup | Verified clean across global click listeners (`wa.me`, `tel:`, `/contact`, `data-lead`). | Code verified; GA4 DebugView `BLOCKED_ACCESS` |
| **PII & Upload Privacy** | `src/lib/analytics.ts` & `src/app/api/quote/route.ts` | Verified **zero PII** (`fullName`, `email`, `phone`, `requestDetails`) is sent to `gtag`/`dataLayer` or written to server logs (server logs only `referenceId`, timestamp, language pair, document type, and preferred method). | **VERIFIED_IN_CODE** |
| **Live `/api/quote` Server Validation** | `POST https://www.lisan.pk/api/quote` | Tested live validation endpoint on 24 Dec 2026 (confirming `400` rejection on missing required fields without polluting server logs). | **VERIFIED_LIVE** |

---

## 3. Required Post-Release KPI Protocol (Owner Action to Unblock Live Delta)
To close the `BLOCKED_ACCESS` KPI comparison (Phase 4 & Day 30):
1. Export fresh **16-month GSC Pages & Queries CSVs** (segmented by `Scholarship` vs `Paid Translation` vs `Branded` vs `Non-Branded`) and drop into `seo/` (or grant read-only GSC access).
2. Confirm in **GTM (`GTM-WTR79JCL`)** whether a GA4 `page_view` tag is active alongside `layout.tsx`'s `gtag('config', 'G-TK7C4ZDDRT')`.
3. Submit one test quote on `https://www.lisan.pk/contact` with **GA4 DebugView** open to verify single `generate_lead` + `conversion_form` event delivery, and verify lead routing/CRM email delivery in `/api/quote` (note: current `/api/quote/route.ts` logs to server console and returns a reference ID — confirm whether email/DB persistence should be wired up).

# LISAN.PK — Day 17 / 30 — Antigravity Implementation and Production Acceptance

**Created:** 24 December 2026  
**Editorial source:** `LISAN_Day17_UAE_Attestation_Service_PUBLISH_READY.md`  
**Cluster:** B:T06 (`uae embassy attestation pakistan`)  
**Target canonical:** `https://www.lisan.pk/services/attestation/uae`  
**Secondary Day 17 task:** B:T17 / A:T30 — degree/transcript Arabic-translation commercial page review.

## Non-negotiable editorial boundary

The attached publish-ready file is the authoritative **final copy**. Implement it without generative rewriting or keyword stuffing. Retain the verified qualifications, official sources, tables, exact service limitations and FAQs. Do not insert unsupported claims such as “UAE Embassy approved”, “MOFA licensed”, “100% acceptance”, “200% guarantee”, unverified pricing, affiliation badges, or automatically accepted UAE court translations. Only remove its YAML front matter from visible page copy; map it to metadata. The front matter is content metadata, not prose.

## Repository plan

1. Inventory current routes and avoid duplicates. `/services/attestation/uae` was reported to return 404 in the previous acceptance matrix. Confirm this again before implementing. Keep `/services/attestation` as the general Pakistan attestation landing and use the new UAE path as a **country-specific commercial page**, not a competing Pakistan MOFA guide.
2. Implement the exact approved copy with the project's existing Next.js App Router page conventions, design system, CTA components, accessible typography, mobile-responsive tables (horizontal scrolling if necessary), and existing site header/footer. Do not build an unrelated landing page design. Ensure there is **exactly one H1** in server-rendered HTML and a logical H2/H3 structure.
3. Set canonical `https://www.lisan.pk/services/attestation/uae`; title and description from the editorial front matter. Emit one page-level `Service` or `WebPage` JSON-LD when the existing architecture supports it, with real organization identity. FAQ markup is optional and must exactly mirror visible answers; do not invent review/aggregateRating/guarantee claims.
4. Ensure official external URLs have human-readable anchor labels and open correctly. Do not display source URL footnotes as editorial TODO tokens; the official-sources list is intended as visible reader content. Test no `__LINK_TOKEN_*`, `{{VERIFY}}`, mock dates, prompt fragments or broken anchor links.
5. Link internally from `/services/attestation`, `/services/translation/academic-degree-transcript`, `/guides/mofa-online-attestation`, `/guides/pakistan-apostille-country-list`, `/services/translation/nikah-nama-marriage-certificate`, and the relevant translations hub if contextually sensible. Do not add repetitive sitewide links to every article.
6. Add this URL to the ordinary sitemap if the page passes review and is allowed to index; ensure `index,follow` and self-canonical. Do not modify unrelated location pages, approved redirects or the noindex queue.
7. Check existing degree/transcript translation page against Day 17 B:T17/A:T30. Keep its already-earning URL, but **do not rewrite its approved copy or merge other routes without new ChatGPT copy and owner approval**. Record any contradictory old SEO wording as a separate blocker with source file paths; safe unsupported-claim removals may be performed if covered by prior approved cleanup scope.

## Mandatory factual safeguards

- Official UAE Islamabad & Karachi mission pages: combined *one-application, two-UAE-attestations* service, including physical-original pickup. No claim of fully online/no originals for Pakistan-issued paper documents.
- Pakistan MOFA country directory: UAE `General Attestation` rather than blanket apostille-only route.
- Differentiate Pakistan HEC/IBCC/MOFA authorities and UAE MoFA/Mission authorities; don't say Lisan issues any attestation.
- Do not use a universal translation-before/after-legalization sequence; receiving authority decides.
- For legal translations used in UAE courts/notarial matters, disclose licensing/registration requirements; never claim a generic Pakistani translation is sufficient.
- Original document exceptions, commerce-specific eDAS 2.0 and category-specific requirements apply.
- No fee, package, processing-time, or authorization statement absent from the approved text and official references. The 2–3 business-day line is identified as the UAE mission's description, not Lisan's promise.

## Technical acceptance and deployment

Run at least:

```bash
node scripts/seo-regression-check.mjs
npx tsc --noEmit
npm run build
```

Follow existing repository lint/test commands where configured. Do not claim deployment success solely on local build. Commit clearly, push through the established production workflow, and then test:

- GET `https://www.lisan.pk/services/attestation/uae`: 200, complete server-rendered copy, title/meta/canonical, precisely one H1, index/follow, visible FAQ, internally linked, appears in XML sitemap.
- GET `https://lisan.pk/services/attestation/uae`: single-hop redirect to www, preserving path. Do not change current edge-domain redirect behavior without owner approval.
- No contradictions with `/services/attestation`, `/guides/mofa-online-attestation` or `/services/translation/academic-degree-transcript`.
- At least 5 internal links checked for 200 or intentional redirect, all official-source links checked.
- Desktop + 375px mobile layout: table usable, no overflow/overlap, CTA/contact work.
- Static generated page matches deployed code commit (prove by text and metadata assertions).
- Do not send test enquiries that enter real customer workflows without clear sandbox/test markings.

## Deliverables / report changes

Update existing files in `reports/seo/day-01-to-30/`:

- `DAY_01_TO_30_ACCEPTANCE_MATRIX.md`: Day 17 primary to `DONE_VERIFIED` **only after live checks**; secondary B:T17/A:T30 status independent.
- `LIVE_URL_AUDIT.csv`: exact URL, status, canonical, H1, robots, sitemap, source-check timestamp.
- `DEPLOYMENT_VERIFICATION.md`: build command results, full commit SHA, push and deployment evidence, live fetch timestamp and failures.
- `ISSUE_FIX_REGISTER.md`: keep unresolved degree/transcript, redirect or legacy-content issues honest.
- `OFFICIAL_SOURCE_VERIFICATION.md`: official UAE Islamabad/Karachi pages, Pakistan MOFA destination directory, HEC/IBCC, UAE translation law plus review dates.

Conclude with: **Primary completed? Secondary completed? Remaining approval/content blockers? Exact next-day task?** Do not mark the entire 30-day program done when only Day 17 primary is finished.

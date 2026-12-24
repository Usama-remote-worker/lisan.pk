import { Metadata } from "next"
import { ApprovedMarkdownPage } from "@/components/seo/ApprovedMarkdownPage"

export const metadata: Metadata = {
  title: {
    absolute: "Germany Opportunity Card From Pakistan | Documents & Apostille",
  },
  description:
    "Pakistan documents for Germany's Chancenkarte: HEC records, translations, academic recognition, visa checklist and why Pakistani apostilles do not replace German checks.",
  alternates: {
    canonical: "https://www.lisan.pk/guides/germany-opportunity-card-documents-pakistan",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Germany Opportunity Card From Pakistan | Documents & Apostille",
    description:
      "Pakistan documents for Germany's Chancenkarte: HEC records, translations, academic recognition, visa checklist and why Pakistani apostilles do not replace German checks.",
    url: "https://www.lisan.pk/guides/germany-opportunity-card-documents-pakistan",
    siteName: "Lisan.pk",
    locale: "en_US",
    type: "article",
    publishedTime: "2026-12-24T00:00:00Z",
    modifiedTime: "2026-12-24T00:00:00Z",
  },
  twitter: {
    card: "summary_large_image",
    title: "Germany Opportunity Card From Pakistan | Documents & Apostille",
    description:
      "Pakistan documents for Germany's Chancenkarte: HEC records, translations, academic recognition, visa checklist and why Pakistani apostilles do not replace German checks.",
  },
}

export default async function GermanyOpportunityCardGuidePage() {
  return (
    <ApprovedMarkdownPage
      config={{
        contentSlug: "day26-germany",
        canonicalUrl: "https://www.lisan.pk/guides/germany-opportunity-card-documents-pakistan",
        schemaType: "Article",
        schemaName: "Germany Opportunity Card Documents From Pakistan: Translation, HEC and Apostille Rules",
        schemaDescription:
          "Pakistan documents for Germany's Chancenkarte: HEC records, translations, academic recognition, visa checklist and why Pakistani apostilles do not replace German checks.",
        datePublished: "2026-12-24",
        dateModified: "2026-12-24",
        badgeLabel: "Germany Chancenkarte Document Guide",
        breadcrumbs: [
          { label: "Guides", href: "/guides" },
          { label: "Germany Opportunity Card Documents" },
        ],
        extraCrossLinks: [
          { label: "Pakistan Apostille Country List (HCCH Objections)", href: "/guides/pakistan-apostille-country-list" },
          { label: "HEC Online Degree Attestation Guide", href: "/guides/hec-online-degree-attestation" },
          { label: "Certified Translation in Pakistan Explained", href: "/guides/certified-translation-pakistan-explained" },
          { label: "Academic Degree & Transcript Translation", href: "/services/translation/academic-degree-transcript" },
        ],
      }}
    />
  )
}

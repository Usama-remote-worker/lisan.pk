import { Metadata } from "next"
import { ApprovedMarkdownPage } from "@/components/seo/ApprovedMarkdownPage"

export const metadata: Metadata = {
  title: {
    absolute: "Saudi Family Visit Visa Documents From Pakistan | Checklist",
  },
  description:
    "Saudi family visit versus dependent residence: check Pakistani Nikah Nama, FRC, birth certificates, translation and apostille requirements by visa type.",
  alternates: {
    canonical: "https://www.lisan.pk/guides/saudi-family-visa-documents-pakistan",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Saudi Family Visit Visa Documents From Pakistan | Checklist",
    description:
      "Saudi family visit versus dependent residence: check Pakistani Nikah Nama, FRC, birth certificates, translation and apostille requirements by visa type.",
    url: "https://www.lisan.pk/guides/saudi-family-visa-documents-pakistan",
    siteName: "Lisan.pk",
    locale: "en_US",
    type: "article",
    publishedTime: "2026-12-24T00:00:00Z",
    modifiedTime: "2026-12-24T00:00:00Z",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saudi Family Visit Visa Documents From Pakistan | Checklist",
    description:
      "Saudi family visit versus dependent residence: check Pakistani Nikah Nama, FRC, birth certificates, translation and apostille requirements by visa type.",
  },
}

export default async function SaudiFamilyVisaDocumentsGuidePage() {
  return (
    <ApprovedMarkdownPage
      config={{
        contentSlug: "day20-saudi-family",
        canonicalUrl: "https://www.lisan.pk/guides/saudi-family-visa-documents-pakistan",
        schemaType: "Article",
        schemaName: "Saudi Family Visit Visa Documents From Pakistan: Marriage, FRC, Birth and Translation Checklist",
        schemaDescription:
          "Saudi family visit versus dependent residence: check Pakistani Nikah Nama, FRC, birth certificates, translation and apostille requirements by visa type.",
        datePublished: "2026-12-24",
        dateModified: "2026-12-24",
        badgeLabel: "Saudi Family Visa Document Guide",
        breadcrumbs: [
          { label: "Guides", href: "/guides" },
          { label: "Saudi Family Visit Visa Documents" },
        ],
        extraCrossLinks: [
          { label: "Nikah Nama & MRC Translation", href: "/services/translation/nikah-nama-marriage-certificate" },
          { label: "Birth Certificate / FRC / CRC Translation", href: "/services/translation/birth-certificate-translation" },
          { label: "CNIC & ID Card Translation", href: "/services/translation/cnic-id-card-translation" },
          { label: "Bank Statement & Salary Translation", href: "/services/translation/bank-statement-translation" },
          { label: "Pakistan Apostille Guide", href: "/guides/apostille-pakistan" },
        ],
      }}
    />
  )
}

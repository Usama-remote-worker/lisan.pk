import { Metadata } from "next"
import { ApprovedMarkdownPage } from "@/components/seo/ApprovedMarkdownPage"

export const metadata: Metadata = {
  title: {
    absolute: "Police Character Certificate Translation Pakistan | Saudi & Gulf",
  },
  description:
    "Translate Pakistani police character certificates for Saudi, Qatar, Kuwait, UAE and other destinations with country-specific apostille or embassy checks.",
  alternates: {
    canonical: "https://www.lisan.pk/services/translation/police-character-certificate",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Police Character Certificate Translation Pakistan | Saudi & Gulf",
    description:
      "Translate Pakistani police character certificates for Saudi, Qatar, Kuwait, UAE and other destinations with country-specific apostille or embassy checks.",
    url: "https://www.lisan.pk/services/translation/police-character-certificate",
    siteName: "Lisan.pk",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Police Character Certificate Translation Pakistan | Saudi & Gulf",
    description:
      "Translate Pakistani police character certificates for Saudi, Qatar, Kuwait, UAE and other destinations with country-specific apostille or embassy checks.",
  },
}

export default async function PoliceCharacterCertificatePage() {
  return (
    <ApprovedMarkdownPage
      config={{
        contentSlug: "day28-pcc",
        canonicalUrl: "https://www.lisan.pk/services/translation/police-character-certificate",
        schemaType: "Service",
        schemaName: "Police Character Certificate Translation From Pakistan: Arabic, Apostille and Gulf Country Rules",
        schemaDescription:
          "Translate Pakistani police character certificates for Saudi, Qatar, Kuwait, UAE and other destinations with country-specific apostille or embassy checks.",
        serviceType: "Certified Police Character Certificate Translation",
        badgeLabel: "Police Clearance Translation & Gulf Rules",
        breadcrumbs: [
          { label: "Services", href: "/services" },
          { label: "Translation", href: "/services/translation" },
          { label: "Police Character Certificate" },
        ],
        extraCrossLinks: [
          { label: "UAE Embassy Attestation from Pakistan", href: "/services/attestation/uae" },
          { label: "Pakistan Apostille Country List", href: "/guides/pakistan-apostille-country-list" },
          { label: "MOFA Online Attestation Guide", href: "/guides/mofa-online-attestation" },
          { label: "Legal Document Translation", href: "/services/translation/legal-document-translation" },
        ],
      }}
    />
  )
}

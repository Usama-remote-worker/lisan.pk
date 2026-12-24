import fs from "fs"
import path from "path"
import { Metadata } from "next"
import { ApprovedMarkdownPage } from "@/components/seo/ApprovedMarkdownPage"
import { renderMarkdownSnippet } from "@/lib/approved-content"

export const metadata: Metadata = {
  title: {
    absolute: "Umrah Travel Agency Arabic Translation | IATA & DTS Documents",
  },
  description:
    "Arabic translation of IATA, DTS, SECP and Umrah operator business documents in Pakistan, with official contract-attestation and verification cautions.",
  alternates: {
    canonical: "https://www.lisan.pk/services/translation/iata-dts-umrah-travel-agency",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Umrah Travel Agency Arabic Translation | IATA & DTS Documents",
    description:
      "Arabic translation of IATA, DTS, SECP and Umrah operator business documents in Pakistan, with official contract-attestation and verification cautions.",
    url: "https://www.lisan.pk/services/translation/iata-dts-umrah-travel-agency",
    siteName: "Lisan.pk",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Umrah Travel Agency Arabic Translation | IATA & DTS Documents",
    description:
      "Arabic translation of IATA, DTS, SECP and Umrah operator business documents in Pakistan, with official contract-attestation and verification cautions.",
  },
}

export default async function IataDtsUmrahTravelAgencyPage() {
  const bridgeMd = fs.readFileSync(
    path.join(process.cwd(), "src/content/approved/day21-iata-crosslink.md"),
    "utf8"
  )
  const pricingMd = fs.readFileSync(
    path.join(process.cwd(), "src/content/approved/day25-pricing-secondary.md"),
    "utf8"
  )
  const [bridgeHtml, pricingHtml] = await Promise.all([
    renderMarkdownSnippet(bridgeMd),
    renderMarkdownSnippet(pricingMd),
  ])

  return (
    <ApprovedMarkdownPage
      config={{
        contentSlug: "day25-umrah",
        canonicalUrl: "https://www.lisan.pk/services/translation/iata-dts-umrah-travel-agency",
        schemaType: "Service",
        schemaName: "IATA, DTS and Umrah Travel Agency Documents: Arabic Translation in Pakistan",
        schemaDescription:
          "Arabic translation of IATA, DTS, SECP and Umrah operator business documents in Pakistan, with official contract-attestation and verification cautions.",
        serviceType: "B2B Travel Agency & Commercial Arabic Translation",
        badgeLabel: "B2B Travel Agency Arabic Translation",
        breadcrumbs: [
          { label: "Services", href: "/services" },
          { label: "Translation", href: "/services/translation" },
          { label: "IATA & DTS Umrah Travel Agency" },
        ],
        secondaryContentHtml: [bridgeHtml, pricingHtml],
        extraCrossLinks: [
          { label: "Corporate & SECP Business Translation", href: "/services/translation/business-document-translation" },
          { label: "Legal Document Translation", href: "/services/translation/legal-document-translation" },
          { label: "Translation Pricing in Pakistan", href: "/pricing" },
          { label: "Pakistan Apostille Guide", href: "/guides/apostille-pakistan" },
        ],
      }}
    />
  )
}

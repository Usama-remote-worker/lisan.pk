import fs from "fs"
import path from "path"
import { Metadata } from "next"
import { ApprovedMarkdownPage } from "@/components/seo/ApprovedMarkdownPage"
import { renderMarkdownSnippet } from "@/lib/approved-content"

export const metadata: Metadata = {
  title: {
    absolute: "Legal Document Translation Pakistan | FIR, POA & Court Orders",
  },
  description:
    "Translate Pakistani FIRs, judgments, affidavits, succession documents and powers of attorney with document-specific MOFA and certification precautions.",
  alternates: {
    canonical: "https://www.lisan.pk/services/translation/legal-document-translation",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Legal Document Translation Pakistan | FIR, POA & Court Orders",
    description:
      "Translate Pakistani FIRs, judgments, affidavits, succession documents and powers of attorney with document-specific MOFA and certification precautions.",
    url: "https://www.lisan.pk/services/translation/legal-document-translation",
    siteName: "Lisan.pk",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Legal Document Translation Pakistan | FIR, POA & Court Orders",
    description:
      "Translate Pakistani FIRs, judgments, affidavits, succession documents and powers of attorney with document-specific MOFA and certification precautions.",
  },
}

export default async function LegalDocumentTranslationPage() {
  const poaMd = fs.readFileSync(
    path.join(process.cwd(), "src/content/approved/day24-poa-secondary.md"),
    "utf8"
  )
  const poaHtml = await renderMarkdownSnippet(poaMd)

  return (
    <ApprovedMarkdownPage
      config={{
        contentSlug: "day24-legal",
        canonicalUrl: "https://www.lisan.pk/services/translation/legal-document-translation",
        schemaType: "Service",
        schemaName: "Legal Document Translation Pakistan: FIR, Court Orders, Affidavits and Power of Attorney",
        schemaDescription:
          "Translate Pakistani FIRs, judgments, affidavits, succession documents and powers of attorney with document-specific MOFA and certification precautions.",
        serviceType: "Certified Legal Document Translation",
        badgeLabel: "Legal, Court & POA Translation",
        breadcrumbs: [
          { label: "Services", href: "/services" },
          { label: "Translation", href: "/services/translation" },
          { label: "Legal Document Translation" },
        ],
        secondaryContentHtml: [poaHtml],
        extraCrossLinks: [
          { label: "Divorce, Khula & Talaq Translation", href: "/services/translation/divorce-certificate-translation" },
          { label: "Police Character Certificate Translation", href: "/services/translation/police-character-certificate" },
          { label: "Property / Fard Document Translation", href: "/services/translation/property-document-translation" },
          { label: "MOFA Online Attestation Guide", href: "/guides/mofa-online-attestation" },
        ],
      }}
    />
  )
}

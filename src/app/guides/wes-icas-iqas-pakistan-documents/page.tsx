import { Metadata } from "next"
import { ApprovedMarkdownPage } from "@/components/seo/ApprovedMarkdownPage"

export const metadata: Metadata = {
  title: {
    absolute: "WES, ICAS & IQAS Pakistan Documents | HEC & Translation",
  },
  description:
    "Compare WES, ICAS, IQAS, ICES and CES document requirements for Pakistan, HEC e-Attestation, translations and secure transcript submission.",
  alternates: {
    canonical: "https://www.lisan.pk/guides/wes-icas-iqas-pakistan-documents",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "WES, ICAS & IQAS Pakistan Documents | HEC & Translation",
    description:
      "Compare WES, ICAS, IQAS, ICES and CES document requirements for Pakistan, HEC e-Attestation, translations and secure transcript submission.",
    url: "https://www.lisan.pk/guides/wes-icas-iqas-pakistan-documents",
    siteName: "Lisan.pk",
    locale: "en_US",
    type: "article",
    publishedTime: "2026-12-24T00:00:00Z",
    modifiedTime: "2026-12-24T00:00:00Z",
  },
  twitter: {
    card: "summary_large_image",
    title: "WES, ICAS & IQAS Pakistan Documents | HEC & Translation",
    description:
      "Compare WES, ICAS, IQAS, ICES and CES document requirements for Pakistan, HEC e-Attestation, translations and secure transcript submission.",
  },
}

export default async function WesIcasIqasGuidePage() {
  return (
    <ApprovedMarkdownPage
      config={{
        contentSlug: "day30-eca",
        canonicalUrl: "https://www.lisan.pk/guides/wes-icas-iqas-pakistan-documents",
        schemaType: "Article",
        schemaName: "WES, ICAS, IQAS and ICES From Pakistan: Degree, Transcript, HEC and Translation Checklist",
        schemaDescription:
          "Compare WES, ICAS, IQAS, ICES and CES document requirements for Pakistan, HEC e-Attestation, translations and secure transcript submission.",
        datePublished: "2026-12-24",
        dateModified: "2026-12-24",
        badgeLabel: "Pakistan Credential Evaluation (ECA) Guide",
        breadcrumbs: [
          { label: "Guides", href: "/guides" },
          { label: "WES, ICAS & IQAS Pakistan Documents" },
        ],
        extraCrossLinks: [
          { label: "Canada IRCC Translation Requirements", href: "/services/ircc-translation-canada" },
          { label: "HEC Online Degree Attestation Guide", href: "/guides/hec-online-degree-attestation" },
          { label: "Academic Degree & Transcript Translation", href: "/services/translation/academic-degree-transcript" },
          { label: "Translation Pricing in Pakistan", href: "/pricing" },
        ],
      }}
    />
  )
}

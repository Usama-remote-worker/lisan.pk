import { Metadata } from "next"
import { ApprovedMarkdownPage } from "@/components/seo/ApprovedMarkdownPage"

export const metadata: Metadata = {
  title: {
    absolute: "IRCC Translation Requirements in Pakistan | Documents & Affidavits",
  },
  description:
    "Preparing Urdu or Arabic documents for Canada? Learn IRCC translation, certified-translator and affidavit rules, plus how to request a document review.",
  alternates: {
    canonical: "https://www.lisan.pk/services/ircc-translation-canada",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "IRCC Translation Requirements in Pakistan | Documents & Affidavits",
    description:
      "Preparing Urdu or Arabic documents for Canada? Learn IRCC translation, certified-translator and affidavit rules, plus how to request a document review.",
    url: "https://www.lisan.pk/services/ircc-translation-canada",
    siteName: "Lisan.pk",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IRCC Translation Requirements in Pakistan | Documents & Affidavits",
    description:
      "Preparing Urdu or Arabic documents for Canada? Learn IRCC translation, certified-translator and affidavit rules, plus how to request a document review.",
  },
}

export default async function IrccTranslationCanadaPage() {
  return (
    <ApprovedMarkdownPage
      config={{
        contentSlug: "day18-ircc",
        canonicalUrl: "https://www.lisan.pk/services/ircc-translation-canada",
        schemaType: "Service",
        schemaName: "IRCC Document Translation From Pakistan: Certified Translation, Affidavit and Checklist",
        schemaDescription:
          "Preparing Urdu or Arabic documents for Canada? Learn IRCC translation, certified-translator and affidavit rules, plus how to request a document review.",
        serviceType: "Canada Immigration Document Translation & Preparation Support",
        badgeLabel: "Canada IRCC Document Translation Support",
        breadcrumbs: [
          { label: "Services", href: "/services" },
          { label: "IRCC Translation Canada" },
        ],
        extraCrossLinks: [
          { label: "WES, ICAS, IQAS & ICES Credential Evaluation Guide", href: "/guides/wes-icas-iqas-pakistan-documents" },
          { label: "UKVI Certified Translation (UK)", href: "/services/ukvi-certified-translation" },
          { label: "Nikah Nama & MRC Translation", href: "/services/translation/nikah-nama-marriage-certificate" },
          { label: "Birth Certificate / FRC / CRC Translation", href: "/services/translation/birth-certificate-translation" },
          { label: "Divorce / Khula / Talaq Translation", href: "/services/translation/divorce-certificate-translation" },
        ],
      }}
    />
  )
}

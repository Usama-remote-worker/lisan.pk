import { Metadata } from "next"
import { ApprovedMarkdownPage } from "@/components/seo/ApprovedMarkdownPage"

export const metadata: Metadata = {
  title: {
    absolute: "Divorce Certificate Translation Pakistan | Khula & Talaq",
  },
  description:
    "Understand Khula decree, Talaq Nama, Union Council divorce certificate and translation requirements for visas and immigration without confusing document types.",
  alternates: {
    canonical: "https://www.lisan.pk/services/translation/divorce-certificate-translation",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Divorce Certificate Translation Pakistan | Khula & Talaq",
    description:
      "Understand Khula decree, Talaq Nama, Union Council divorce certificate and translation requirements for visas and immigration without confusing document types.",
    url: "https://www.lisan.pk/services/translation/divorce-certificate-translation",
    siteName: "Lisan.pk",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Divorce Certificate Translation Pakistan | Khula & Talaq",
    description:
      "Understand Khula decree, Talaq Nama, Union Council divorce certificate and translation requirements for visas and immigration without confusing document types.",
  },
}

export default async function DivorceCertificateTranslationPage() {
  return (
    <ApprovedMarkdownPage
      config={{
        contentSlug: "day23-divorce",
        canonicalUrl: "https://www.lisan.pk/services/translation/divorce-certificate-translation",
        schemaType: "Service",
        schemaName: "Divorce Certificate Translation Pakistan: Khula, Talaq Nama and NADRA Records",
        schemaDescription:
          "Understand Khula decree, Talaq Nama, Union Council divorce certificate and translation requirements for visas and immigration without confusing document types.",
        serviceType: "Certified Divorce & Civil Record Translation",
        badgeLabel: "Civil & Family Record Translation",
        breadcrumbs: [
          { label: "Services", href: "/services" },
          { label: "Translation", href: "/services/translation" },
          { label: "Divorce Certificate Translation" },
        ],
        extraCrossLinks: [
          { label: "Nikah Nama & MRC Translation", href: "/services/translation/nikah-nama-marriage-certificate" },
          { label: "Canada IRCC Translation Requirements", href: "/services/ircc-translation-canada" },
          { label: "USCIS Certified Translation", href: "/services/uscis-certified-translation" },
          { label: "Legal Document Translation (FIR, Court, POA)", href: "/services/translation/legal-document-translation" },
        ],
      }}
    />
  )
}

import { Metadata } from "next"
import { ApprovedMarkdownPage } from "@/components/seo/ApprovedMarkdownPage"

export const metadata: Metadata = {
  title: {
    absolute: "Islamic University of Madinah Admission | 1448 AH Requirements",
  },
  description:
    "Official Madinah University scholarship criteria, recommendation letter, Arabic placement test, documents and application stages for international applicants.",
  alternates: {
    canonical: "https://www.lisan.pk/scholarships/islamic-university-of-madinah",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Islamic University of Madinah Admission | 1448 AH Requirements",
    description:
      "Official Madinah University scholarship criteria, recommendation letter, Arabic placement test, documents and application stages for international applicants.",
    url: "https://www.lisan.pk/scholarships/islamic-university-of-madinah",
    siteName: "Lisan.pk",
    locale: "en_US",
    type: "article",
    publishedTime: "2026-01-01T00:00:00Z",
    modifiedTime: "2026-12-24T00:00:00Z",
  },
  twitter: {
    card: "summary_large_image",
    title: "Islamic University of Madinah Admission | 1448 AH Requirements",
    description:
      "Official Madinah University scholarship criteria, recommendation letter, Arabic placement test, documents and application stages for international applicants.",
  },
}

export default async function IslamicUniversityOfMadinahPage() {
  return (
    <ApprovedMarkdownPage
      config={{
        contentSlug: "day22-madinah",
        canonicalUrl: "https://www.lisan.pk/scholarships/islamic-university-of-madinah",
        schemaType: "Article",
        schemaName: "Islamic University of Madinah Admission: Requirements, Recommendation Letters and Arabic Test",
        schemaDescription:
          "Official Madinah University scholarship criteria, recommendation letter, Arabic placement test, documents and application stages for international applicants.",
        datePublished: "2026-01-01",
        dateModified: "2026-12-24",
        badgeLabel: "Saudi Scholarship University Guide",
        breadcrumbs: [
          { label: "Saudi Scholarships", href: "/saudi-scholarships/program-finder" },
          { label: "Islamic University of Madinah" },
        ],
        extraCrossLinks: [
          { label: "Saudi University Program Finder", href: "/saudi-scholarships/program-finder" },
          { label: "Saudi Scholarship Required Documents Checklist", href: "/blog/required-documents-saudi-scholarship-2026" },
          { label: "Saudi Scholarships by Field & Degree", href: "/blog/saudi-fully-funded-scholarship-programs-2026" },
          { label: "Study in Saudi Application Status Guide", href: "/blog/study-in-saudi-application-status-under-process" },
        ],
      }}
    />
  )
}

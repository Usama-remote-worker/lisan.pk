import { Metadata } from "next"
import Link from "next/link"
import { FileText, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react"
import { ApprovedSectionBlock } from "@/components/seo/ApprovedSectionBlock"

export const metadata: Metadata = {
  title: "Official Document & Translation Guides | LISAN.PK",
  description: "Comprehensive step-by-step guides on Pakistani document attestation, MOFA online procedures, e-Certificates, apostille registration, and certified translation requirements.",
  alternates: {
    canonical: "https://www.lisan.pk/guides",
  },
}

export default function GuidesIndexPage() {
  const guides = [
    {
      title: "WES, ICAS, IQAS and ICES From Pakistan: Degree, Transcript, HEC and Translation Checklist",
      description: "Compare WES, ICAS, IQAS, ICES and the 22 October 2026 CES closure for Pakistani degrees, HEC e-Attestation, translations, and official sealed-submission procedures.",
      href: "/guides/wes-icas-iqas-pakistan-documents",
      updated: "24 December 2026",
      tag: "Credential Evaluation (ECA)",
    },
    {
      title: "Germany Opportunity Card Documents From Pakistan: Translation, HEC and Apostille Rules",
      description: "Pakistan documents for Germany's Chancenkarte: HEC records, translations, academic recognition, visa checklist, and why Pakistani apostilles do not replace German verification.",
      href: "/guides/germany-opportunity-card-documents-pakistan",
      updated: "24 December 2026",
      tag: "Germany Visa Documents",
    },
    {
      title: "Saudi Family Visit Visa Documents From Pakistan: Marriage, FRC, Birth and Translation Checklist",
      description: "Compare Saudi family visit versus dependent residence requirements for Pakistani Nikah Nama, NADRA MRC, FRC, birth certificates, Arabic translation, and Pakistan MOFA apostille.",
      href: "/guides/saudi-family-visa-documents-pakistan",
      updated: "24 December 2026",
      tag: "Saudi Family Visas",
    },
    {
      title: "UAE Embassy Attestation from Pakistan: Process, Documents and Translation (2026)",
      description: "Understand Pakistan MOFA General Attestation, the combined digital UAE Embassy + UAE MoFA one-application workflow, degree prerequisites, and UAE legal translation rules.",
      href: "/services/attestation/uae",
      updated: "24 December 2026",
      tag: "UAE Attestation",
    },
    {
      title: "Pakistan Apostille Country List (2026): HCCH Parties, Objections & Embassy Routes",
      description: "Table-first country guide distinguishing Apostille Convention destinations from objecting European states and non-party Gulf legalization routes.",
      href: "/guides/pakistan-apostille-country-list",
      updated: "5 November 2026",
      tag: "Country Status Table",
    },
    {
      title: "Edit Study in Saudi Application After Submission: Passport, Qualifications & Returned Status",
      description: "Field-by-field guidance on editing Study in Saudi applications: what can and cannot be changed after submission, step-by-step procedures when your application is Returned (\u0645\u0639\u0627\u062f), and support ticket templates.",
      href: "/guides/study-in-saudi-edit-application-after-submission",
      updated: "5 November 2026",
      tag: "Portal Guide",
    },
    {
      title: "Certified Translation in Pakistan: Meaning, Sworn Translators and Notarization Explained",
      description: "Learn what certified translation means in Pakistan, translator statements, German Federal Foreign Office position on sworn translators, USCIS 8 CFR 103.2(b)(3), UKVI rules, and verification checklist.",
      href: "/guides/certified-translation-pakistan-explained",
      updated: "5 November 2026",
      tag: "Translation Standards",
    },
    {
      title: "Certificate of Translation Accuracy in Pakistan (2026): Sample & Requirements",
      description: "Understand USCIS 8 CFR 103.2(b)(3) and UKVI translator accuracy declarations, review required statement fields, examine signing and certification rules, and access an editable unsigned sample.",
      href: "/guides/certificate-of-accuracy-translation-sample",
      updated: "5 November 2026",
      tag: "Accuracy Certificate",
    },
    {
      title: "HEC Degree Attestation Online (2026): Apply, Fee, Documents & e-Certificate",
      description: "How to use HEC's new paperless Degree Attestation System (DAS), check the PKR 3,000 per-document fee, complete institutional verification, download your e-Attestation Certificate, and prepare academic translations for Saudi Arabia and the UAE.",
      href: "/guides/hec-online-degree-attestation",
      updated: "5 November 2026",
      tag: "Degree Attestation",
    },
    {
      title: "Certified Translation vs Notarization vs Attestation vs Apostille in Pakistan (2026)",
      description: "Understand the critical differences between a private certified translation, a notary stamp, departmental attestation (HEC/IBCC), MOFA General Attestation, and a Hague Apostille in Pakistan. Clarifies legal weight, typical sequence, and country-specific rules.",
      href: "/guides/certified-translation-vs-apostille-pakistan",
      updated: "5 November 2026",
      tag: "Decision Guide",
    },
    {
      title: "Apostille in Pakistan (2026): MOFA Registration, Fees, Documents & Verification",
      description: "Complete guide to obtaining a Pakistani apostille under the Hague Convention: mandatory MOFA online registration, fees by category, prerequisite verifications, authorised couriers, and translation sequence.",
      href: "/guides/apostille-pakistan",
      updated: "5 November 2026",
      tag: "Hague Apostille",
    },
    {
      title: "MOFA Online Attestation in Pakistan (2026): Step-by-Step Guide",
      description: "How to use the official MOFA applicant portal, apply for General Attestation or Apostille, understand the October 2026 digital e-Certificate system, courier drop-offs, and pre-attestation requirements.",
      href: "/guides/mofa-online-attestation",
      updated: "24 December 2026",
      tag: "Attestation & Apostille",
    },
  ]

  return (
    <main className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Breadcrumb */}
        <nav className="text-xs font-medium text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Guides</span>
        </nav>

        {/* Header */}
        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            Official Process Guides & Resources
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-slate-900 tracking-tight">
            Document Preparation & Attestation Guides
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Independent, step-by-step guides helping applicants navigate Pakistani government portals, MOFA attestation, Apostille requirements, and certified translations.
          </p>
        </header>

        {/* Guides List */}
        <section className="space-y-6">
          {guides.map((guide) => (
            <article 
              key={guide.href}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                    {guide.tag}
                  </span>
                  <span className="text-xs text-slate-400">
                    Updated {guide.updated}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 hover:text-emerald-800 transition-colors">
                  <Link href={guide.href}>
                    {guide.title}
                  </Link>
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {guide.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={guide.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
                >
                  Read complete guide
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </section>

        {/* Day 18 Secondary: IRCC Rules Summary */}
        <ApprovedSectionBlock slug="day18-ircc-rules" />

        {/* Support Section */}
        <section className="bg-emerald-900 text-white p-8 rounded-3xl space-y-4 shadow-sm">
          <h2 className="text-xl font-bold font-serif">Need Certified Translation for Your Attested or Apostilled Documents?</h2>
          <p className="text-emerald-100 text-sm leading-relaxed max-w-2xl">
            LISAN.PK provides certified English and Arabic translations for civil records, degrees, and legal documents required for MOFA, embassy submissions, and overseas immigration.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              href="/services/attestation"
              className="inline-flex items-center gap-2 bg-white text-emerald-950 font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-emerald-50 transition-colors"
            >
              Attestation Translation Support
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-emerald-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-emerald-800 transition-colors"
            >
              Contact LISAN.PK
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}

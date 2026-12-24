import { Metadata } from "next"
import Link from "next/link"
import {
  FileCheck2,
  HelpCircle,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  Building2,
  Scale,
  BookOpen
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { EditorialReviewBox } from "@/components/ui/EditorialReviewBox"

export const metadata: Metadata = {
  title: {
    absolute: "UAE Embassy Attestation Pakistan (2026) | Process & Translation",
  },
  description:
    "UAE document attestation from Pakistan: learn the Pakistan MOFA step, UAE Embassy + UAE MoFA digital process, degree rules and translation requirements.",
  alternates: {
    canonical: "https://www.lisan.pk/services/attestation/uae",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "UAE Embassy Attestation Pakistan (2026) | Process & Translation",
    description:
      "UAE document attestation from Pakistan: learn the Pakistan MOFA step, UAE Embassy + UAE MoFA digital process, degree rules and translation requirements.",
    url: "https://www.lisan.pk/services/attestation/uae",
    siteName: "Lisan.pk",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UAE Embassy Attestation Pakistan (2026) | Process & Translation",
    description:
      "UAE document attestation from Pakistan: learn the Pakistan MOFA step, UAE Embassy + UAE MoFA digital process, degree rules and translation requirements.",
  },
}

const uaeFaqs = [
  {
    q: "Can I apply for UAE Embassy attestation online from Pakistan?",
    a: "Yes, for eligible Pakistan-issued documents. The UAE Embassy in Islamabad and Consulate in Karachi describe a combined online attestation application via UAE MoFA. However, the original physical document is still collected and returned by courier under the published process.",
  },
  {
    q: "Do I have to visit the UAE Embassy and then UAE MoFA separately?",
    a: "Not necessarily. The present UAE mission guidance describes a single application that covers the UAE mission and UAE MoFA attestations for eligible documents. Pakistan-side verification remains a separate requirement.",
  },
  {
    q: "Can I use a Pakistani apostille for the UAE instead?",
    a: "Do not treat an apostille as the default substitute. Pakistan MOFA lists the UAE under its General Attestation destination route. Confirm the document category and recipient instructions before proceeding.",
  },
  {
    q: "Is HEC attestation required for a UAE-bound degree?",
    a: "For Pakistani university degrees, first review the current HEC requirements and the Pakistan MOFA requirements for that document. A receiving UAE university, employer or professional regulator may have additional checks. A translation alone does not replace HEC verification.",
  },
  {
    q: "Does a NADRA marriage certificate replace the full Nikah Nama?",
    a: "Not always. Some recipients request the MRC; others request the underlying Nikah Nama or both. Ask the UAE receiving authority which record and translation format it will accept before ordering.",
  },
  {
    q: "Can a translation completed in Pakistan be used in a UAE court?",
    a: "Do not assume so. UAE court and legal/notarial uses may require a UAE-authorised legal translator or registered translation house. Verify the exact rules with the receiving court or authority.",
  },
  {
    q: "Is every Pakistani document required to be translated into Arabic?",
    a: "No. UAE MoFA's published attestation conditions refer to Arabic or English documents, or legally certified translations where needed. Other UAE institutions may have different requirements.",
  },
  {
    q: "How long does UAE digital attestation take?",
    a: "The UAE Embassy in Islamabad describes most requests as taking around 2–3 business days under its digital service. This is an official description, not a LISAN.PK guarantee. Pakistan-side verifications, collection, return shipping, incomplete documents and receiving-authority checks can add time.",
  },
  {
    q: "Can LISAN.PK obtain the UAE government attestation on my behalf?",
    a: "We provide document translation and preparation guidance. Any official attestation or courier-handling service must be expressly confirmed as part of a written case-specific scope; we do not issue government certifications ourselves.",
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.lisan.pk/services/attestation/uae/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lisan.pk" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.lisan.pk/services" },
        { "@type": "ListItem", position: 3, name: "Attestation", item: "https://www.lisan.pk/services/attestation" },
        {
          "@type": "ListItem",
          position: 4,
          name: "UAE Embassy Attestation from Pakistan",
          item: "https://www.lisan.pk/services/attestation/uae",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.lisan.pk/services/attestation/uae/#service",
      name: "UAE Embassy Attestation from Pakistan (2026): Documents, Online Process & Translation",
      serviceType: "Document Translation & Attestation Preparation Support",
      provider: {
        "@type": "Organization",
        name: "Lisan.pk",
        url: "https://www.lisan.pk",
        logo: "https://www.lisan.pk/logo.png",
        telephone: "+923288155866",
        email: "lisan.pk.services@gmail.com",
      },
      areaServed: {
        "@type": "Country",
        name: "Pakistan",
      },
      description:
        "UAE document attestation from Pakistan: learn the Pakistan MOFA step, UAE Embassy + UAE MoFA digital process, degree rules and translation requirements.",
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.lisan.pk/services/attestation/uae/#faq",
      mainEntity: uaeFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    },
  ],
}

const documentRows = [
  {
    document: "University degree or academic transcript",
    check: "Relevant HEC authentication and Pakistan MOFA general attestation, when applicable",
    question: "Does the university, employer or licensing authority require Arabic, English or a particular certification format?",
  },
  {
    document: "Matric, intermediate or technical-board certificate",
    check: "Appropriate board verification and IBCC route where applicable; Pakistan MOFA as required",
    question: "Is the certificate already in the accepted language, or must it be translated?",
  },
  {
    document: "NADRA MRC, Nikah Nama or birth certificate",
    check: "Issuing-authority requirements and Pakistan MOFA general attestation",
    question: "Does the recipient need the full handwritten Nikah Nama, the MRC, a birth certificate or a translation of more than one record?",
  },
  {
    document: "Police character certificate",
    check: "Current issuing-authority and Pakistan MOFA requirements",
    question: "Which certificate type and language does the employer or immigration authority demand?",
  },
  {
    document: "Power of attorney, affidavit or court document",
    check: "Document-specific legal execution/notary and Pakistan MOFA requirements",
    question: "Will the document be used in UAE court or notarial proceedings requiring a UAE-authorised legal translator?",
  },
  {
    document: "SECP/company registration, contract or business record",
    check: "Applicable corporate/Chamber/issuing-authority and Pakistan MOFA requirements",
    question: "Is the document personal or commercial in the UAE classification? Does it use a special UAE submission route?",
  },
]

export default function UaeAttestationServicePage() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white border-b border-slate-700/80 py-14 sm:py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-400 mb-6 tracking-wide uppercase"
          >
            <Link href="/" className="hover:text-emerald-300 transition-colors">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <Link href="/services" className="hover:text-emerald-300 transition-colors">
              Services
            </Link>
            <span className="text-slate-500">/</span>
            <Link href="/services/attestation" className="hover:text-emerald-300 transition-colors">
              Attestation
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-slate-300">UAE</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold tracking-wide uppercase mb-5">
            <Building2 className="w-3.5 h-3.5" />
            <span>UAE Document Attestation &amp; Translation Support</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-white mb-6 leading-[1.15]">
            UAE Embassy Attestation from Pakistan: Process, Documents and Translation (2026)
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-5 max-w-4xl">
            <strong>
              UAE attestation of Pakistan-issued documents usually starts with the appropriate verification in Pakistan and Pakistan Ministry of Foreign Affairs (MOFA) authentication.
            </strong>{" "}
            Applicants can then use the UAE Ministry of Foreign Affairs online service for a combined UAE Embassy/Consulate and UAE MoFA attestation. The UAE&apos;s Islamabad and Karachi missions describe one application covering both UAE attestations, with online submission, collection of original documents by an approved courier, digital attested copies by email and return of originals.{" "}
            <strong>An apostille alone is not the standard UAE legalization route for Pakistani documents.</strong>
          </p>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8 max-w-4xl">
            If you also need an English or Arabic translation of a Nikah Nama, birth certificate, degree, transcript, commercial record or other document,{" "}
            <strong className="text-white">
              LISAN.PK can review the language and formatting requirements and provide a quotation for translation work
            </strong>
            . Government authentication and a private translation are different services: we do not issue Pakistani MOFA or UAE MoFA attestations and cannot promise acceptance by any authority.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 pt-2">
            <Link href="/contact">
              <Button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-12 px-6 rounded-xl text-sm shadow-lg">
                Request a translation quotation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button
                variant="outline"
                className="border-slate-500 text-white bg-transparent hover:bg-white/10 font-bold h-12 px-6 rounded-xl text-sm"
              >
                See translation pricing
              </Button>
            </Link>
            <Link
              href="/guides/mofa-online-attestation"
              className="text-xs sm:text-sm font-semibold text-emerald-300 hover:text-emerald-200 underline underline-offset-4 px-2 py-2"
            >
              Read the Pakistan MOFA attestation guide
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 max-w-5xl py-12 sm:py-16">
        <article className="space-y-10">
          <EditorialReviewBox />

          {/* Section 1: Current UAE Attestation Process */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              What is the current UAE attestation process from Pakistan?
            </h2>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              For eligible <strong>Pakistan-issued</strong> documents intended for use in the UAE, the usual sequence is:
            </p>

            <ol className="list-decimal pl-5 space-y-3.5 text-slate-700 leading-relaxed text-sm sm:text-base">
              <li>
                <strong>Check the receiving authority&apos;s instructions.</strong> Your UAE employer, university, licensing regulator, immigration authority, bank, court or other recipient decides what document, language and authentication evidence it needs.
              </li>
              <li>
                <strong>Complete the relevant Pakistani verification.</strong> University degrees and transcripts may require the applicable HEC process; secondary/higher-secondary board certificates generally follow IBCC requirements; civil, legal and commercial documents have their own issuing-authority requirements.
              </li>
              <li>
                <strong>Complete Pakistan MOFA&apos;s General Attestation process</strong>, when required for that document. Pakistan MOFA&apos;s official destination directory categorizes the UAE under the <em>general attestation</em> route. Follow the current official portal instructions and any appointment or original-document step.
              </li>
              <li>
                <strong>
                  Apply for the UAE attestation through{" "}
                  <a
                    href="https://www.mofa.gov.ae/en/Services/Attestation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
                  >
                    UAE MoFA&apos;s official website
                  </a>
                </strong>
                . Sign in with UAE Pass, select the attestation service and Pakistan as the issuing country, complete the document details and pay the official charges shown for your application.
              </li>
              <li>
                <strong>Arrange collection of the physical original.</strong> The UAE missions&apos; digital workflow still requires an original physical document. A MoFA-approved service provider arranges collection; follow the courier&apos;s specific instructions and retain the tracking information.
              </li>
              <li>
                <strong>Receive the UAE-attested electronic document</strong>, bearing the applicable UAE mission and UAE MoFA attestations, and the returned original by courier. The official UAE verification service allows checking the attestation reference and issue date.
              </li>
            </ol>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              This is not a universal shortcut for every type of record. Some commercial documents use a different submission system; an institution may request additional translation, verification or professional-recognition steps. Always follow the current application and recipient instructions.
            </p>

            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 text-xs sm:text-sm text-slate-800 leading-relaxed">
              <strong className="text-emerald-950">Official process: </strong>
              <a
                href="https://www.mofa.gov.ae/en/Missions/Islamabad/Services/Services-for-Individuals/Attestation-Information"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-800 hover:text-emerald-950 underline font-semibold"
              >
                UAE Embassy Islamabad — attestation information
              </a>{" "}
              ·{" "}
              <a
                href="https://www.mofa.gov.ae/en/Missions/Karachi-Pakistan/Services/Services-for-Individuals/Attestation-Information"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-800 hover:text-emerald-950 underline font-semibold"
              >
                UAE Consulate Karachi — attestation information
              </a>{" "}
              ·{" "}
              <a
                href="https://attestation.mofa.gov.pk/countries"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-800 hover:text-emerald-950 underline font-semibold"
              >
                Pakistan MOFA destination directory
              </a>
            </div>
          </section>

          {/* Section 2: UAE Embassy vs UAE MoFA */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              UAE Embassy attestation versus UAE MoFA attestation: do I need both?
            </h2>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              The <strong>UAE Embassy or Consulate in Pakistan</strong> and the{" "}
              <strong>UAE Ministry of Foreign Affairs in the UAE</strong> are distinct authorities. Previously, explanations often presented their attestations as separate in-person steps. The official Pakistan mission pages now describe{" "}
              <strong>one online application that covers both UAE attestations</strong> for eligible Pakistan-issued records. This reduces duplicate applications; it does not remove Pakistan-side verification or the courier handling of originals.
            </p>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              If you encounter an older checklist saying <em>HEC → Pakistan MOFA → UAE Embassy → UAE MoFA</em>, interpret it as the underlying <strong>authority chain</strong>, not necessarily four separate applications or visits. Confirm the actual service route on the UAE MoFA platform. &lsquo;MOFAIC&rsquo; is an older label that some applicants still use when referring to UAE foreign-affairs attestation.
            </p>
          </section>

          {/* Section 3: Which Pakistani Documents Can Be Prepared */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              Which Pakistani documents can be prepared for UAE use?
            </h2>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="p-3.5 sm:p-4 font-bold w-1/4">
                      Document
                    </th>
                    <th scope="col" className="p-3.5 sm:p-4 font-bold w-1/3">
                      Common Pakistan-side check
                    </th>
                    <th scope="col" className="p-3.5 sm:p-4 font-bold">
                      Translation question to ask
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                  {documentRows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 1 ? "bg-slate-50/70" : "bg-white"}>
                      <td className="p-3.5 sm:p-4 font-bold text-slate-900 align-top">
                        {row.document}
                      </td>
                      <td className="p-3.5 sm:p-4 align-top leading-relaxed">{row.check}</td>
                      <td className="p-3.5 sm:p-4 align-top leading-relaxed">{row.question}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <p>
                <strong>Important:</strong> A university transcript and degree may be assessed as separate records. Commercial invoices and certificates of origin should not be routed through the regular personal-document service: the UAE missions direct them to <strong>eDAS 2.0</strong>. The specific UAE application will determine the category and current fees.
              </p>
            </div>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              For academic records, see{" "}
              <Link
                href="/services/translation/academic-degree-transcript"
                className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
              >
                Degree and transcript translation
              </Link>
              ,{" "}
              <Link
                href="/guides/hec-online-degree-attestation"
                className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
              >
                HEC online degree attestation
              </Link>{" "}
              and the{" "}
              <a
                href="https://ibcc.edu.pk/attestation/requirements-for-attestation/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
              >
                IBCC official requirements
              </a>
              . For family records, see{" "}
              <Link
                href="/services/translation/nikah-nama-marriage-certificate"
                className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
              >
                Nikah Nama and MRC translation
              </Link>{" "}
              and{" "}
              <Link
                href="/services/translation/birth-certificate-translation"
                className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
              >
                Birth certificate / FRC / CRC translation
              </Link>
              .
            </p>
          </section>

          {/* Section 4: Apostille for UAE */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              Do I need an apostille for the UAE?
            </h2>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              <strong>Do not assume a Pakistan MOFA apostille replaces the UAE legalization process.</strong> Pakistan MOFA&apos;s destination directory identifies the UAE for <strong>General Attestation</strong>, rather than the standard apostille-only pathway. A document prepared for Saudi Arabia, Italy or another destination may follow a different international authentication route. Check the country and the receiving authority before spending money on the wrong type of authentication.
            </p>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              For a country-by-country explanation, read our{" "}
              <Link
                href="/guides/pakistan-apostille-country-list"
                className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
              >
                Pakistan apostille destination guide
              </Link>{" "}
              and{" "}
              <Link
                href="/guides/certified-translation-vs-apostille-pakistan"
                className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
              >
                Apostille vs general attestation comparison
              </Link>
              .
            </p>
          </section>

          {/* Section 5: Arabic Translation for UAE */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              Is Arabic translation required for UAE attestation?
            </h2>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              <strong>Not every UAE-bound document requires Arabic translation.</strong> UAE MoFA&apos;s published conditions generally refer to documents in <strong>Arabic or English</strong>, or accompanied by a <strong>legally certified translation</strong> where necessary. If the original is already in an accepted language, translating it solely because it is going to the UAE may be unnecessary. A UAE employer, court, licensing body, university or regulator can nevertheless have its own language requirements.
            </p>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              There is also a significant distinction between{" "}
              <strong>document translation prepared in Pakistan</strong> and{" "}
              <strong>legal translation accepted for use in UAE courts or official legal proceedings</strong>. UAE rules regulate the practice of legal translation and acceptance of translated legal instruments. An ordinary Pakistan-issued translation or agency stamp{" "}
              <strong>
                must not be represented as automatically accepted by UAE courts or the UAE Ministry of Justice
              </strong>
              . Before commissioning a translation for court or notarial use, verify whether the receiving body requires a UAE-registered translator or translation house.
            </p>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              If an applicant needs Arabic text for a preliminary review, application or non-court recipient, we can discuss the text, formatting and intended use. We only confirm the deliverable we can actually provide; we cannot certify another authority&apos;s acceptance policy.
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong className="text-slate-900">Further reading: </strong>
              <a
                href="https://www.mofa.gov.ae/en/Services/Attestation"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
              >
                UAE MoFA attestation conditions
              </a>{" "}
              ·{" "}
              <a
                href="https://uaelegislation.gov.ae/en/legislations/1568"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
              >
                UAE government legal translation framework
              </a>{" "}
              ·{" "}
              <Link
                href="/services/translation/arabic-translation"
                className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
              >
                Arabic translation services
              </Link>
            </div>
          </section>

          {/* Section 6: Translation Before or After Attestation */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              Should translation happen before or after attestation?
            </h2>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              There is <strong>no single reliable rule for every destination authority and document class</strong>. Start by asking the receiving institution two questions: <strong>(1)</strong> Does it want the original attested first, and <strong>(2)</strong> must the translation include the attestation or be completed by a specific licensed translator?
            </p>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              For example, if your employer needs a translated degree together with its final attestation, making a final certified translation before the relevant stamps or digital attestation is complete may mean repeating work. Conversely, if the government application itself requires a translation at the beginning, that translation must meet the submission specifications. Request the institution&apos;s written checklist and follow the exact sequence it specifies.
            </p>
          </section>

          {/* Section 7: Cost */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              How much does UAE document attestation and translation cost?
            </h2>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              <strong>
                Government attestation, document verification, translation and courier delivery are separate potential charges.
              </strong>{" "}
              UAE MoFA fees are determined by the application and document category and should be checked on the official service at the time of payment. Pakistan MOFA/HEC/IBCC charges are set by their respective authorities.
            </p>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              LISAN.PK&apos;s{" "}
              <Link
                href="/pricing"
                className="text-emerald-700 hover:text-emerald-800 underline font-semibold"
              >
                published translation pricing
              </Link>{" "}
              explains its standard categories and quotation-based specialist work. We do <strong>not</strong> quote a single all-inclusive UAE attestation price without checking document type, page count, languages, required certifications, courier arrangements and the current government route. You can complete the official government application directly without purchasing a translation from us.
            </p>
          </section>

          {/* Section 8: What Can LISAN.PK Help With */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              What can LISAN.PK help with?
            </h2>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              We provide <strong>translation and document-preparation support</strong>, scoped to the actual request:
            </p>

            <ul className="space-y-3 text-slate-700 leading-relaxed text-sm sm:text-base">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Check the supplied document for readable names, dates, seals, handwritten entries, page completeness and terminology that affects a translation.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Discuss Urdu-to-English, Urdu-to-Arabic or English-to-Arabic translation needs depending on the receiving authority&apos;s written requirements and the language service we can confirm for the case.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Prepare a quotation specifying the document, language direction, certification format, delivery method and any additional work separately.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Explain where to find the relevant official Pakistan MOFA, HEC, IBCC and UAE MoFA instructions, without presenting ourselves as an official government agent.
                </span>
              </li>
            </ul>

            <p className="text-slate-700 leading-relaxed text-sm sm:text-base p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <strong>We do not</strong> issue UAE MoFA or Embassy attestations, government apostilles, HEC/IBCC verifications or guaranteed immigration, university, employment or court decisions. Physical document collection and third-party coordination are not included unless confirmed separately in writing.
            </p>

            {/* CTA Sub-section */}
            <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-lg space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-white">
                Request a document-specific quotation
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Send us{" "}
                <strong className="text-white">
                  the type of document, its original language, destination/receiving UAE authority, desired language and deadline
                </strong>
                . Only share personal document images after you are comfortable with the chosen contact method; do not send passwords or portal login codes. If the receiving authority has given you a checklist, include its relevant wording.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/contact">
                  <Button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-11 px-6 rounded-xl text-sm">
                    Contact LISAN.PK
                  </Button>
                </Link>
                <Link
                  href="/pricing"
                  className="text-xs sm:text-sm font-semibold text-emerald-300 hover:text-emerald-200 underline underline-offset-4 px-2 py-2"
                >
                  Translation price guide
                </Link>
                <span className="text-slate-600">·</span>
                <Link
                  href="/services/translation/academic-degree-transcript"
                  className="text-xs sm:text-sm font-semibold text-emerald-300 hover:text-emerald-200 underline underline-offset-4 px-2 py-2"
                >
                  Academic degree translation
                </Link>
              </div>
            </div>
          </section>

          {/* Section 9: Frequently Asked Questions */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-emerald-700 shrink-0" />
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
                Frequently asked questions
              </h2>
            </div>

            <div className="space-y-4">
              {uaeFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2"
                >
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-serif">
                    {faq.q}
                  </h3>
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 10: Official Sources and Last Review */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-emerald-700 shrink-0" />
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-slate-900">
                Official sources and last review
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong>Last reviewed: 24 December 2026.</strong> Procedures, accepted documents, fees and service-provider availability can change. Use the current authoritative pages below before paying or sending original documents:
            </p>

            <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <li>
                <strong>UAE MoFA — Embassy of the UAE in Islamabad, Attestation Information:</strong>{" "}
                <a
                  href="https://www.mofa.gov.ae/en/Missions/Islamabad/Services/Services-for-Individuals/Attestation-Information"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 underline break-all"
                >
                  https://www.mofa.gov.ae/en/Missions/Islamabad/Services/Services-for-Individuals/Attestation-Information
                </a>
              </li>
              <li>
                <strong>UAE MoFA — Consulate General in Karachi, Attestation Information:</strong>{" "}
                <a
                  href="https://www.mofa.gov.ae/en/Missions/Karachi-Pakistan/Services/Services-for-Individuals/Attestation-Information"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 underline break-all"
                >
                  https://www.mofa.gov.ae/en/Missions/Karachi-Pakistan/Services/Services-for-Individuals/Attestation-Information
                </a>
              </li>
              <li>
                <strong>UAE MoFA — Attestation of Official Documents and Certificates:</strong>{" "}
                <a
                  href="https://www.mofa.gov.ae/en/Services/Attestation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 underline break-all"
                >
                  https://www.mofa.gov.ae/en/Services/Attestation
                </a>
              </li>
              <li>
                <strong>Pakistan MOFA — Country Directory:</strong>{" "}
                <a
                  href="https://attestation.mofa.gov.pk/countries"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 underline break-all"
                >
                  https://attestation.mofa.gov.pk/countries
                </a>
              </li>
              <li>
                <strong>Pakistan MOFA — General Attestation Checklist:</strong>{" "}
                <a
                  href="https://attestation.mofa.gov.pk/general-checklist"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 underline break-all"
                >
                  https://attestation.mofa.gov.pk/general-checklist
                </a>
              </li>
              <li>
                <strong>Pakistan MOFA — Consular Services and digital e-Certificate update:</strong>{" "}
                <a
                  href="https://mofa.gov.pk/consular-service-attestation-of-documents"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 underline break-all"
                >
                  https://mofa.gov.pk/consular-service-attestation-of-documents
                </a>
              </li>
              <li>
                <strong>HEC — Degree Attestation:</strong>{" "}
                <a
                  href="https://www.hec.gov.pk/english/services/students/DAS/Pages/Degree-Attestation.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 underline break-all"
                >
                  https://www.hec.gov.pk/english/services/students/DAS/Pages/Degree-Attestation.aspx
                </a>
              </li>
              <li>
                <strong>IBCC — Attestation requirements:</strong>{" "}
                <a
                  href="https://ibcc.edu.pk/attestation/requirements-for-attestation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 underline break-all"
                >
                  https://ibcc.edu.pk/attestation/requirements-for-attestation/
                </a>
              </li>
              <li>
                <strong>
                  United Arab Emirates legislation — Federal Decree-Law regulating the translation profession:
                </strong>{" "}
                <a
                  href="https://uaelegislation.gov.ae/en/legislations/1568"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 underline break-all"
                >
                  https://uaelegislation.gov.ae/en/legislations/1568
                </a>
              </li>
            </ol>
          </section>
        </article>
      </div>
    </main>
  )
}

import { Metadata } from 'next'
import { PageHero } from "@/components/ui/PageHeader"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ApprovedSectionBlock } from "@/components/seo/ApprovedSectionBlock"

const serviceData = {
    "arabic-translation": {
        title: "Certified Arabic Translation Services in Pakistan | Lisan.pk",
        h1: "Official Arabic Translation & Attestation Support",
        description: "Professional Arabic translation for Saudi & Gulf visas. MOFA & embassy certified translation services in Lahore, Karachi & Islamabad.",
        content: "Lisan.pk provides certified Arabic translation services across Pakistan for legal, academic, commercial, and personal records. Our Arabic translations are formatted with signed accuracy declarations tailored to the stated documentation instructions of universities, employers, and receiving authorities.",
        features: ["Signed Accuracy Certificate", "MOFA Preparation Guidance", "MA Arabic Review", "Digital & Courier Delivery"],
        checklist: ["Original English/Urdu Document", "Passport Copy for name spellings", "CNIC Copy"],
        faqs: [
            { q: "Is this translation valid for Saudi work visas?", a: "Certified Arabic translations include a signed accuracy declaration, stamp, and contact details. Always confirm destination-specific attestation, apostille, or notarization rules with your employer or visa authority." },
            { q: "How long does the attestation process take?", a: "Processing timelines vary by authority and document type (HEC, MOFA apostille, or consular legalization where required). LISAN.PK provides translation and document preparation assistance." }
        ]
    },
    "english-translation": {
        title: "Certified English Translation Services in Pakistan | Lisan.pk",
        h1: "Official English Translation with Accuracy Certificate",
        description: "Certified Urdu to English translation for immigration, UKVI, USCIS, and global visas. High accuracy and certified embassy-standard translation.",
        content: "Whether you need English translation for a birth certificate, marriage certificate, or academic transcripts for immigration or study abroad, our certified English translations are prepared with signed accuracy declarations aligned to the published translation guidelines of receiving authorities such as UKVI, USCIS, and IRCC. Confirm any country-specific notarization or sworn-translator rules directly with the destination body.",
        features: ["UKVI & USCIS Format Ready", "Certificate of Accuracy", "Fast Turnaround", "Qualified Linguists"],
        checklist: ["Original Document", "Passport copies for verification", "Recipient country guidelines"],
        faqs: [
            { q: "Is this translation valid for UK and Canada immigration?", a: "Yes, our certified translations are accompanied by an official 'Certificate of Accuracy' containing our registry details, which meets the published translation criteria of UKVI, USCIS, and IRCC." },
            { q: "Do you offer express delivery?", a: "Yes, we provide 12-hour express delivery for urgent immigration deadlines." }
        ]
    },
    "degree-translation": {
        title: "Certified Academic Degree & Transcript Translation | Lisan.pk",
        h1: "Professional Degree Translation for WES, HEC & Gulf Visas",
        description: "Official translation services for degrees, transcripts, and diplomas. Certified for WES evaluation, HEC compliance, and embassy attestation.",
        content: "Your educational degrees and transcripts require accurate representation of course titles, grades, and institutional seals. Lisan.pk provides academic translation services in Arabic, English, and Turkish formatted to match the stated documentation checklists of universities, evaluation bodies (such as WES or IQAS), and attestation portals. Always confirm whether your destination requires HEC/IBCC authentication or apostille separately.",
        features: ["WES & IQAS Friendly", "HEC Attestation Ready", "Subject Matter Experts", "Dual Language Drafts"],
        checklist: ["Original HEC Attested Degree", "Complete Transcript/Marksheet", "Passport copy for spelling match"],
        faqs: [
            { q: "Do you translate transcripts for WES?", a: "Yes, we format our academic translations precisely to match WES and IQAS checklist guidelines for verification." },
            { q: "Is the price calculated per page or per document?", a: "Standard academic degrees are priced per document, while complex transcripts are calculated based on the number of pages/entries." }
        ]
    },
    "legal-translation": {
        title: "Certified Legal Translation Services Pakistan | Lisan.pk",
        h1: "Certified Legal Translation | Contracts, Power of Attorney & Court Docs",
        description: "Professional legal translation services in Pakistan for contracts, court documents, and affidavits with signed accuracy declarations.",
        content: "Legal documentation requires careful terminology and attention to detail. Lisan.pk offers certified legal translation services for partnership deeds, lease agreements, powers of attorney, birth/marriage certificates, and judicial records, accompanied by a signed accuracy statement. Confirm any court-specific notarization or authentication requirements with the receiving body.",
        features: ["Certified Legal Translators", "Legal Terminology Experts", "Strict Confidentiality", "Notarization Guidance"],
        checklist: ["Original Legal Agreement/Document", "Identities of contracting parties", "Authorized signatory details"],
        faqs: [
            { q: "Are your translations accepted in local courts?", a: "Our certified translations include a signed accuracy statement, stamp, and contact details. Court admissibility and any notarization or sworn-translator rules depend on the specific court or jurisdiction." },
            { q: "Can you translate complex legal deeds into Arabic?", a: "Yes, our legal translation team handles Arabic commercial and civil legal terminology for GCC and international document submissions." }
        ]
    },
    "certified-translation": {
        title: "Certified Document Translation Services Pakistan | Lisan.pk",
        h1: "Official Certified Translation | Embassy-Standard Format",
        description: "Certified translation of personal and commercial documents. Accompanied by a Certificate of Accuracy, stamps, and official registry details.",
        content: "A certified translation consists of the translated text accompanied by a signed Certificate of Accuracy stating completeness, accuracy, and translator contact details. Requirements for certification, notarization, sworn status, or apostille vary by destination country and receiving institution — always confirm the recipient's written instructions before ordering.",
        features: ["Certificate of Accuracy", "Authority-Aligned Formatting", "Express Options Available", "Digital & Courier Delivery"],
        checklist: ["Clear photo or scan of documents", "Correct spellings of names", "Specific embassy requirements"],
        faqs: [
            { q: "What makes a translation 'certified'?", a: "A certified translation must include a formal signed declaration by Lisan.pk stating that the translation is a true and accurate rendering of the source document, along with our stamp and contact details." },
            { q: "Do you deliver physical hard copies?", a: "Yes, we provide high-resolution digital scans via email/WhatsApp and send the physical stamped hard copies via TCS or Leopard courier anywhere in Pakistan." }
        ]
    },
    "academic-degree-transcript": {
        title: "Degree & Transcript Translation Pakistan | Lisan.pk",
        h1: "Professional Academic Translation for Degrees & Transcripts",
        description: "Professional Arabic and English translation for degrees and transcripts. HEC and MOFA compliant. Trusted for Saudi, UAE & global university admissions.",
        content: "Your academic future depends on the accurate representation of your hard-earned qualifications. We professionally translate Pakistani academic degrees, diplomas, and comprehensive transcripts into Arabic for Gulf countries (Saudi Arabia, UAE, Qatar) and English for Western universities and evaluation bodies. Our expert academic translators understand complex grading systems, credit hours, and specialized subject terminologies across medical, engineering, and arts disciplines.",
        features: ["Technical Academic Terminology", "HEC & MOFA Compliance", "WES/IQAS Friendly Formats", "Complex Transcript Formatting", "Course Title Accuracy"],
        checklist: ["HEC Attested Original Degree", "Complete Marksheet/Transcript", "Passport for exact name matching", "Target University Guidelines"],
        faqs: [
            { q: "Do you provide translation formatted for WES evaluation?", a: "Yes, our academic translations are specifically structured and formatted to meet the strict requirements of WES, IQAS, and other international credential evaluation bodies." },
            { q: "Can you help with the HEC attestation process too?", a: "Yes, we provide comprehensive consultancy and logistics support for the entire HEC and MOFA verification process prior to translation." },
            { q: "How do you handle specific technical course names?", a: "We utilize field-specific glossaries to ensure that technical, medical, and engineering course titles are translated to their exact international equivalents." }
        ]
    },
    "police-character-certificate": {
        title: "Police Character Certificate Translation | Lisan.pk",
        h1: "Certified Police Character Certificate Translation",
        description: "Official Arabic & English translation of Police Character Certificates. Required for Saudi, UAE, Qatar work visas, and global immigration.",
        content: "A Police Character Certificate (PCC) or Police Clearance Certificate is commonly requested for work visas, residency permits, and immigration applications. We provide certified translations of Pakistani PCCs into English or Arabic with signed accuracy declarations, preserving all official numbers, dates, and issuing-authority seals. Because apostille, MOFA attestation, and destination translation rules differ by country, confirm your receiving authority's checklist before ordering.",
        features: ["Visa-Ready Formatting", "Fast Turnaround", "Accurate Legal Terminology", "Accurate Police Terminology", "Matches Original Layout"],
        checklist: ["Original Police Character Certificate", "Passport copy for name matching", "CNIC copy", "Purpose of translation (Country/Visa type)"],
        faqs: [
            { q: "Is this translation valid for Saudi work visas?", a: "Our certified translations include a signed accuracy statement and stamp. Confirm with your sponsor, visa center, or destination authority whether MOFA apostille or additional authentication is also required for your visa category." },
            { q: "Do you translate handwritten or regional police certificates?", a: "Yes, we translate police certificates issued by district, city, or regional police offices across Pakistan, whether printed or handwritten." },
            { q: "Does the translation need to be attested by MOFA?", a: "Authentication sequence depends on the destination country and whether the Hague Apostille Convention applies bilaterally. Confirm the exact order with the receiving authority and Pakistan MOFA before paying for extra steps." }
        ]
    },
    "divorce-certificate-translation": {
        title: "Certified Divorce Certificate Translation | Lisan.pk",
        h1: "Certified Divorce Certificate & Legal Deeds Translation",
        description: "Certified translation of divorce certificates, Khula decrees, and effectiveness certificates for official record updates and immigration.",
        content: "When updating marital status for immigration, legal records, or remarriage abroad, a certified translation of your Divorce Certificate (Talaq Nama), Khula court decree, Union Council effectiveness certificate, or NADRA divorce registration certificate may be required. We translate judicial and civil terminology accurately with a signed accuracy statement. Final acceptance and whether additional registration or apostille steps are required depend on the receiving authority.",
        features: ["Legal Terminology Experts", "NADRA & Court Format Matching", "Signed Accuracy Declaration", "Absolute Confidentiality", "Certified Translators"],
        checklist: ["Original Divorce Certificate / Court Order", "Passport copies of the applicant", "CNIC copies for verification"],
        faqs: [
            { q: "Is the translation of a local Union Council certificate accepted abroad?", a: "Receiving authorities differ on whether they require a NADRA Divorce Registration Certificate, Union Council effectiveness certificate, or court decree. Confirm which record your authority requires before submitting." },
            { q: "Can you translate detailed family court judgments?", a: "Yes, our legal department specializes in translating lengthy court verdicts and arbitration council proceedings into English or Arabic." },
            { q: "Do you keep legal documents confidential?", a: "Absolutely. We maintain strict privacy and data protection protocols for all sensitive legal and family documents." }
        ]
    },
    "medical-report-translation": {
        title: "Certified Medical Report Translation | Lisan.pk",
        h1: "Precise Medical Report & Fitness Certificate Translation",
        description: "Professional medical translation for overseas treatment, insurance claims, and fitness certificates. Accurate medical terminology guaranteed.",
        content: "Medical translation leaves no room for error. Whether you are traveling abroad for specialized medical treatment, submitting fitness certificates for a work visa, or filing international health insurance claims, accurate translation is vital. Lisan.pk provides specialized medical translation services for lab reports, doctor’s prescriptions, surgical records, and GAMCA medical fitness certificates. Our translators possess extensive knowledge of complex anatomical, pharmacological, and clinical terminologies.",
        features: ["Clinical Terminology Experts", "GAMCA Certificate Translation", "High Precision & Accuracy", "Accepted by Foreign Hospitals", "Confidential Processing"],
        checklist: ["Clear scan of Medical Reports/Lab Results", "Doctor's notes or prescriptions", "Passport copy of the patient"],
        faqs: [
            { q: "Can you translate handwritten doctor prescriptions?", a: "Yes, our specialized medical linguists are experienced in deciphering medical shorthand and handwritten clinical notes." },
            { q: "Are your translations accepted by international health insurance companies?", a: "Yes, our certified medical translations are widely accepted by global health insurance providers for claims processing." },
            { q: "Do you translate GAMCA medical fitness reports for Gulf visas?", a: "Yes, we regularly translate GAMCA and other official medical fitness certificates required for Saudi, UAE, and Oman work visas." }
        ]
    },
    "legal-document-translation": {
        title: "Certified Legal Document Translation | Lisan.pk",
        h1: "Certified Legal Translation for Court Cases & Affidavits",
        description: "Professional certified translation for court judgments, power of attorney, affidavits, and legal agreements.",
        content: "Legal proceedings and international transactions require carefully translated documents. Lisan.pk provides certified translations with signed accuracy declarations for Power of Attorney, Affidavits, Court Judgments, FIRs, Corporate Agreements, and Partnership Deeds. Final admissibility and any notarization or legalisation steps depend on the receiving court or authority.",
        features: ["Certified Legal Translators", "Court Judgment Specialists", "Notarization Guidance", "Corporate Law Expertise", "Strict Confidentiality"],
        checklist: ["Original Legal Document / Court Order", "ID copies of involved parties", "Signatory verification details"],
        faqs: [
            { q: "Are your translations admissible in international courts?", a: "Our certified translations include a signed accuracy declaration and translator contact details. Because Pakistan does not have a sworn-translator licensing regime, check whether a foreign court requires local sworn translation, notarization, or apostille." },
            { q: "Do you translate FIRs (First Information Reports)?", a: "Yes, we translate FIRs and police reports accurately for legal review, immigration filings, or international inquiries." },
            { q: "Can you translate a Power of Attorney for use in Dubai or Saudi Arabia?", a: "Yes. We provide certified Arabic translations of Power of Attorney documents. Confirm personal-attendance, notarization, MOFA, and consular legalization rules with the destination authority before executing a POA." }
        ]
    },
    "bank-statement-translation": {
        title: "Bank Statement & Financial Translation | Lisan.pk",
        h1: "Certified Financial Translation for Bank Statements & Tax Returns",
        description: "Official translation of bank statements, salary slips, and financial documents. Essential for visa applications and international business.",
        content: "Financial transparency is critical for successful visa applications, international student admissions, and cross-border business. We provide certified translation services for Bank Statements, Salary Slips, Tax Returns (FBR documents), Audit Reports, and Financial Statements. We ensure that numerical data is impeccably transferred and financial terminologies are localized to meet the strict assessment criteria of visa officers, foreign universities, and international investors.",
        features: ["Error-Free Numerical Data", "FBR Tax Document Experts", "Visa Financial Proofs", "Confidential Data Handling", "Corporate Audit Formats"],
        checklist: ["Original Bank Statement/Tax Document", "Passport of Account Holder", "Target Currency/Formatting requirements (if any)"],
        faqs: [
            { q: "Will the translation retain the table format of my bank statement?", a: "Yes, our desktop publishing team ensures the translated document mirrors the exact tabular format and layout of the original statement." },
            { q: "Do you translate FBR tax returns for UK/US visas?", a: "Yes, we translate and certify FBR wealth statements, tax returns, and NTN certificates for global visa applications." },
            { q: "How do you ensure the privacy of my financial data?", a: "We employ strict non-disclosure agreements (NDAs) and secure data handling procedures to protect your sensitive financial information." }
        ]
    },
    "cnic-id-card-translation": {
        title: "CNIC & ID Card Translation Services | Lisan.pk",
        h1: "Certified Translation for CNIC & National ID Cards",
        description: "Certified translation of Pakistani CNIC and ID cards for official identification, visa applications, and foreign registrations.",
        content: "Your Computerized National Identity Card (CNIC) is your primary proof of citizenship. For international use, such as opening a bank account abroad, registering for foreign services, or processing specific visa categories, a certified translation of an Urdu-only CNIC is often required. We provide exact, certified translations of standard CNICs into English or Arabic, ensuring all identity details, addresses, and registration numbers are flawlessly documented for foreign authorities.",
        features: ["Standardized ID Formatting", "Quick Processing Time", "Embassy & Bank Accepted", "Precise Address Translation", "Digital & Hard Copies"],
        checklist: ["Clear scan of Front and Back of CNIC", "Passport copy (to confirm name spellings)"],
        faqs: [
            { q: "Do I need to translate my CNIC if I have a Smart Card (SNIC)?", a: "Smart Cards (SNIC) are usually bilingual (English/Urdu). However, if a foreign authority strictly requests an Arabic translation for the Gulf, or if you hold an old Urdu-only CNIC, translation is necessary." },
            { q: "Is the translation valid for opening a bank account overseas?", a: "Yes, our certified translations are accepted by international banks as valid proof of national identity." },
            { q: "How long does a CNIC translation take?", a: "We process standard ID document translations very quickly, often within a few hours." }
        ]
    },
    "business-document-translation": {
        title: "Corporate & Business Document Translation | Lisan.pk",
        h1: "Professional Business Translation for Corporate Documents",
        description: "Certified translation of articles of association, company profiles, SECP documents, and commercial contracts for international business.",
        content: "Expanding your business globally requires seamless communication and legally compliant documentation. We offer specialized B2B translation services for corporate clients. Our expertise covers Articles of Association, SECP Incorporation Certificates, Company Profiles, Business Plans, Commercial Contracts, and Marketing Materials. We ensure your corporate identity and legal obligations are perfectly articulated in English, Arabic, or Turkish, facilitating smooth international trade, joint ventures, and foreign branch registrations.",
        features: ["SECP Document Experts", "Corporate Terminology", "B2B Commercial Contracts", "Brand Voice Preservation", "Bulk Document Discounts"],
        checklist: ["Original Corporate Documents", "Authorized Signatory IDs", "Company Letterhead (if applicable)", "Specific industry glossaries (if available)"],
        faqs: [
            { q: "Do you translate company registration documents for opening a branch in Dubai or Saudi Arabia?", a: "Yes, we specialize in translating SECP certificates and corporate memorandums into MOFA-certified Arabic for GCC business registrations." },
            { q: "Can you handle large volumes of corporate translation?", a: "Absolutely. We have dedicated teams for enterprise clients to handle bulk documentation within tight corporate deadlines." },
            { q: "Do you translate technical business proposals?", a: "Yes, we assign subject-matter experts to translate technical proposals, ensuring industry-specific jargon is accurately localized." }
        ]
    },
    "experience-certificate-translation": {
        title: "Experience Certificate & Employment Translation | Lisan.pk",
        h1: "Certified Translation for Experience & Employment Certificates",
        description: "Official translation of professional experience letters and employment certificates for overseas work visas and skilled immigration.",
        content: "Validating your professional background is essential for skilled immigration pathways, overseas job applications, and professional licensing abroad. We provide certified translations of Experience Certificates, Employment Letters, Reference Letters, and Professional Licenses. Our translators accurately convey your job titles, responsibilities, and industry-specific skills into the target language, ensuring your professional profile aligns with international standards and passes strict employer or immigration background checks.",
        features: ["Professional Job Title Accuracy", "Skilled Immigration Ready", "Industry-Specific Jargon", "Verified Agency Stamp", "Fast Turnaround"],
        checklist: ["Original Experience/Employment Letter", "Passport copy", "Detailed Resume/CV (for context on complex technical roles)"],
        faqs: [
            { q: "Will this translation be accepted for Canadian Express Entry or Australian PR?", a: "Yes, our certified translations meet the rigorous documentation standards set by IRCC (Canada) and the Department of Home Affairs (Australia) for skilled migration." },
            { q: "How do you translate highly specific technical job roles?", a: "We consult industry glossaries and, when necessary, cross-reference with your provided CV to ensure the translated job title perfectly matches the intended international equivalent." },
            { q: "Can you translate employment contracts for overseas jobs?", a: "Yes, we provide legally accurate translations of international employment contracts to ensure you fully understand your terms before signing." }
        ]
    },
    "saudi-scholarship-translation": {
        title: "Saudi Scholarship Document Translation | Lisan.pk",
        h1: "Certified Arabic Translation for Saudi University Scholarships",
        description: "Specialized Arabic translation for KSU, KAU, Madinah University, and fully funded Saudi scholarship applications.",
        content: "Applying for Saudi university scholarships requires careful document preparation aligned with your chosen university and program checklist. Lisan.pk offers optional certified Arabic and English translation support for King Saud University (KSU), King Abdulaziz University (KAU), Islamic University of Madinah, and other Saudi institutions when your portal specifically requests translation. Do not translate English documents into Arabic unless your chosen program requires it.",
        features: ["Program-Specific Formatting", "Document-Set Quotes", "Degrees, Transcripts & Civil Docs", "MA Arabic Review", "Optional Student Support"],
        checklist: ["Original Degrees & Transcripts", "Letters of Recommendation (if required)", "Police Character Certificate (if required)", "Medical Report (per visa/portal stage)", "Passport & CNIC"],
        faqs: [
            { q: "Do Saudi universities require Arabic translations for English documents?", a: "Not universally. Accepted document languages depend on the specific university, degree program, and application stage. Verify your program's exact instructions on Study in Saudi or the university portal before paying for translations." },
            { q: "Can you translate recommendation letters (Tazkiyah)?", a: "Yes, we perfectly translate academic reference letters and Islamic character recommendations (Tazkiyah) maintaining the respectful and formal tone required." },
            { q: "Do you offer a complete package for all scholarship documents?", a: "Yes, we offer discounted bundled translation packages for students translating their entire scholarship dossier." }
        ]
    },
    "iata-dts-umrah-travel-agency": {
        title: "IATA & DTS Certificate Arabic Translation for Umrah & Travel Agencies | Lisan.pk",
        h1: "IATA & DTS Certificate Arabic Translation Services for Umrah Companies & Travel Agencies in Pakistan",
        description: "Certified Arabic translation of IATA certificates, DTS documents, tourism licenses, and commercial paperwork for Umrah operators, Hajj companies, and Saudi-linked travel agencies across Pakistan.",
        content: "Umrah companies, Hajj operators, and travel agencies working with Saudi partners face strict documentation compliance requirements. Saudi authorities, tourism ministries, and B2B partners demand professionally translated Arabic versions of IATA certificates, DTS accreditation documents, company registration papers, tourism licenses, and commercial agreements. A single terminology error or formatting mistake can delay approvals, damage your credibility with Saudi partners, or halt your operations during peak Umrah and Hajj season. Lisan.pk provides specialized commercial Arabic translation built specifically for the travel and tourism industry — not generic translation, but Saudi travel documentation support with proper business terminology, official stamps, and urgent seasonal processing.",
        features: ["IATA & DTS Specialist", "Saudi Travel Compliance", "Urgent Seasonal Processing", "B2B Commercial Terminology", "Certified Stamp & Signature", "Nationwide Courier Delivery"],
        checklist: ["IATA Certificate or Membership Document", "DTS Accreditation Certificate", "Company Registration / NTN Certificate", "Tourism License from Ministry", "Partnership Agreements or Contracts", "Passport / CNIC of Authorized Signatory"],
        faqs: [
            { q: "Do you translate IATA certificates into Arabic?", a: "Yes. We provide certified Arabic translation of IATA membership certificates, accreditation letters, and related aviation/travel documentation with proper commercial terminology." },
            { q: "Can you handle urgent translation before Umrah season?", a: "Yes. We offer same-day and 24-hour priority processing for travel agencies facing seasonal deadlines, partner demands, or Saudi approval timelines." },
            { q: "Is machine translation acceptable for Saudi travel documents?", a: "No. Saudi authorities and B2B partners reject machine-translated commercial documents. All translations must use proper Arabic business and tourism terminology with certified stamps." },
            { q: "Do you translate DTS certificates for Saudi compliance?", a: "Yes. We translate DTS (Destination Tourism System) certificates, tourism operator licenses, and related accreditation documents into certified Arabic for Saudi regulatory compliance." },
            { q: "Can Umrah companies outside major cities use your services?", a: "Yes. We accept documents via WhatsApp and email from any city in Pakistan and provide certified translations with nationwide courier delivery." }
        ]
    },
}

interface PageProps {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params
    const data = serviceData[slug as keyof typeof serviceData]
    if (!data) return {}

    return {
        title: data.title.replace(' | Lisan.pk', ''),
        description: data.description,
        alternates: {
            canonical: `https://www.lisan.pk/services/translation/${slug}`,
        },
    }
}

const DEDICATED_TRANSLATION_SLUGS = new Set([
    "divorce-certificate-translation",
    "legal-document-translation",
    "iata-dts-umrah-travel-agency",
    "police-character-certificate",
])

export async function generateStaticParams() {
    return Object.keys(serviceData)
        .filter((slug) => !DEDICATED_TRANSLATION_SLUGS.has(slug))
        .map((slug) => ({
            slug: slug,
        }))
}

export default async function ServiceDetailPage({ params }: PageProps) {
    const { slug } = await params
    const data = serviceData[slug as keyof typeof serviceData]

    if (!data) {
        notFound()
    }

    return (
        <main className="min-h-screen bg-slate-50 font-sans">
            <PageHero
                title={data.title}
                description={data.description}
                breadcrumbs={[
                    { label: "Services", href: "/services" },
                    { label: "Translation", href: "/services/translation" },
                    { label: data.title }
                ]}
            />

            <section className="py-20 font-sans">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid md:grid-cols-3 gap-12">
                        {/* Main Content */}
                        <div className="md:col-span-2 space-y-12">
                            <div className="prose prose-slate max-w-none">
                                <h2 className="text-3xl font-extrabold text-slate-900 mb-6 font-serif">{data.h1}</h2>
                                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                                    {data.content}
                                </p>

                                <div className="grid sm:grid-cols-2 gap-6 mb-12">
                                    {data.features.map((f) => (
                                        <div key={f} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                                            <span className="text-emerald-600 font-extrabold select-none">✓</span>
                                            <span className="font-bold text-slate-700 text-sm">{f}</span>
                                        </div>
                                    ))}
                                </div>

                                <h2 className="text-2xl font-bold text-slate-900 mb-6 font-serif">Requirements Checklist</h2>
                                <ul className="space-y-4 mb-12">
                                    {data.checklist.map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-slate-600 text-sm font-medium">
                                            <span className="text-emerald-600 font-extrabold select-none">✓</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <h2 className="text-2xl font-bold text-slate-900 mb-6 font-serif">Why Certified Translation Matters</h2>
                                <p className="text-slate-600 mb-8 leading-relaxed text-sm">
                                    When submitting documents to foreign authorities, universities, or government portals, check whether a <strong>Certified Translation</strong> with a signed accuracy statement, notarization, or MOFA apostille is requested. Requirements vary by destination and authority, and final acceptance always rests with the receiving institution.
                                </p>

                                <h2 className="text-2xl font-bold text-slate-900 mb-8 font-serif">Frequently Asked Questions</h2>
                                <div className="space-y-4">
                                    {data.faqs.map((faq, idx) => (
                                        <div key={idx} className="p-6 bg-slate-100/50 rounded-2xl border border-slate-200 text-sm">
                                            <h4 className="font-bold text-slate-900 mb-2 font-serif">Q: {faq.q}</h4>
                                            <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {slug === "academic-degree-transcript" && (
                                <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl mb-8 font-sans space-y-2">
                                    <h3 className="text-lg font-bold text-emerald-950 font-serif">Attesting a Pakistani Degree for the UAE, HEC, or Canada (WES/ICAS/IQAS)?</h3>
                                    <p className="text-slate-700 text-sm leading-relaxed">
                                        Check official verification, credential evaluation, and destination legalization steps before ordering translation so you follow the sequence requested by your receiving authority:
                                    </p>
                                    <div className="flex flex-wrap gap-4 pt-1 text-xs font-bold">
                                        <Link href="/services/attestation/uae" className="text-emerald-800 hover:text-emerald-950 underline">
                                            UAE Embassy Attestation from Pakistan →
                                        </Link>
                                        <Link href="/guides/hec-online-degree-attestation" className="text-emerald-800 hover:text-emerald-950 underline">
                                            HEC Online Degree Attestation Guide →
                                        </Link>
                                        <Link href="/guides/wes-icas-iqas-pakistan-documents" className="text-emerald-800 hover:text-emerald-950 underline">
                                            WES, ICAS &amp; IQAS Pakistan Documents Guide →
                                        </Link>
                                    </div>
                                </div>
                            )}

                            {slug === "cnic-id-card-translation" && (
                                <ApprovedSectionBlock slug="day20-cnic-secondary" className="mb-8" />
                            )}
                            {slug === "bank-statement-translation" && (
                                <ApprovedSectionBlock slug="day20-bank-secondary" className="mb-8" />
                            )}
                            {slug === "business-document-translation" && (
                                <ApprovedSectionBlock slug="day22-business-secondary" className="mb-8" />
                            )}
                            {slug === "medical-report-translation" && (
                                <ApprovedSectionBlock slug="day23-medical-secondary" className="mb-8" />
                            )}

                            {slug === "urdu-to-english-translation" && (
                                <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-white p-8 rounded-3xl shadow-xl shadow-emerald-700/10 mb-8 font-sans">
                                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase bg-white/20 px-3 py-1 rounded-full text-white mb-4 inline-block border border-white/20 select-none">
                                        Highly Recommended Guide
                                    </span>
                                    <h3 className="text-2xl font-bold mb-3 font-serif">Comprehensive Urdu to English Translation Guide</h3>
                                    <p className="text-emerald-50 text-sm leading-relaxed mb-6 font-sans">
                                        Are you worried about name spelling mismatches, UKVI/USCIS guidelines, or embassy rejections? Read our expert, in-depth guide covering legal, immigration, and academic requirements across Pakistan.
                                    </p>
                                    <Link 
                                        href="/blog/urdu-to-english-translation-services-pakistan"
                                        className="inline-flex items-center justify-center px-6 py-3 bg-white text-emerald-800 rounded-full font-bold text-sm hover:bg-emerald-50 transition-colors shadow-md"
                                    >
                                        Read Guide & Avoid Rejections
                                    </Link>
                                </div>
                            )}

                            {/* Interlinking to Locations */}
                            <div className="bg-slate-50 p-8 rounded-3xl border border-emerald-100 font-sans">
                                <h3 className="text-xl font-bold text-slate-900 mb-4 font-serif">Availability in Major Cities</h3>
                                <p className="text-slate-600 mb-6 text-sm">
                                    We provide this specialized service across Pakistan. Click a city to learn about local pickup and delivery options:
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {['lahore', 'karachi', 'islamabad', 'faisalabad', 'multan', 'sialkot'].map(city => (
                                        <Link 
                                            key={city} 
                                            href={`/locations/${city}`}
                                            className="px-4 py-2 bg-white border border-emerald-100 text-emerald-800 rounded-full text-sm font-semibold hover:bg-emerald-600 hover:text-white transition-all capitalize"
                                        >
                                            {city}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6 font-sans">
                            <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 border-t-4 border-t-emerald-600 sticky top-24">
                                <h3 className="font-bold text-slate-900 mb-6 text-xl font-serif">Order Professional Translation</h3>
                                <div className="space-y-4">
                                    <Link href={`https://wa.me/923288155866?text=Hi%20Lisan.pk,%20I%20am%20interested%20in%20${data.title}%20translation%20services.`} target="_blank" className="block w-full">
                                        <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] h-14 text-lg font-bold text-white">
                                            WhatsApp Now
                                        </Button>
                                    </Link>
                                    <Link href="tel:+923288155866" className="block w-full">
                                        <Button variant="outline" className="w-full h-14 text-lg border-slate-200 font-bold">
                                            Direct Call
                                        </Button>
                                    </Link>
                                </div>
                                <div className="mt-8 pt-8 border-t border-slate-100 text-center font-sans">
                                    <p className="text-sm text-slate-500 italic mb-4">Reviewed and formatted to your receiving authority&apos;s stated translation guidelines.</p>
                                    <div className="flex justify-center gap-4">
                                        <div className="text-center">
                                            <div className="font-bold text-emerald-800">Verified</div>
                                            <div className="text-[10px] uppercase text-slate-400 font-bold">Accuracy Check</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="font-bold text-emerald-800">Certified</div>
                                            <div className="text-[10px] uppercase text-slate-400 font-bold">Standard</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

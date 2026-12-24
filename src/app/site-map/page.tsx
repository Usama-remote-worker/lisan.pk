import Link from 'next/link'
import { getSortedPostsData } from '@/lib/blog'
import { cities, services } from '@/data/location-services'
import { universities } from '@/data/scholarship-universities'
import { turkeyUniversities } from '@/data/turkey-universities'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Sitemap - All Services & Locations | Lisan.pk',
    description: 'Complete directory of Lisan.pk services, locations, scholarship guides, and Study in Turkey admissions across Pakistan.',
    alternates: {
        canonical: 'https://www.lisan.pk/site-map',
    },
}

export default async function SitemapPage() {
    const posts = await getSortedPostsData()

    const mainLinks = [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: '/about' },
        { name: 'Pricing & Translation Charges', href: '/pricing' },
        { name: 'Services', href: '/services' },
        { name: 'Official Guides Hub', href: '/guides' },
        { name: 'Blog & Guides', href: '/blog' },
        { name: 'Contact Support', href: '/contact' },
        { name: 'Saudi Scholarship Program Finder', href: '/saudi-scholarships/program-finder' },
        { name: 'Saudi Scholarship Consultancy', href: '/consultancy/saudi-scholarship' },
        { name: 'Study in Turkey Hub', href: '/study-in-turkey' },
    ]

    const serviceLinks = [
        { name: 'Translation Services', href: '/services/translation' },
        { name: 'MOFA Attestation', href: '/services/attestation' },
        { name: 'UAE Embassy Attestation from Pakistan', href: '/services/attestation/uae' },
        { name: 'Document Legalization', href: '/services/document' },
        { name: 'Nikah Nama Translation', href: '/services/translation/nikah-nama-marriage-certificate' },
        { name: 'Birth Certificate / FRC / CRC Translation', href: '/services/translation/birth-certificate-translation' },
        { name: 'Academic Degree/HEC Translation', href: '/services/translation/academic-degree-transcript' },
        { name: 'Property / Fard Document Translation', href: '/services/translation/property-document-translation' },
        { name: 'Police Character Certificate', href: '/services/translation/police-character-certificate' },
        { name: 'IATA & DTS Umrah Translation', href: '/services/translation/iata-dts-umrah-travel-agency' },
        { name: 'English to Arabic Translation', href: '/translation-english-to-arabic' },
        { name: 'Urdu to Arabic Translation', href: '/services/translation/urdu-to-arabic' },
        { name: 'Arabic to English Translation', href: '/services/translation/arabic-to-english' },
        { name: 'Arabic to Urdu Translation', href: '/services/translation/arabic-to-urdu' },
        { name: 'Urdu to English Translation', href: '/services/translation/urdu-to-english-translation' },
        { name: 'English & Turkish Translation Hub', href: '/services/translation/turkish-translation' },
        { name: 'Urdu to Turkish Translation', href: '/services/translation/urdu-to-turkish' },
        { name: 'UKVI Certified Translation', href: '/services/ukvi-certified-translation' },
        { name: 'IRCC Canada Immigration Translation', href: '/services/ircc-translation-canada' },
        { name: 'Divorce, Khula & Talaq Translation', href: '/services/translation/divorce-certificate-translation' },
        { name: 'Legal Document Translation (FIR, Court, POA)', href: '/services/translation/legal-document-translation' },
    ]

    const guideLinks = [
        { name: 'MOFA Online Attestation Guide (with Offices & Couriers)', href: '/guides/mofa-online-attestation' },
        { name: 'Saudi Family Visit Visa Documents From Pakistan', href: '/guides/saudi-family-visa-documents-pakistan' },
        { name: 'Germany Opportunity Card Documents From Pakistan', href: '/guides/germany-opportunity-card-documents-pakistan' },
        { name: 'WES, ICAS & IQAS Pakistan Credential Evaluation Guide', href: '/guides/wes-icas-iqas-pakistan-documents' },
        { name: 'Apostille in Pakistan Complete Guide', href: '/guides/apostille-pakistan' },
        { name: 'Pakistan Apostille Country List (HCCH Status)', href: '/guides/pakistan-apostille-country-list' },
        { name: 'Certified Translation vs Apostille in Pakistan', href: '/guides/certified-translation-vs-apostille-pakistan' },
        { name: 'HEC Online Degree Attestation Guide', href: '/guides/hec-online-degree-attestation' },
        { name: 'Certified Translation in Pakistan Explained', href: '/guides/certified-translation-pakistan-explained' },
        { name: 'Certificate of Translation Accuracy Sample', href: '/guides/certificate-of-accuracy-translation-sample' },
        { name: 'Study in Saudi Edit Application After Submission', href: '/guides/study-in-saudi-edit-application-after-submission' },
    ]

    const uscisLinks = [
        { name: 'USCIS Certified Translation (Pillar Page)', href: '/services/uscis-certified-translation' },
        { name: 'USCIS Translation Requirements', href: '/services/uscis-certified-translation/requirements' },
        { name: 'USCIS Birth Certificate Translation', href: '/services/uscis-certified-translation/birth-certificate' },
        { name: 'USCIS Marriage Certificate Translation', href: '/services/uscis-certified-translation/marriage-certificate' },
        { name: 'USCIS Academic Document Translation', href: '/services/uscis-certified-translation/academic-documents' },
        { name: 'USCIS Translation Cost & Pricing', href: '/services/uscis-certified-translation/cost' },
        { name: 'USCIS Translation FAQs', href: '/services/uscis-certified-translation/faq' },
    ]

    return (
        <main className="min-h-screen bg-slate-50 py-16 pt-32">
            <div className="container mx-auto px-4">
                <div className="max-w-5xl mx-auto">
                    <header className="mb-12">
                        <h1 className="text-4xl font-bold text-slate-900 mb-4 font-outfit">Sitemap</h1>
                        <p className="text-slate-600">A comprehensive directory of all pages on Lisan.pk</p>
                    </header>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {/* Main & Company */}
                        <section>
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="h-2 w-2 bg-emerald-500 rounded-full"></span>
                                Company Pages
                            </h2>
                            <ul className="space-y-3">
                                {mainLinks.map(link => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="text-slate-600 hover:text-emerald-600 transition-colors">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Services */}
                        <section>
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="h-2 w-2 bg-emerald-500 rounded-full"></span>
                                Core Services
                            </h2>
                            <ul className="space-y-3">
                                {serviceLinks.map(link => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="text-slate-600 hover:text-emerald-600 transition-colors">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Official Authority Guides */}
                        <section>
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="h-2 w-2 bg-emerald-500 rounded-full"></span>
                                Official Attestation &amp; Translation Guides
                            </h2>
                            <ul className="space-y-3">
                                {guideLinks.map(link => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="text-slate-600 hover:text-emerald-600 transition-colors">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* USCIS Certified Translation Hub */}
                        <section>
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="h-2 w-2 bg-emerald-500 rounded-full"></span>
                                USCIS Translation Hub
                            </h2>
                            <ul className="space-y-3">
                                {uscisLinks.map(link => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="text-slate-600 hover:text-emerald-600 transition-colors">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Scholarship Universities */}
                        <section>
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="h-2 w-2 bg-emerald-500 rounded-full"></span>
                                Saudi Scholarship Guides
                            </h2>
                            <ul className="space-y-3">
                                {Object.entries(universities).map(([slug, uni]: [string, any]) => (
                                    <li key={slug}>
                                        <Link href={`/scholarships/${slug}`} className="text-slate-600 hover:text-emerald-600 transition-colors">
                                            {uni.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Study in Turkey */}
                        <section>
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="h-2 w-2 bg-emerald-500 rounded-full"></span>
                                Study in Turkey Admissions
                            </h2>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="/study-in-turkey" className="text-emerald-700 font-bold hover:text-emerald-600 transition-colors">
                                        Turkey Admissions Hub
                                    </Link>
                                </li>
                                {Object.entries(turkeyUniversities).map(([slug, uni]) => (
                                    <li key={slug}>
                                        <Link href={`/study-in-turkey/${slug}`} className="text-slate-600 hover:text-emerald-600 transition-colors">
                                            {uni.name} — Istanbul
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Blog Posts */}
                        <section className="lg:col-span-2">
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="h-2 w-2 bg-emerald-500 rounded-full"></span>
                                Latest Blog Posts
                            </h2>
                            <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3">
                                {posts.map(post => (
                                    <li key={post.slug}>
                                        <Link href={`/blog/${post.slug}`} className="text-slate-600 hover:text-emerald-600 transition-colors block line-clamp-1">
                                            {post.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Locations */}
                        <section className="lg:col-span-3 border-t border-slate-200 pt-12 mt-4">
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="h-2 w-2 bg-emerald-500 rounded-full"></span>
                                Service Locations in Pakistan
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                                {Object.values(cities).map(city => (
                                    <div key={city.name} className="space-y-2">
                                        <Link
                                            href={`/locations/${city.name.toLowerCase()}`}
                                            className="font-semibold text-slate-800 hover:text-emerald-600 block"
                                        >
                                            {city.name}
                                        </Link>
                                        <ul className="space-y-1">
                                            {Object.keys(services).slice(0, 2).map(serviceKey => (
                                                <li key={serviceKey}>
                                                    <Link
                                                        href={`/locations/${city.name.toLowerCase()}/${serviceKey}`}
                                                        className="text-[10px] text-slate-500 hover:text-emerald-500"
                                                    >
                                                        {services[serviceKey].title.replace(' Translation', '')}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    )
}


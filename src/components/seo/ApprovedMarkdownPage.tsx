import Link from "next/link"
import { ArrowRight, FileCheck2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EditorialReviewBox } from "@/components/ui/EditorialReviewBox"
import { loadApprovedMarkdown } from "@/lib/approved-content"

export interface ApprovedPageConfig {
  contentSlug: string
  canonicalUrl: string
  schemaType: "Service" | "Article"
  schemaName: string
  schemaDescription: string
  serviceType?: string
  datePublished?: string
  dateModified?: string
  badgeLabel: string
  breadcrumbs: { label: string; href?: string }[]
  secondaryContentHtml?: string[]
  extraCrossLinks?: { label: string; href: string }[]
}

export async function ApprovedMarkdownPage({ config }: { config: ApprovedPageConfig }) {
  const doc = await loadApprovedMarkdown(config.contentSlug)

  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    "@id": `${config.canonicalUrl}/#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lisan.pk" },
      ...config.breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: b.label,
        item: b.href ? `https://www.lisan.pk${b.href}` : config.canonicalUrl,
      })),
    ],
  }

  const mainEntitySchema =
    config.schemaType === "Service"
      ? {
          "@type": "Service",
          "@id": `${config.canonicalUrl}/#service`,
          name: config.schemaName,
          serviceType: config.serviceType || "Certified Document Translation & Preparation Support",
          provider: {
            "@type": "Organization",
            name: "Lisan.pk",
            url: "https://www.lisan.pk",
            logo: "https://www.lisan.pk/logo.png",
            telephone: "+923288155866",
            email: "lisan.pk.services@gmail.com",
          },
          areaServed: { "@type": "Country", name: "Pakistan" },
          description: config.schemaDescription,
        }
      : {
          "@type": "Article",
          "@id": `${config.canonicalUrl}/#article`,
          headline: doc.h1 || config.schemaName,
          description: config.schemaDescription,
          author: { "@type": "Organization", name: "LISAN.PK Editorial Team" },
          publisher: {
            "@type": "Organization",
            name: "Lisan.pk",
            logo: { "@type": "ImageObject", url: "https://www.lisan.pk/logo.png" },
          },
          datePublished: config.datePublished || "2026-12-24",
          dateModified: config.dateModified || "2026-12-24",
          mainEntityOfPage: { "@type": "WebPage", "@id": config.canonicalUrl },
        }

  const graph: Record<string, unknown>[] = [breadcrumbSchema, mainEntitySchema]

  if (doc.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${config.canonicalUrl}/#faq`,
      mainEntity: doc.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    })
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": graph,
  }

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
            {config.breadcrumbs.map((b, idx) => (
              <span key={idx} className="inline-flex items-center gap-2">
                <span className="text-slate-500">/</span>
                {b.href ? (
                  <Link href={b.href} className="hover:text-emerald-300 transition-colors">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-slate-300">{b.label}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold tracking-wide uppercase mb-5">
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>{config.badgeLabel}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-white mb-6 leading-[1.15]">
            {doc.h1}
          </h1>

          {doc.introHtml && (
            <div
              className="prose prose-invert max-w-4xl text-slate-200 prose-p:leading-relaxed prose-strong:text-white prose-a:text-emerald-300 prose-a:underline mb-8 text-base sm:text-lg"
              dangerouslySetInnerHTML={{ __html: doc.introHtml }}
            />
          )}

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
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="container mx-auto px-4 max-w-5xl py-12 sm:py-16">
        <article className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm">
          <EditorialReviewBox className="mt-0 mb-8" />

          <div
            className="prose prose-slate max-w-none
              prose-headings:font-serif prose-headings:text-slate-900 prose-headings:font-bold
              prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:pt-6 prose-h2:border-t prose-h2:border-slate-200/80 first:prose-h2:mt-0 first:prose-h2:pt-0 first:prose-h2:border-t-0
              prose-h3:text-lg sm:prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-2
              prose-p:text-slate-700 prose-p:leading-relaxed prose-p:text-sm sm:prose-p:text-base
              prose-li:text-slate-700 prose-li:text-sm sm:prose-li:text-base prose-li:leading-relaxed
              prose-a:text-emerald-700 hover:prose-a:text-emerald-800 prose-a:font-semibold prose-a:underline prose-a:break-words
              prose-strong:text-slate-900"
            dangerouslySetInnerHTML={{ __html: doc.bodyHtml }}
          />

          {config.secondaryContentHtml && config.secondaryContentHtml.length > 0 && (
            <div className="mt-10 pt-8 border-t border-slate-200 space-y-8">
              {config.secondaryContentHtml.map((html, idx) => (
                <div
                  key={idx}
                  className="prose prose-slate max-w-none
                    prose-headings:font-serif prose-headings:text-slate-900 prose-headings:font-bold
                    prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:mb-3
                    prose-p:text-slate-700 prose-p:leading-relaxed prose-p:text-sm sm:prose-p:text-base
                    prose-li:text-slate-700 prose-li:text-sm sm:prose-li:text-base
                    prose-a:text-emerald-700 hover:prose-a:text-emerald-800 prose-a:font-semibold prose-a:underline"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              ))}
            </div>
          )}

          {config.extraCrossLinks && config.extraCrossLinks.length > 0 && (
            <div className="mt-10 pt-8 border-t border-slate-200">
              <h2 className="text-xl font-bold font-serif text-slate-900 mb-4">
                Related LISAN.PK guides &amp; services
              </h2>
              <div className="flex flex-wrap gap-3">
                {config.extraCrossLinks.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-xs sm:text-sm font-semibold text-emerald-800 transition-colors"
                  >
                    <span>{lnk.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </main>
  )
}

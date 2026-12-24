import fs from "fs"
import path from "path"
import { renderMarkdownSnippet } from "@/lib/approved-content"

export async function ApprovedSectionBlock({
  slug,
  id,
  className = "",
}: {
  slug: string
  id?: string
  className?: string
}) {
  const md = fs.readFileSync(
    path.join(process.cwd(), "src/content/approved", `${slug}.md`),
    "utf8"
  )
  const html = await renderMarkdownSnippet(md)

  return (
    <section
      id={id}
      className={`bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm scroll-mt-24 ${className}`}
    >
      <div
        className="prose prose-slate max-w-none
          prose-headings:font-serif prose-headings:text-slate-900 prose-headings:font-bold
          prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-0 prose-h2:mb-4
          prose-h3:text-lg sm:prose-h3:text-xl prose-h3:mt-5 prose-h3:mb-2
          prose-p:text-slate-700 prose-p:leading-relaxed prose-p:text-sm sm:prose-p:text-base
          prose-li:text-slate-700 prose-li:text-sm sm:prose-li:text-base
          prose-a:text-emerald-700 hover:prose-a:text-emerald-800 prose-a:font-semibold prose-a:underline
          prose-strong:text-slate-900"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  )
}

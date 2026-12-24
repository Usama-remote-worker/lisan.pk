import fs from "fs"
import path from "path"
import { remark } from "remark"
import remarkGfm from "remark-gfm"
import remarkHtml from "remark-html"

export interface ParsedApprovedDoc {
  h1: string
  introHtml: string
  bodyHtml: string
  faqs: { q: string; a: string }[]
}

const APPROVED_DIR = path.join(process.cwd(), "src/content/approved")

function stripMarkdownToPlainText(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
}

function extractFaqsFromMarkdown(md: string): { q: string; a: string }[] {
  const faqHeaderRe = /^##\s+Frequently asked questions\s*$/im
  const match = faqHeaderRe.exec(md)
  if (!match) return []

  const afterHeader = md.slice(match.index + match[0].length)
  // Stop at the next H2
  const nextH2 = /^##\s+/m.exec(afterHeader)
  const faqBlock = nextH2 ? afterHeader.slice(0, nextH2.index) : afterHeader

  const faqs: { q: string; a: string }[] = []
  const parts = faqBlock.split(/^###\s+/m).slice(1)
  for (const part of parts) {
    const lines = part.split(/\r?\n/)
    const q = stripMarkdownToPlainText(lines[0] || "")
    const a = stripMarkdownToPlainText(lines.slice(1).join(" "))
    if (q && a) {
      faqs.push({ q, a })
    }
  }
  return faqs
}

function postProcessHtml(rawHtml: string): string {
  // 1. Wrap tables in horizontal scroll container for 375px mobile safety
  let html = rawHtml
    .replace(
      /<table>/g,
      '<div class="overflow-x-auto rounded-2xl border border-slate-200 my-6 not-prose"><table class="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">'
    )
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<thead>/g, '<thead class="bg-slate-900 text-white">')
    .replace(/<th>/g, '<th scope="col" class="p-3.5 sm:p-4 font-bold">')
    .replace(/<th /g, '<th scope="col" class="p-3.5 sm:p-4 font-bold" ')
    .replace(/<tbody>/g, '<tbody class="divide-y divide-slate-200 bg-white text-slate-700">')
    .replace(/<td>/g, '<td class="p-3.5 sm:p-4 align-top leading-relaxed">')
    .replace(/<td /g, '<td class="p-3.5 sm:p-4 align-top leading-relaxed" ')

  // 2. Open external https:// links safely in new tab with noopener noreferrer
  html = html.replace(
    /<a href="(https?:\/\/[^"]+)"([^>]*)>/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer"$2>'
  )

  return html
}

export async function loadApprovedMarkdown(slug: string): Promise<ParsedApprovedDoc> {
  const fullPath = path.join(APPROVED_DIR, `${slug}.md`)
  const raw = fs.readFileSync(fullPath, "utf8")

  // Extract single top H1 line and remove it from body so PageHero renders the single <h1>
  const lines = raw.split(/\r?\n/)
  let h1 = ""
  const bodyLines: string[] = []
  let foundH1 = false
  for (const line of lines) {
    if (!foundH1 && line.startsWith("# ")) {
      h1 = line.slice(2).trim()
      foundH1 = true
      continue
    }
    bodyLines.push(line)
  }

  const bodyMd = bodyLines.join("\n").trim()
  const faqs = extractFaqsFromMarkdown(bodyMd)

  // Split opening paragraphs (before first ##) as hero intro
  const firstH2Idx = bodyMd.search(/^##\s+/m)
  const introMd = firstH2Idx > 0 ? bodyMd.slice(0, firstH2Idx).trim() : ""
  const restMd = firstH2Idx > 0 ? bodyMd.slice(firstH2Idx).trim() : bodyMd

  const render = async (md: string) => {
    if (!md) return ""
    const processed = await remark().use(remarkGfm).use(remarkHtml, { sanitize: false }).process(md)
    return postProcessHtml(processed.toString())
  }

  const [introHtml, bodyHtml] = await Promise.all([render(introMd), render(restMd)])

  return { h1, introHtml, bodyHtml, faqs }
}

export async function renderMarkdownSnippet(md: string): Promise<string> {
  const processed = await remark().use(remarkGfm).use(remarkHtml, { sanitize: false }).process(md)
  return postProcessHtml(processed.toString())
}

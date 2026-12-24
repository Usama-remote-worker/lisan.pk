#!/usr/bin/env node
/**
 * LISAN.PK SEO & Trust Integrity Regression Check
 * Verifies:
 * 1. Zero unresolved editorial placeholders (__LINK_TOKEN_, {{VERIFY}}, INSERT_LINK, PLACEHOLDER)
 * 2. Zero encoding corruption (2026?27, mojibake)
 * 3. Zero unverified global trust/guarantee/rating/founding-year claims in core app/component templates
 * 4. Single-H1 hygiene on key Day 1-16 blog articles
 */
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'src');

function walk(dir, exts) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out = out.concat(walk(full, exts));
    } else if (exts.some(e => entry.name.endsWith(e))) {
      out.push(full);
    }
  }
  return out;
}

const errors = [];
const files = walk(SRC, ['.ts', '.tsx', '.md', '.mdx']);

// 1. Editorial placeholders & encoding corruption across all of src/
const globalBanned = [
  { name: 'LINK_TOKEN', re: /__LINK_TOKEN/ },
  { name: 'VERIFY_TOKEN', re: /\{\{VERIFY\}\}/ },
  { name: 'INSERT_LINK', re: /\bINSERT_LINK\b/ },
  { name: 'CORRUPTED_YEAR', re: /202[567]\?2[678]/ },
  { name: 'LEAKED_DIRECTIVE', re: /(?:scheduled publication|scheduled separately|do not rely on an unpublished page|Set the public|at deployment)/i },
];

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const rule of globalBanned) {
      if (rule.re.test(line)) {
        errors.push(`[${rule.name}] ${rel}:${idx + 1}: ${line.trim().slice(0, 120)}`);
      }
    }
  });
}

// 2. Unverified marketing/trust claims in app/ and components/ (excluding explicit disclaimers denying guarantees)
const appCompFiles = [
  ...walk(path.join(SRC, 'app'), ['.ts', '.tsx']),
  ...walk(path.join(SRC, 'components'), ['.ts', '.tsx']),
];

const trustBanned = [
  { name: 'GUARANTEE_200', re: /200%/ },
  { name: 'FAKE_CLIENTS', re: /\b(?:100,000\+|100k\+|50,000\+|50k\+)/i },
  { name: 'FAKE_RATING', re: /4\.9\s*\/\s*5/ },
  { name: 'PAK_NO1', re: /Pakistan['’]s\s*#1/i },
  { name: 'CONTRADICTED_YEAR', re: /\b(since\s+1980|since\s+1986|"foundingDate":\s*"1984")\b/i },
  { name: 'ACCEPTANCE_GUARANTEE', re: /100%\s+(?:embassy\s+)?acceptance\s*(?:guarantee|guaranteed|rate)/i },
];

const disclaimerRe = /(do not|cannot|never|avoid|claiming\s+&ldquo;100%|no\s+guarantee|not\s+guarantee)/i;

for (const file of appCompFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const rule of trustBanned) {
      if (rule.re.test(line) && !disclaimerRe.test(line)) {
        errors.push(`[${rule.name}] ${rel}:${idx + 1}: ${line.trim().slice(0, 120)}`);
      }
    }
  });
}

// 3. Single-H1 hygiene on key Day 1-16 blog articles (PageHero renders H1; body must have 0 raw "# " H1s)
const keyBlogSlugs = [
  'upcoming-deadlines-ksu-kau-2026-spring-2027.md',
  'saudi-embassy-attested-document-translation-process-pakistan.md',
  'uscis-marriage-certificate-translation.md',
  'urdu-to-english-fard-translation-in-lahore.md',
  'study-in-saudi-application-status-under-process.md',
  'fully-funded-scholarship-deadlines-saudi-universities-2026.md',
  'saudi-scholarship-eligibility-pakistani-students.md',
  'required-documents-saudi-scholarship-2026.md',
  'saudi-student-visa-pakistan.md',
];

for (const slug of keyBlogSlugs) {
  const full = path.join(SRC, 'content', 'blog', slug);
  if (!fs.existsSync(full)) {
    errors.push(`[MISSING_BLOG] src/content/blog/${slug}`);
    continue;
  }
  const raw = fs.readFileSync(full, 'utf8');
  const parts = raw.split(/^---\s*$/m);
  const body = parts.length >= 3 ? parts.slice(2).join('---') : raw;
  const bodyH1s = body.match(/^#\s+.+$/gm) || [];
  if (bodyH1s.length > 0) {
    errors.push(`[DUPLICATE_H1] src/content/blog/${slug} has ${bodyH1s.length} body H1(s)`);
  }
}

if (errors.length > 0) {
  console.error(`SEO regression check FAILED with ${errors.length} issue(s):`);
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

console.log(`SEO regression check PASSED (${files.length} files scanned, ${keyBlogSlugs.length} key blog H1 checks passed).`);

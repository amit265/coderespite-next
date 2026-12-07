import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const errors = []
const warnings = []

function walk(dir, extFilter) {
  const results = []
  if (!fs.existsSync(dir)) return results
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walk(full, extFilter))
    } else if (!extFilter || extFilter(full)) {
      results.push(full)
    }
  }
  return results
}

// 1. Validate registry metadata lengths (title <= 62 w/ template suffix, description 110-165 chars)
for (const rel of [
  'src/lib/data/tools-data.ts',
  'src/lib/data/ai-data.ts',
  'src/lib/data/hubs-data.ts',
]) {
  const text = fs.readFileSync(path.join(ROOT, rel), 'utf8')
  const titleMatches = [...text.matchAll(/\btitle:\s*'([^']+)'/g)]
  const descMatches = [...text.matchAll(/\bmetaDescription:\s*(?:\n\s*)?'([^']+)'/g)]

  for (const m of titleMatches) {
    if (m[1].length + 13 > 64) {
      warnings.push(`${rel}: title "${m[1]}" renders ${m[1].length + 13} chars with suffix`)
    }
  }
  for (const m of descMatches) {
    if (m[1].length < 110 || m[1].length > 165) {
      warnings.push(`${rel}: metaDescription (${m[1].length} chars) "${m[1].slice(0, 50)}..."`)
    }
  }
}

// 2. Validate MDX files have no unescaped '<' or '{' outside fenced code/inline backticks
for (const mdxPath of walk(path.join(ROOT, 'src/content'), (p) => p.endsWith('.mdx'))) {
  const rel = path.relative(ROOT, mdxPath)
  const lines = fs.readFileSync(mdxPath, 'utf8').split('\n')
  let inFrontmatter = false
  let inCode = false

  lines.forEach((line, idx) => {
    if (idx === 0 && line.trim() === '---') {
      inFrontmatter = true
      return
    }
    if (inFrontmatter) {
      if (line.trim() === '---') inFrontmatter = false
      return
    }
    if (line.trim().startsWith('```')) {
      inCode = !inCode
      return
    }
    if (inCode) return

    const stripped = line.replace(/`[^`]+`/g, '')
    if (/[<{]/.test(stripped)) {
      errors.push(`${rel}:${idx + 1}: unescaped MDX JSX character -> ${line.trim()}`)
    }
  })
}

// 3. Collect valid routes & validate internal links
const validRoutes = new Set([
  '/',
  '/about',
  '/apps',
  '/career',
  '/collections',
  '/dashboard',
  '/debug',
  '/feed.xml',
  '/learn',
  '/llms.txt',
  '/notes',
  '/privacy',
  '/projects',
  '/resources',
  '/robots.txt',
  '/sitemap.xml',
  '/templates',
  '/terms',
  '/tools',
  '/topics',
  '/pdftoolkit',
  '/converter-hub',
  '/finance-calculator-hub',
  '/interview-coach-ai',
  '/ai-writing',
])

for (const pageFile of walk(path.join(ROOT, 'src/app'), (p) => /\/page\.tsx?$/.test(p))) {
  const dir = path.relative(path.join(ROOT, 'src/app'), path.dirname(pageFile))
  const parts = dir
    .split(path.sep)
    .filter((p) => p && p !== '.' && !(p.startsWith('(') && p.endsWith(')')))
  const route = '/' + parts.join('/')
  if (!route.includes('[')) validRoutes.add(route === '/' ? '/' : route)
}

for (const collection of ['learn', 'debug', 'notes']) {
  for (const mdx of walk(path.join(ROOT, 'src/content', collection), (p) => p.endsWith('.mdx'))) {
    const slug = path
      .relative(path.join(ROOT, 'src/content', collection), mdx)
      .replace(/\.mdx$/, '')
      .split(path.sep)
      .join('/')
    validRoutes.add(`/${collection}/${slug}`)
  }
}

const projectsJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/projects.json'), 'utf8'))
for (const cat of Object.values(projectsJson)) {
  for (const item of cat) {
    validRoutes.add(`/projects/${item.path}`)
  }
}

const graphSrc = fs.readFileSync(path.join(ROOT, 'src/lib/graph.ts'), 'utf8')
for (const m of graphSrc.matchAll(/^\s*['"]?([a-z0-9-]+)['"]?:\s*\{/gm)) {
  validRoutes.add(`/topic/${m[1]}`)
}

const hubsSrc = fs.readFileSync(path.join(ROOT, 'src/lib/data/hubs-data.ts'), 'utf8')
for (const m of hubsSrc.matchAll(/\bslug:\s*'([a-z0-9-]+)'/g)) {
  validRoutes.add(`/collections/${m[1]}`)
}
for (const m of hubsSrc.matchAll(/\bhref:\s*'(\/(?:pdftoolkit|converter-hub|finance-calculator-hub|interview-coach-ai|ai-writing)[^']*)'/g)) {
  validRoutes.add(m[1])
}

for (const fp of [
  ...walk(path.join(ROOT, 'src'), (p) => /\.(tsx?|mdx)$/.test(p)),
]) {
  const text = fs.readFileSync(fp, 'utf8')
  const lines = text.split('\n')
  const rel = path.relative(ROOT, fp)

  for (const match of text.matchAll(/['"(](\/[a-z0-9/_-]+)(?:['")?#])/g)) {
    const route = match[1]
    if (
      route.startsWith('/api/') ||
      route.startsWith('/_next') ||
      route.startsWith('/images') ||
      route.startsWith('/og-image') ||
      route.startsWith('/icon') ||
      route.startsWith('/apple-icon') ||
      route.startsWith('/v1') ||
      route.startsWith('/users') ||
      ['/v2', '/path', '/tools/', '/ai/'].includes(route)
    ) {
      continue
    }
    if (
      (route.startsWith('/projects/') || route.startsWith('/topic/')) &&
      text.slice(match.index, match.index + 32).includes('${')
    ) {
      continue
    }
    if (!validRoutes.has(route)) {
      const lineNo = text.slice(0, match.index).split('\n').length
      const ctx = lines[lineNo - 1] || ''
      if (/(href|relatedSlugs|\]\(|slug)/.test(ctx)) {
        errors.push(`${rel}:${lineNo}: broken internal link "${route}"`)
      }
    }
  }
}

console.log(`SEO Audit complete: ${validRoutes.size} routes indexed, ${errors.length} errors, ${warnings.length} warnings`)
for (const w of warnings) console.warn('  WARN:', w)
for (const e of errors) console.error('  ERROR:', e)

if (errors.length > 0) process.exit(1)

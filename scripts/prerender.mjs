import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PROFILE, PROJECTS, CATEGORIES } from '../src/data/projectsData.js'
import { EDUCATION, EXPERIENCES, SKILLS, CERTIFICATES } from '../src/data/aboutData.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT_DIR, 'dist')
const SITE_URL = 'https://sirawich.com'
const LASTMOD = '2026-12-11'

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function safeJsonLd(obj) {
  return JSON.stringify(obj, null, 2).replace(/</g, '\\u003c')
}

function imageMimeType(urlPath) {
  const lower = String(urlPath || '').toLowerCase()
  if (lower.endsWith('.webp')) return 'image/webp'
  if (lower.endsWith('.png')) return 'image/png'
  if (lower.endsWith('.svg')) return 'image/svg+xml'
  return 'image/jpeg'
}

function truncateDesc(text, maxLen = 158) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (clean.length <= maxLen) return clean
  const sliced = clean.slice(0, maxLen - 1)
  const lastSpace = sliced.lastIndexOf(' ')
  const cut = lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced
  return `${cut.replace(/[,;:\-—\s]+$/, '')}…`
}

function buildPersonNode() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: PROFILE.fullName,
    givenName: 'Sirawich',
    familyName: 'Ingkawatcharakul',
    alternateName: ['Sirawich', PROFILE.nickname, PROFILE.fullNameTh, 'สิรวิชญ์'],
    url: `${SITE_URL}/`,
    image: `${SITE_URL}${PROFILE.portrait}`,
    email: `mailto:${PROFILE.email}`,
    jobTitle: PROFILE.role.en,
    description:
      'Digital Innovation graduate from Chiang Mai University (ICDI) focusing on AI automation, data analytics, workflow automation, and digital product development.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bangkok',
      addressCountry: 'TH',
    },
    knowsLanguage: ['Thai', 'English'],
    award: [
      'Certificate of Academic Excellence (GPA 3.54, Academic Year 2025) — Chiang Mai University ICDI',
      '2nd Runner-up — ICDI Pitching Day 2026 (ScanalyzeApp)',
    ],
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Chiang Mai University — International College of Digital Innovation (ICDI)',
        url: 'https://www.cmu.ac.th',
        sameAs: ['https://www.cmu.ac.th', 'https://icdi.cmu.ac.th'],
      },
      {
        '@type': 'HighSchool',
        name: 'PSU Wittayanusorn Surat Thani School',
      },
    ],
    affiliation: [
      {
        '@type': 'Organization',
        name: 'Siam Commercial Bank (SCB) — Software QA Management Division',
        url: 'https://www.scb.co.th',
        sameAs: 'https://www.scb.co.th',
      },
      {
        '@type': 'Organization',
        name: 'Science and Technology Park, Chiang Mai University (CMU STeP)',
        url: 'https://step.cmu.ac.th',
        sameAs: 'https://step.cmu.ac.th',
      },
    ],
    knowsAbout: [
      'AI Automation',
      'Data Analytics',
      'Digital Transformation',
      'Workflow Automation',
      'n8n',
      'React Native',
      'Web Development',
      'Software QA',
    ],
    sameAs: [PROFILE.linkedin, PROFILE.github, PROFILE.facebook],
  }
}

function buildWebsiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: `sirawich.com — ${PROFILE.fullName}`,
    alternateName: 'Sirawich Portfolio',
    url: `${SITE_URL}/`,
    author: { '@id': `${SITE_URL}/#person` },
    publisher: { '@id': `${SITE_URL}/#person` },
    inLanguage: ['en', 'th'],
  }
}

function projectSchemaType(project) {
  return project.category === 'data' && project.slug === 'law-graduate-stats'
    ? 'CreativeWork'
    : 'SoftwareApplication'
}

function buildProjectSchemaNode(project) {
  const type = projectSchemaType(project)
  const cat = CATEGORIES.find((c) => c.id === project.category)
  const base = {
    '@type': type,
    '@id': `${SITE_URL}/project/${project.slug}#work`,
    name: project.title,
    url: `${SITE_URL}/project/${project.slug}`,
    description: project.description.en,
    image: `${SITE_URL}${project.cover}`,
    author: { '@id': `${SITE_URL}/#person` },
    creator: { '@id': `${SITE_URL}/#person` },
    keywords: project.tech.join(', '),
    inLanguage: ['en', 'th'],
  }
  if (type === 'SoftwareApplication') {
    base.applicationCategory = cat?.label.en || 'WebApplication'
    base.operatingSystem = project.testflightUrl ? 'iOS, Web' : 'Web'
  }
  if (project.liveUrl) {
    base.sameAs = project.liveUrl
  }
  if (project.award) {
    base.award = project.award.en
  }
  return base
}

function buildSeoHead({
  title,
  description,
  canonical,
  robots = 'index, follow, max-image-preview:large',
  ogType = 'website',
  ogUrl,
  ogTitle,
  ogDescription,
  ogImage = `${SITE_URL}/og-image.jpg`,
  ogImageWidth = 1200,
  ogImageHeight = 630,
  ogImageAlt = `${PROFILE.fullName} — Digital Innovation Portfolio`,
  jsonLd = null,
}) {
  const mime = imageMimeType(ogImage)
  const lines = []
  if (canonical) {
    lines.push(`    <link rel="canonical" href="${escapeHtml(canonical)}" />`)
  }
  lines.push(`    <title>${escapeHtml(title)}</title>`)
  lines.push(`    <meta name="description" content="${escapeHtml(description)}" />`)
  lines.push(`    <meta name="author" content="${escapeHtml(PROFILE.fullName)}" />`)
  lines.push(`    <meta name="robots" content="${escapeHtml(robots)}" />`)
  lines.push(`    <meta name="theme-color" content="#fcfcfc" />`)
  lines.push('')
  lines.push(`    <meta property="og:type" content="${escapeHtml(ogType)}" />`)
  if (ogUrl) {
    lines.push(`    <meta property="og:url" content="${escapeHtml(ogUrl)}" />`)
  }
  lines.push(`    <meta property="og:site_name" content="sirawich.com" />`)
  lines.push(`    <meta property="og:title" content="${escapeHtml(ogTitle || title)}" />`)
  lines.push(
    `    <meta property="og:description" content="${escapeHtml(ogDescription || description)}" />`,
  )
  lines.push(`    <meta property="og:image" content="${escapeHtml(ogImage)}" />`)
  lines.push(`    <meta property="og:image:type" content="${escapeHtml(mime)}" />`)
  lines.push(`    <meta property="og:image:width" content="${ogImageWidth}" />`)
  lines.push(`    <meta property="og:image:height" content="${ogImageHeight}" />`)
  lines.push(`    <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />`)
  lines.push(`    <meta property="og:locale" content="en_US" />`)
  lines.push(`    <meta property="og:locale:alternate" content="th_TH" />`)
  lines.push('')
  lines.push(`    <meta name="twitter:card" content="summary_large_image" />`)
  lines.push(`    <meta name="twitter:title" content="${escapeHtml(ogTitle || title)}" />`)
  lines.push(
    `    <meta name="twitter:description" content="${escapeHtml(ogDescription || description)}" />`,
  )
  lines.push(`    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />`)
  lines.push(`    <meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />`)

  if (jsonLd) {
    lines.push('')
    lines.push(`    <script type="application/ld+json">`)
    lines.push(safeJsonLd(jsonLd))
    lines.push(`    </script>`)
  }

  return lines.join('\n')
}

function replaceBlock(html, startMarker, endMarker, replacement) {
  const startIdx = html.indexOf(startMarker)
  const endIdx = html.indexOf(endMarker)
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Missing marker pair ${startMarker} ... ${endMarker} in dist/index.html`)
  }
  return (
    html.slice(0, startIdx + startMarker.length) +
    '\n' +
    replacement +
    '\n    ' +
    html.slice(endIdx)
  )
}

function renderTemplate(template, seoHead, bodyHtml) {
  let out = replaceBlock(template, '<!-- SEO_HEAD_START -->', '<!-- SEO_HEAD_END -->', seoHead)
  out = replaceBlock(out, '<!-- PREHYDRATE_START -->', '<!-- PREHYDRATE_END -->', bodyHtml)
  return out
}

function buildHomeBody() {
  const listItems = PROJECTS.map(
    (p) =>
      `          <li><a href="/project/${escapeHtml(p.slug)}"><strong>${escapeHtml(p.title)}</strong></a> — ${escapeHtml(p.tagline.en)}</li>`,
  ).join('\n')

  return `      <main style="max-width:760px;margin:64px auto;padding:0 24px;font-family:system-ui,sans-serif;color:#111;line-height:1.6;">
        <h1>${escapeHtml(PROFILE.fullName)} (${escapeHtml(PROFILE.fullNameTh)}) — Digital Innovation Portfolio</h1>
        <p>
          ${escapeHtml(PROFILE.location.en)} · ${escapeHtml(PROFILE.role.en)}.
          Digital Innovation graduate from Chiang Mai University (ICDI, 2023–2026) focusing on AI,
          data analytics, workflow automation, and digital product development. Joining the SCB
          Internship Program in Software QA Management Division (Jan–Apr 2027), and former Digital
          Transformation intern at Science and Technology Park (CMU STeP).
        </p>
        <h2>All ${PROJECTS.length} Projects by ${escapeHtml(PROFILE.fullName)}</h2>
        <ul>
${listItems}
        </ul>
        <p>
          <a href="/about">About, Experience &amp; Certificates</a> ·
          <a href="${escapeHtml(PROFILE.linkedin)}" rel="me noopener noreferrer">LinkedIn</a> ·
          <a href="${escapeHtml(PROFILE.github)}" rel="me noopener noreferrer">GitHub</a> ·
          <a href="${escapeHtml(PROFILE.facebook)}" rel="me noopener noreferrer">Facebook (${escapeHtml(PROFILE.facebookName)})</a> ·
          <a href="${escapeHtml(PROFILE.resumePdf)}">Resume PDF</a>
        </p>
      </main>`
}

function buildAboutBody() {
  const expItems = EXPERIENCES.map(
    (e) =>
      `          <li><strong>${escapeHtml(e.organization)}</strong> — ${escapeHtml(e.role.en)} (${escapeHtml(e.period.en)})</li>`,
  ).join('\n')
  const eduItems = EDUCATION.map(
    (e) =>
      `          <li><strong>${escapeHtml(e.institution.en)}</strong> — ${escapeHtml(e.degree.en)} (${escapeHtml(e.period)})</li>`,
  ).join('\n')
  const certItems = CERTIFICATES.map(
    (c) =>
      `          <li>${escapeHtml(c.title.en)} — ${escapeHtml(c.issuer.en)} (${escapeHtml(c.date.en)})</li>`,
  ).join('\n')
  const skillItems = SKILLS.map(
    (s) =>
      `          <li><strong>${escapeHtml(s.category.en)}:</strong> ${escapeHtml(s.items.join(', '))}</li>`,
  ).join('\n')

  return `      <main style="max-width:760px;margin:64px auto;padding:0 24px;font-family:system-ui,sans-serif;color:#111;line-height:1.6;">
        <p><a href="/">← Back to all projects</a></p>
        <h1>${escapeHtml(PROFILE.fullName)} (${escapeHtml(PROFILE.nickname)}) — ${escapeHtml(PROFILE.fullNameTh)}</h1>
        <p>${escapeHtml(PROFILE.location.en)} · ${escapeHtml(PROFILE.role.en)}</p>
        ${PROFILE.bioParagraphs.en.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n        ')}
        <h2>Experience &amp; Leadership</h2>
        <ul>
${expItems}
        </ul>
        <h2>Education</h2>
        <ul>
${eduItems}
        </ul>
        <h2>Skills</h2>
        <ul>
${skillItems}
        </ul>
        <h2>Certificates</h2>
        <ul>
${certItems}
        </ul>
        <p>
          <a href="/">All ${PROJECTS.length} Projects</a> ·
          <a href="${escapeHtml(PROFILE.resumePdf)}">Resume PDF</a> ·
          <a href="${escapeHtml(PROFILE.linkedin)}" rel="me noopener noreferrer">LinkedIn</a> ·
          <a href="${escapeHtml(PROFILE.github)}" rel="me noopener noreferrer">GitHub</a>
        </p>
      </main>`
}

function buildProjectBody(project, nextProject) {
  const highlights = (project.highlights?.en || [])
    .map((h) => `          <li>${escapeHtml(h)}</li>`)
    .join('\n')
  const links = []
  if (project.liveUrl) {
    links.push(
      `<a href="${escapeHtml(project.liveUrl)}" rel="noopener noreferrer">Live Website</a>`,
    )
  }
  if (project.testflightUrl) {
    links.push(
      `<a href="${escapeHtml(project.testflightUrl)}" rel="noopener noreferrer">iOS TestFlight</a>`,
    )
  }
  if (project.githubUrl) {
    links.push(`<a href="${escapeHtml(project.githubUrl)}" rel="noopener noreferrer">GitHub</a>`)
  }

  return `      <main style="max-width:760px;margin:64px auto;padding:0 24px;font-family:system-ui,sans-serif;color:#111;line-height:1.6;">
        <p><a href="/">← All projects</a></p>
        <h1>${escapeHtml(project.title)}</h1>
        <p>${escapeHtml(project.role.en)} · ${escapeHtml(project.year)}${project.award ? ` · ${escapeHtml(project.award.en)}` : ''}</p>
        <p>${escapeHtml(project.description.en)}</p>
        ${highlights ? `<h2>Highlights</h2>\n        <ul>\n${highlights}\n        </ul>` : ''}
        <p><strong>Stack:</strong> ${escapeHtml(project.tech.join(', '))}</p>
        ${links.length ? `<p>${links.join(' · ')}</p>` : ''}
        <p>
          Next project: <a href="/project/${escapeHtml(nextProject.slug)}">${escapeHtml(nextProject.title)}</a> ·
          <a href="/about">About ${escapeHtml(PROFILE.fullName)}</a>
        </p>
      </main>`
}

function build404Body() {
  return `      <main style="max-width:640px;margin:96px auto;padding:0 24px;font-family:system-ui,sans-serif;color:#111;text-align:center;line-height:1.6;">
        <p style="font-size:14px;color:#6e6e6e;letter-spacing:0.08em;">404</p>
        <h1 style="font-size:36px;font-weight:300;margin:8px 0 16px;">Page not found</h1>
        <p style="color:#4a4a4a;">This URL does not exist on sirawich.com. Return to the portfolio homepage or view the About page.</p>
        <p style="margin-top:24px;">
          <a href="/" style="color:#111;font-weight:600;text-decoration:underline;">Back to sirawich.com</a> ·
          <a href="/about" style="color:#111;text-decoration:underline;">About &amp; Experience</a>
        </p>
      </main>`
}

function buildSitemapXml() {
  const urls = [
    `${SITE_URL}/`,
    `${SITE_URL}/about`,
    ...PROJECTS.map((p) => `${SITE_URL}/project/${p.slug}`),
    `${SITE_URL}${PROFILE.resumePdf}`,
  ]

  const entries = urls
    .map(
      (loc) => `  <url>
    <loc>${escapeHtml(loc)}</loc>
    <lastmod>${LASTMOD}</lastmod>
  </url>`,
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`
}

async function writeHtmlFile(relPath, content) {
  const fullPath = path.join(DIST_DIR, relPath)
  await fs.mkdir(path.dirname(fullPath), { recursive: true })
  await fs.writeFile(fullPath, content, 'utf8')
}

async function main() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html')
  const template = await fs.readFile(indexHtmlPath, 'utf8')

  const personNode = buildPersonNode()
  const websiteNode = buildWebsiteNode()

  // 1. Refresh dist/index.html with exact synchronized JSON-LD + pre-hydration links
  const homeTitle = 'Sirawich Ingkawatcharakul (สิรวิชญ์ อิงควัชรกุล) — Portfolio'
  const homeDesc =
    'Portfolio of Sirawich Ingkawatcharakul (Bom) — CMU ICDI Digital Innovation graduate, SCB QA & CMU STeP intern. Explore 12 AI, health-tech & web projects.'
  const homeOgDesc =
    'Digital Transformation & AI Automation portfolio by Sirawich Ingkawatcharakul — 12 live projects across health-tech, data & web apps.'

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      personNode,
      websiteNode,
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: homeTitle,
        description: homeDesc,
        mainEntity: { '@id': `${SITE_URL}/#person` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        inLanguage: ['en', 'th'],
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#projects`,
        name: `Portfolio Projects by ${PROFILE.fullName}`,
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((project, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: buildProjectSchemaNode(project),
        })),
      },
    ],
  }

  const homeHead = buildSeoHead({
    title: homeTitle,
    description: homeDesc,
    canonical: `${SITE_URL}/`,
    ogUrl: `${SITE_URL}/`,
    ogTitle: homeTitle,
    ogDescription: homeOgDesc,
    jsonLd: homeJsonLd,
  })
  await writeHtmlFile('index.html', renderTemplate(template, homeHead, buildHomeBody()))

  // 2. dist/about/index.html
  const aboutTitle = 'About Sirawich Ingkawatcharakul — Experience & Education'
  const aboutDesc =
    'Biography, SCB Software QA & CMU STeP internships, Chiang Mai University ICDI education, skills, and 8 certificates of Sirawich Ingkawatcharakul (Bom).'
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      personNode,
      websiteNode,
      {
        '@type': ['AboutPage', 'ProfilePage'],
        '@id': `${SITE_URL}/about#page`,
        url: `${SITE_URL}/about`,
        name: aboutTitle,
        description: aboutDesc,
        mainEntity: { '@id': `${SITE_URL}/#person` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        inLanguage: ['en', 'th'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Portfolio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
        ],
      },
    ],
  }
  const aboutHead = buildSeoHead({
    title: aboutTitle,
    description: aboutDesc,
    canonical: `${SITE_URL}/about`,
    ogType: 'profile',
    ogUrl: `${SITE_URL}/about`,
    ogTitle: `${aboutTitle} | sirawich.com`,
    ogDescription: aboutDesc,
    jsonLd: aboutJsonLd,
  })
  await writeHtmlFile('about/index.html', renderTemplate(template, aboutHead, buildAboutBody()))

  // 3. All 12 dist/project/<slug>/index.html
  for (let i = 0; i < PROJECTS.length; i++) {
    const project = PROJECTS[i]
    const nextProject = PROJECTS[(i + 1) % PROJECTS.length]
    const projectUrl = `${SITE_URL}/project/${project.slug}`
    const projectTitle = `${project.title} — Sirawich Ingkawatcharakul | sirawich.com`
    const projectDesc = truncateDesc(`${project.tagline.en} ${project.description.en}`, 158)
    const projectOgDesc = truncateDesc(project.tagline.en, 140)
    const projectJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        personNode,
        websiteNode,
        buildProjectSchemaNode(project),
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Portfolio', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: project.title, item: projectUrl },
          ],
        },
      ],
    }

    const projectHead = buildSeoHead({
      title: projectTitle,
      description: projectDesc,
      canonical: projectUrl,
      ogType: 'article',
      ogUrl: projectUrl,
      ogTitle: `${project.title} — Sirawich Ingkawatcharakul`,
      ogDescription: projectOgDesc,
      ogImage: `${SITE_URL}${project.cover}`,
      ogImageWidth: 1280,
      ogImageHeight: 800,
      ogImageAlt: `${project.title} — ${project.tagline.en}`,
      jsonLd: projectJsonLd,
    })

    await writeHtmlFile(
      path.join('project', project.slug, 'index.html'),
      renderTemplate(template, projectHead, buildProjectBody(project, nextProject)),
    )
  }

  // 4. dist/404.html
  const notFoundHead = buildSeoHead({
    title: 'Page Not Found (404) — sirawich.com',
    description: 'The requested page could not be found on sirawich.com.',
    canonical: null,
    robots: 'noindex',
    ogUrl: null,
    ogTitle: 'Page Not Found (404) — sirawich.com',
    ogDescription: 'The requested page could not be found on sirawich.com.',
    jsonLd: null,
  })
  await writeHtmlFile('404.html', renderTemplate(template, notFoundHead, build404Body()))

  // 5. dist/sitemap.xml
  await writeHtmlFile('sitemap.xml', buildSitemapXml())

  const totalHtml = 1 + 1 + PROJECTS.length + 1
  console.log(
    `[prerender] Generated ${totalHtml} static HTML pages (/, /about, ${PROJECTS.length} projects, 404.html) + sitemap.xml (${PROJECTS.length + 3} URLs).`,
  )
}

main().catch((err) => {
  console.error('[prerender] Failed:', err)
  process.exit(1)
})

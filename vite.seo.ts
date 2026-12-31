import { runnerImport, type Plugin } from 'vite'

/** The address search engines should list. Vercel also serves copies of the site under other names. */
const SITE = 'https://shawnryan.vercel.app'

type Resume = typeof import('./src/resume')
type Project = Resume['projects'][number]

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const person = { '@id': `${SITE}/#person` }
const website = { '@id': `${SITE}/#website` }

function homeData({ profile, education, skills, languages }: Resume, description: string) {
  const [city, region] = profile.location.split(', ')
  const known = ['Front-End & Mobile', 'Programming Languages', 'Databases']
  return [
    { '@type': 'WebSite', ...website, url: `${SITE}/`, name: profile.name, description, inLanguage: 'en', author: person },
    { '@type': 'ProfilePage', '@id': `${SITE}/#page`, url: `${SITE}/`, name: `${profile.name} — Software Engineer`, isPartOf: website, mainEntity: person },
    {
      '@type': 'Person',
      ...person,
      name: profile.name,
      alternateName: 'Shawn Ryan Nacario',
      url: `${SITE}/`,
      image: `${SITE}/shawn-portrait.webp`,
      jobTitle: 'Software Engineer',
      address: { '@type': 'PostalAddress', addressLocality: city, addressRegion: region, addressCountry: 'PH' },
      affiliation: { '@type': 'CollegeOrUniversity', name: education[0].school },
      knowsAbout: skills.filter(group => known.includes(group.name)).flatMap(group => group.items),
      knowsLanguage: languages,
      sameAs: profile.links.map(link => link.href),
    },
  ]
}

function projectData(project: Project, { profile }: Resume) {
  const url = `${SITE}/projects/${project.slug}`
  const me = { '@type': 'Person', ...person, name: profile.name, url: `${SITE}/` }
  return [
    {
      '@type': 'CreativeWork',
      '@id': `${url}#project`,
      url,
      name: project.name,
      headline: project.category,
      description: project.highlight,
      keywords: project.stack,
      image: project.screenshots?.map(({ src }) => `${SITE}/${src.split('/').pop()}`),
      // The featured apps were built with a team; the rest are Shawn's own.
      [project.featured ? 'contributor' : 'author']: me,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: profile.name, item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: project.name, item: url },
      ],
    },
  ]
}

/** Adds the page's own address and its JSON-LD, the facts search engines read. */
function describe(html: string, url: string, graph: object[]) {
  // "<" is escaped so text can never close the script tag.
  const data = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  return html.replace('</head>', () => `  <link rel="canonical" href="${url}">
    <meta property="og:url" content="${url}">
    <script type="application/ld+json">${data}</script>
  </head>`)
}

/** Swaps a value in the built page, and stops the build if the page no longer has it. */
function swap(html: string, pattern: RegExp, value: string) {
  if (!pattern.test(html)) throw new Error(`vite.seo.ts: ${pattern} is missing from index.html`)
  return html.replace(pattern, (_, before: string, after: string) => before + escapeHtml(value) + after)
}

/**
 * At build time, from src/resume.ts: a page file per project with its own title, description and address,
 * JSON-LD on every page, and sitemap.xml. A new project is included by itself.
 */
export function searchEngines(description: string): Plugin {
  return {
    name: 'search-engines',
    apply: 'build',
    enforce: 'post',
    async generateBundle(_, bundle) {
      const { module: resume } = await runnerImport<Resume>('./src/resume.ts')
      const index = bundle['index.html']
      if (index?.type !== 'asset') throw new Error('vite.seo.ts: index.html was not built')
      const shell = String(index.source)
      index.source = describe(shell, `${SITE}/`, homeData(resume, description))

      for (const project of resume.projects) {
        // The same title App.tsx sets when the page is opened from a link.
        const title = `${project.name} — ${resume.profile.name}`
        let html = swap(shell, /(<title>)[^<]*(<\/title>)/, title)
        html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, title)
        html = swap(html, /(<meta name="description" content=")[^"]*(")/, project.highlight)
        html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, project.highlight)
        this.emitFile({
          type: 'asset',
          fileName: `projects/${project.slug}/index.html`,
          source: describe(html, `${SITE}/projects/${project.slug}`, projectData(project, resume)),
        })
      }

      const pages = [`${SITE}/`, ...resume.projects.map(project => `${SITE}/projects/${project.slug}`)]
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(page => `  <url><loc>${page}</loc></url>`).join('\n')}\n</urlset>\n`,
      })
    },
  }
}

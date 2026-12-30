import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { build } from 'vite'

await build({
  build: {
    ssr: 'src/prerender.tsx',
    outDir: 'node_modules/.tmp/prerender',
    copyPublicDir: false,
    emptyOutDir: true,
    rolldownOptions: { output: { entryFileNames: 'pages.mjs' } },
  },
})
const { pages } = await import('../node_modules/.tmp/prerender/pages.mjs')
const shell = await readFile('dist/index.html', 'utf8')
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
for (const page of pages) {
  const { slug, url, path, markup, index, image } = page
  const title = escape(page.title)
  const description = escape(page.description)
  if (!markup.includes('<h1') || !shell.includes('<div id="root"></div>'))
    throw Error('Missing HTML for ' + slug)
  const head = [
    '<title>' + title + '</title>',
    '<meta name="description" content="' + description + '">',
    '<meta name="robots" content="' +
      (index ? 'index,follow,max-image-preview:large' : 'noindex,follow') +
      '">',
    slug !== '404' && '<link rel="canonical" href="' + url + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="en_MT">',
    '<meta property="og:site_name" content="DrivenGloss Detailing">',
    '<meta property="og:url" content="' + url + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    ...Object.entries({ title, description, image }).flatMap(([key, value]) => [
      '<meta property="og:' + key + '" content="' + value + '">',
      '<meta name="twitter:' + key + '" content="' + value + '">',
    ]),
    !slug && '<link rel="preload" as="image" href="/assets/hero-main-v2.webp" fetchpriority="high">',
    index &&
      '<script type="application/ld+json">' +
        JSON.stringify(page.schema).replaceAll('<', '\\u003c') +
        '</script>',
  ]
    .filter(Boolean)
    .join('\n')
  const document = shell
    .replace(/<title>.*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root" data-page="' + slug + '">' + markup + '</div>')
  const folder = slug === '404' ? 'dist/' : 'dist' + path
  await mkdir(folder, { recursive: true })
  await writeFile(folder + (slug === '404' ? '404.html' : 'index.html'), document)
}
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .filter((p) => p.index)
      .map((p) => '<url><loc>' + p.url + '</loc></url>')
      .join('\n') +
    '\n</urlset>\n',
)

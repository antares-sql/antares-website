import type { SearchEntry } from '~/libs/siteSearch'

/**
 * Search index of one language (/search/it.json), prerendered as a static file (see nitro.prerender in nuxt.config.ts)
 * and downloaded by SiteSearch.vue when the search opens. One entry per heading of every Markdown page;
 * a page not translated yet is indexed with its English text, as its localized URL shows it.
 */
export default defineEventHandler(async (event): Promise<SearchEntry[]> => {
  const { locales, defaultLocale } = useRuntimeConfig(event).public.i18n
  const codes = (locales as { code: string }[]).map(locale => locale.code)
  const code = getRouterParam(event, 'file')?.replace(/\.json$/, '') ?? ''
  if (!codes.includes(code)) {
    throw createError({ statusCode: 404, statusMessage: 'Unknown language' })
  }

  const sections = await queryCollectionSearchSections(event, 'pages', { ignoredTags: ['style'] })

  // Sections by English path of their page, for the language of the content
  const pagesOf = (language: string) => {
    const pages = new Map<string, typeof sections>()
    for (const section of sections) {
      const path = section.id.split('#')[0]!
      const folder = path.split('/')[1]!
      const pageLanguage = folder !== defaultLocale && codes.includes(folder) ? folder : defaultLocale
      if (pageLanguage !== language) {
        continue
      }
      const englishPath = language === defaultLocale ? path : path.slice(language.length + 1)
      pages.set(englishPath, [...(pages.get(englishPath) ?? []), section])
    }
    return pages
  }
  const pages = new Map([...pagesOf(defaultLocale), ...(code === defaultLocale ? [] : pagesOf(code))])

  return [...pages].flatMap(([path, pageSections]) => {
    // Guides start from the title of their section: /docs/connections/ssl → Connections
    const parentPath = path.match(/^(\/docs\/[^/]+)\/./)?.[1]
    const parent = parentPath && pages.get(parentPath)?.[0]?.title
    return pageSections.map(section => ({
      path,
      hash: section.id.split('#')[1],
      title: section.title,
      parents: [...(parent ? [parent] : []), ...section.titles],
      text: section.content.replace(/\s+/g, ' ')
    }))
  })
})

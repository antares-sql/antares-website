export interface DocsLink {
  title: string
  path: string
  description?: string
}

export interface DocsSection extends DocsLink {
  /** Pages of the section, without its overview (the section path itself) */
  pages: DocsLink[]
}

/**
 * Guides under content/docs/, one section per folder: the folder's index.md is the overview and gives the section
 * its title, the other files are its pages. Order with numeric prefixes on the file names (1.ollama.md):
 * they don't appear in the URLs.
 */
export const useDocsNavigation = async () => {
  const { data } = await useAsyncData('docs-navigation', () =>
    queryCollectionNavigation('pages', ['description'])
  )

  const sections = computed<DocsSection[]>(() => {
    const docs = (data.value ?? []).find(item => item.path === '/docs')

    return (docs?.children ?? []).map(item => ({
      title: item.title,
      path: item.path,
      description: item.description as string | undefined,
      pages: (item.children ?? [])
        .filter(page => page.path !== item.path)
        .map(page => ({
          title: page.title,
          path: page.path,
          description: page.description as string | undefined
        }))
    }))
  })

  return { sections }
}

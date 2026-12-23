import type { ContentNavigationItem } from '@nuxt/content'

export interface DocsLink {
  title: string
  path: string
  description?: string
  /** Feature not in the latest stable version yet (see useNextRelease) */
  nextRelease?: boolean
}

export interface DocsSection extends DocsLink {
  /** Pages of the section, without its overview (the section path itself) */
  pages: DocsLink[]
}

/**
 * Guides under content/docs/, one section per folder: the folder's index.md is the overview and gives the section
 * its title, the other files are its pages. Order with numeric prefixes on the file names (1.ollama.md):
 * they don't appear in the URLs.
 *
 * The English guides give the structure; the translations in content/<locale>/docs/ give titles and descriptions.
 * A page not translated yet keeps its English title, and its localized URL shows the English text (see [...slug].vue).
 */
export const useDocsNavigation = async () => {
  const { locale, defaultLocale } = useI18n()
  const localePath = useLocalePath()

  const { data } = await useAsyncData('docs-navigation', () =>
    queryCollectionNavigation('pages', ['description'])
  )

  const sections = computed<DocsSection[]>(() => {
    const tree = data.value ?? []
    const docs = tree.find(item => item.path === '/docs')

    // Translated items by their English path
    const translated = new Map<string, ContentNavigationItem>()
    if (locale.value !== defaultLocale) {
      const prefix = `/${locale.value}`
      const walk = (items: ContentNavigationItem[]) => {
        for (const item of items) {
          translated.set(item.path.slice(prefix.length) || '/', item)
          walk(item.children ?? [])
        }
      }
      walk(tree.find(item => item.path === prefix)?.children ?? [])
    }

    const link = (item: ContentNavigationItem): DocsLink => {
      const local = translated.get(item.path) ?? item
      return {
        title: local.title,
        path: localePath(item.path),
        description: local.description as string | undefined,
        nextRelease: isNextRelease(item.path)
      }
    }

    return (docs?.children ?? []).map(item => ({
      ...link(item),
      pages: (item.children ?? [])
        .filter(page => page.path !== item.path)
        .map(link)
    }))
  })

  return { sections }
}

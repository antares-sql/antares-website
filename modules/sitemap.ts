import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { SitemapStream, streamToPromise } from 'sitemap'
import { defineNuxtModule } from '@nuxt/kit'

export default defineNuxtModule({
  meta: {
    name: 'sitemap',
    version: '0.0.3',
    configKey: 'sitemap',
    compatibility: { nuxt: '>=4.0.0' }
  },
  defaults: {
    hostname: 'http://localhost:3000'
  },
  setup (options, nuxt) {
    // Pages that must not be listed even though they are prerendered
    const EXCLUDED_PATHS = ['/200.html', '/404.html', '/theme-editor', '/stats', '/store/apps/9nhtb9sq51r1']

    // Languages of @nuxtjs/i18n: the default one at the root, the others under /<code>/
    const i18n = (nuxt.options as { i18n?: { defaultLocale?: string, locales?: { code: string, language?: string }[] } }).i18n
    const defaultLocale = i18n?.defaultLocale ?? 'en'
    const locales = (i18n?.locales ?? []).map(locale => ({ code: locale.code, lang: locale.language ?? locale.code }))
    const prefixOf = (code: string) => code === defaultLocale ? '' : `/${code}`
    // /it/docs/ → [locale it, /docs/]
    const splitLocale = (path: string) => {
      const locale = locales.find(l => l.code !== defaultLocale && path.startsWith(`/${l.code}/`))
      return locale ? { code: locale.code, base: path.slice(locale.code.length + 1) } : { code: defaultLocale, base: path }
    }

    nuxt.hook('nitro:init', (nitro) => {
      // A set: /downloads and /downloads/ are prerendered as two routes
      const paths = new Set<string>()

      nitro.hooks.hook('prerender:route', (route) => {
        const isPage = route.contentType?.includes('text/html')
        const isExcluded = EXCLUDED_PATHS.some(path => route.route.startsWith(path))

        // e.g. a guide not translated yet, which shows the English text
        const isNoindex = /<meta[^>]+name="robots"[^>]+content="noindex/.test(route.contents ?? '')

        if (isPage && !route.error && !isExcluded && !isNoindex) {
          // GitHub Pages redirects /about to /about/: list the final URLs
          paths.add(route.route.replace(/\/?$/, '/'))
        }
      })

      nitro.hooks.hook('prerender:done', async () => {
        if (!paths.size) {
          return
        }

        // Every URL lists its translations (hreflang), x-default being the default language
        const items = [...paths].sort().map((url) => {
          const { base } = splitLocale(url)
          const variants = locales.filter(l => paths.has(prefixOf(l.code) + base))
          if (variants.length < 2) {
            return { url }
          }
          // pt-BR is also announced as plain pt, as the hreflang links in the pages do
          const links = variants.flatMap(l => [l.lang, ...(l.lang.includes('-') ? [l.lang.split('-')[0]] : [])]
            .map(lang => ({ lang, url: prefixOf(l.code) + base })))
          if (paths.has(base)) {
            links.push({ lang: 'x-default', url: base })
          }
          return { url, links }
        })

        // https://github.com/ekalinin/sitemap.js#generate-a-one-time-sitemap-from-a-list-of-urls
        const stream = new SitemapStream({ hostname: options.hostname })
        const sitemap = await streamToPromise(Readable.from(items).pipe(stream))

        const publicDir = nitro.options.output.publicDir
        mkdirSync(publicDir, { recursive: true })
        writeFileSync(join(publicDir, 'sitemap.xml'), sitemap.toString())
        nitro.logger.success('sitemap.xml created')
      })
    })
  }
})

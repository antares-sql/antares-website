/**
 * Guide sections or pages of features that are not in the latest stable version yet: their pages show a notice
 * and the docs index a badge. Remove a section from the list once a stable release includes it.
 */
const NEXT_RELEASE_SECTIONS = ['/docs/charts', '/docs/insert-rows', '/docs/import-export/files', '/docs/import-export/copy', '/docs/query-plans', '/docs/connections/duckdb', '/docs/schema-comparison', '/docs/table-data']

/** Whether the page at this English path (without the locale prefix) belongs to a section of the list */
export const isNextRelease = (englishPath: string) =>
  NEXT_RELEASE_SECTIONS.some(section => englishPath === section || englishPath.startsWith(`${section}/`))

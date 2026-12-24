export interface SearchEntry {
  /** English path of the page, without locale prefix and trailing slash */
  path: string
  /** Id of the heading, missing for the top of the page */
  hash?: string
  title: string
  /** Titles above the entry: section, page, headings */
  parents: string[]
  text: string
}

/** Piece of a text, `hit` when it matches the query */
export interface TextPart {
  text: string
  hit: boolean
}

export interface SearchResult extends SearchEntry {
  titleParts: TextPart[]
  snippet: TextPart[]
}

const MAX_RESULTS = 20
const SNIPPET_BEFORE = 40
const SNIPPET_LENGTH = 160

/**
 * Lower case without accents. Every character keeps its position (the ones that would change length stay as they are),
 * so a match in the folded text can be highlighted in the original.
 */
export const fold = (text: string) => Array.from({ length: text.length }, (_, i) => {
  const char = text[i]!
  const folded = char.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace('ł', 'l')
  return folded.length === 1 ? folded : char
}).join('')

const isWordStart = (text: string, index: number) => index === 0 || !/[\p{L}\p{N}]/u.test(text[index - 1]!)

/** Points of a term in a text: `start` at the beginning of a word, `inside` anywhere else, 0 if missing */
const score = (text: string, term: string, start: number, inside: number) => {
  let index = text.indexOf(term)
  if (index < 0) {
    return 0
  }
  while (index >= 0) {
    if (isWordStart(text, index)) {
      return start
    }
    index = text.indexOf(term, index + 1)
  }
  return inside
}

const highlight = (text: string, terms: string[]): TextPart[] => {
  const folded = fold(text)
  const hits = new Array<boolean>(text.length).fill(false)
  for (const term of terms) {
    for (let index = folded.indexOf(term); index >= 0; index = folded.indexOf(term, index + term.length)) {
      hits.fill(true, index, index + term.length)
    }
  }
  const parts: TextPart[] = []
  for (let i = 0; i < text.length; i++) {
    const last = parts.at(-1)
    if (last && last.hit === hits[i]) {
      last.text += text[i]
    } else {
      parts.push({ text: text[i]!, hit: hits[i]! })
    }
  }
  return parts
}

const snippetOf = (text: string, folded: string, terms: string[]) => {
  const indexes = terms.map(term => folded.indexOf(term)).filter(index => index >= 0)
  let start = Math.max(0, Math.min(...(indexes.length ? indexes : [0])) - SNIPPET_BEFORE)
  // Start from a whole word, when there is a space before the match (not in Chinese and Japanese)
  const space = start ? text.slice(start, start + SNIPPET_BEFORE).indexOf(' ') : -1
  start += space + 1
  const end = start + SNIPPET_LENGTH
  return `${start ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`
}

/** Prepares the entries once, then finds the ones with every word of the query: titles first, then the text */
export const createSearch = (entries: SearchEntry[]) => {
  const items = entries.map(entry => ({
    entry,
    title: fold(entry.title),
    parents: fold(entry.parents.join(' ')),
    text: fold(entry.text)
  }))

  return (query: string): SearchResult[] => {
    const terms = [...new Set(fold(query.normalize('NFC')).split(/\s+/).filter(Boolean))]
    if (!terms.length) {
      return []
    }
    const phrase = terms.join(' ')

    return items
      .map((item) => {
        let total = 0
        for (const term of terms) {
          const points = score(item.title, term, 20, 8) + score(item.parents, term, 6, 2) + score(item.text, term, 3, 1)
          if (!points) {
            return { item, total: 0 }
          }
          total += points
        }
        if (item.title === phrase) {
          total += 20
        }
        // The top of a page before its paragraphs
        if (!item.entry.hash) {
          total += 5
        }
        return { item, total }
      })
      .filter(({ total }) => total > 0)
      .sort((a, b) => b.total - a.total)
      .slice(0, MAX_RESULTS)
      .map(({ item: { entry, text } }) => ({
        ...entry,
        titleParts: highlight(entry.title, terms),
        snippet: highlight(snippetOf(entry.text, text, terms), terms)
      }))
  }
}

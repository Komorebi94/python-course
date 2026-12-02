import { foundations } from './foundations.js'
import { flow } from './flow.js'
import { advanced } from './advanced.js'
import { language } from './language.js'
import { tips } from './tips.js'
import { foundationVariants } from './variants/foundations.js'
import { flowVariants } from './variants/flow.js'
import { advancedVariants } from './variants/advanced.js'
import { languageVariants } from './variants/language.js'

const docs = 'https://docs.python.org/3.15'
export const officialReference = docs + '/reference/'
export const grammarReference = officialReference + 'grammar.html'
export const releaseReference = docs + '/whatsnew/3.15.html'

const variants = {
  ...foundationVariants, ...flowVariants, ...advancedVariants, ...languageVariants,
}

export const chapters = [...foundations, ...flow, ...advanced, ...language, tips].map((chapter) => ({
  ...chapter,
  reference: new URL(chapter.reference, officialReference).href,
  topics: chapter.topics.map(([id, title, tags, description, code, note, since]) => {
    const [variantTitle, variantDescription, variantCode, variantSince] = variants[id] ?? []
    const variant = variantCode
      ? { title: variantTitle, description: variantDescription, code: variantCode, since: variantSince }
      : undefined
    return { id, title, tags, description, code, note, since, variant }
  }),
}))

const browserPythonVersion = '3.14'

export function getUnavailableReason({ code, since }, wasm = globalThis.WebAssembly) {
  if (since && since.localeCompare(browserPythonVersion, 'en', { numeric: true }) > 0) {
    return `此示例需要 Python ${since}，页面运行环境为 Python ${browserPythonVersion}。`
  }
  if (code.includes('asyncio.run(') && !(wasm?.Suspending && wasm.promising)) {
    return '当前浏览器缺少 asyncio.run() 所需的 WebAssembly JSPI 支持，可复制到本地 Python 运行。'
  }
}

const normalize = (text) => text.normalize('NFKC').toLowerCase()

export const topics = chapters.flatMap((chapter) => chapter.topics.map((topic) => ({
  ...topic,
  chapter,
  searchTitle: normalize(topic.title),
  searchTags: normalize([topic.tags, topic.variant?.title].join(' ')),
  searchText: normalize([
    topic.title, topic.tags, topic.description, topic.code, topic.note, topic.since, chapter.title,
    topic.variant?.title, topic.variant?.description, topic.variant?.code,
  ].join(' ')),
})))

export function searchTopics(query) {
  const terms = normalize(query).trim().split(/\s+/u).filter(Boolean)
  if (!terms.length) return []

  return topics
    .filter((topic) => terms.every((term) => topic.searchText.includes(term)))
    .map((topic) => {
      const score = terms.reduce((total, term) =>
        total + (topic.searchTitle.includes(term) ? 4 : 0) + (topic.searchTags.includes(term) ? 2 : 0), 0)
      return { topic, score }
    })
    .sort((left, right) => right.score - left.score)
    .map(({ topic }) => topic)
}

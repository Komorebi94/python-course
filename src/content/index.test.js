import assert from 'node:assert/strict'
import test from 'node:test'
import { chapters, getUnavailableReason, searchTopics, topics } from './index.js'

test('语法条目都有可搜索的写法对照和唯一的条目链接', () => {
  assert.equal(new Set(topics.map(({ id }) => id)).size, topics.length)
  assert.ok(chapters.some(({ id }) => id === 'tips'))

  for (const chapter of chapters.filter(({ id }) => id !== 'tips')) {
    for (const { id, variant } of chapter.topics) {
      assert.ok(variant?.title && variant.description && variant.code, id)
      assert.ok(searchTopics(variant.title).some((result) => result.id === id), id)
    }
  }
})

test('搜索可匹配写法对照、实用技巧和全角关键词', () => {
  assert.ok(searchTopics('format_map').some(({ id }) => id === 'f-strings'))
  assert.ok(searchTopics('保留原顺序').some(({ id }) => id === 'dedup'))
  assert.equal(searchTopics('ＭＡＴＣＨ')[0].id, 'match')
  assert.deepEqual(searchTopics('zz-no-result'), [])
})

test('为每个需要 Python 3.15 的正文和对照说明运行限制', () => {
  const newerTopics = ['frozendict', 'comprehension-unpacking', 'lazy-imports', 'typed-dict-extra']
  const jspi = { Suspending() {}, promising() {} }
  for (const topic of topics) {
    for (const example of [topic, topic.variant].filter(Boolean)) {
      const reason = getUnavailableReason(example, jspi)
      if (newerTopics.includes(topic.id)) assert.match(reason, /需要 Python 3\.15/)
      else assert.equal(reason, undefined, topic.id)
    }
  }
})

test('浏览器缺少 JSPI 时提示 asyncio.run 的运行条件', () => {
  const asyncChapter = chapters.find(({ id }) => id === 'async')
  for (const topic of asyncChapter.topics) {
    assert.match(getUnavailableReason(topic, {}), /JSPI/)
    assert.match(getUnavailableReason(topic.variant, {}), /JSPI/)
  }
  const comments = topics.find(({ id }) => id === 'comments')
  assert.equal(getUnavailableReason(comments.variant, {}), undefined)
})

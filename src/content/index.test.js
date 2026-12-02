import assert from 'node:assert/strict'
import test from 'node:test'
import { chapters, searchTopics, topics } from './index.js'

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

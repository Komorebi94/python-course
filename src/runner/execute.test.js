import assert from 'node:assert/strict'
import { before, test } from 'node:test'
import { loadPyodide } from 'pyodide'
import { topics } from '../content/index.js'
import { executeScript } from './execute.js'

let python
before(async () => { python = await loadPyodide() })

test('文档字符串和脚本入口在实际 Python 环境中输出课程示例的结果', async () => {
  for (const [id, output] of [
    ['comments', '返回允许的重试次数。\n'],
    ['entrypoint', 'Python 手册 example.py\n'],
  ]) {
    const { variant } = topics.find((topic) => topic.id === id)
    assert.deepEqual(await executeScript(python, variant.code), { status: 'success', output })
  }
})

test('Python 异常保留此前的标准输出、错误输出和原脚本行号', async () => {
  const result = await executeScript(python, [
    'import sys',
    'print("开始", end="")',
    'print("提示", file=sys.stderr)',
    'raise ValueError("演示错误")',
  ].join('\n'))
  assert.equal(result.status, 'error')
  assert.ok(result.output.startsWith('开始提示\nTraceback'))
  assert.match(result.output, /File "example\.py", line 4/)
  assert.match(result.output, /ValueError: 演示错误\n$/)
})

import assert from 'node:assert/strict'
import test from 'node:test'
import { runExample } from './client.js'

globalThis.__PYODIDE_ASSET_DIR__ = 'pyodide-test/'
globalThis.document = { baseURI: 'https://example.org/course/#first/example' }

class TestWorker {
  constructor() { TestWorker.latest = this }
  postMessage(message) { this.request = message }
  terminate() { this.terminated = true }
  reply(status, output = '') { this.onmessage({ data: { status, output } }) }
}
globalThis.Worker = TestWorker

function start(code) {
  const updates = []
  const stop = runExample(code, (update) => updates.push(update))
  return { worker: TestWorker.latest, updates, stop }
}

test('从 Pages 子目录加载环境并传回当前示例的输出', () => {
  const code = 'print("课程")'
  const { worker, updates, stop } = start(code)
  assert.deepEqual(worker.request, { code, indexURL: 'https://example.org/course/pyodide-test/' })
  worker.reply('running')
  worker.reply('success', '课程\n')
  stop()
  assert.equal(worker.terminated, true)
  assert.deepEqual(updates, [
    { status: 'loading', output: '' },
    { status: 'running', output: '' },
    { status: 'success', output: '课程\n' },
  ])
})

test('开始另一示例会停止前一项，旧消息和旧停止按钮不影响当前任务', () => {
  const first = start('while True: pass')
  const second = start('print(2)')
  first.worker.reply('success', '延迟输出')
  first.stop()
  assert.equal(first.worker.terminated, true)
  assert.equal(first.updates.at(-1).status, 'stopped')
  assert.equal(second.updates.at(-1).status, 'loading')
  second.stop()
  assert.equal(second.worker.terminated, true)
  assert.equal(second.updates.at(-1).status, 'stopped')
})

test('环境加载和代码执行分别计时，超时或失败后可重试', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const loading = start('pass')
  t.mock.timers.tick(120_000)
  assert.equal(loading.worker.terminated, true)
  assert.match(loading.updates.at(-1).output, /加载超时/)

  const executing = start('while True: pass')
  t.mock.timers.tick(119_000)
  executing.worker.reply('running')
  t.mock.timers.tick(1_000)
  assert.equal(executing.updates.at(-1).status, 'running')
  t.mock.timers.tick(14_000)
  assert.equal(executing.worker.terminated, true)
  assert.match(executing.updates.at(-1).output, /运行超时/)

  const failed = start('pass')
  failed.worker.onerror()
  assert.equal(failed.updates.at(-1).status, 'error')
  assert.equal(failed.worker.terminated, true)
  const retry = start('pass')
  retry.worker.reply('success')
  assert.equal(retry.updates.at(-1).status, 'success')
})

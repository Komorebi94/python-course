const loadTimeoutMs = 120_000
const executionTimeoutMs = 15_000
let stopActiveRun

export function runExample(code, onUpdate) {
  stopActiveRun?.()
  let worker
  let timer
  let finished = false

  function finish(status, output = '') {
    if (finished) return
    finished = true
    clearTimeout(timer)
    worker?.terminate()
    stopActiveRun = undefined
    onUpdate({ status, output })
  }

  const stop = () => finish('stopped')
  stopActiveRun = stop
  onUpdate({ status: 'loading', output: '' })

  try {
    worker = new Worker(new URL('./python.worker.js', import.meta.url), { type: 'module' })
    worker.onerror = () => finish('error', 'Python 运行器启动失败，请刷新页面后重试。')
    worker.onmessage = ({ data }) => {
      if (finished) return
      if (data.status === 'running') {
        clearTimeout(timer)
        timer = setTimeout(() => finish('error', '运行超时，示例已停止。'), executionTimeoutMs)
        onUpdate({ status: 'running', output: '' })
      } else {
        finish(data.status, data.output)
      }
    }
    timer = setTimeout(() => finish('error', 'Python 环境加载超时，请检查网络后重试。'), loadTimeoutMs)
    const indexURL = new URL(__PYODIDE_ASSET_DIR__, document.baseURI).href
    worker.postMessage({ code, indexURL })
  } catch {
    finish('error', '无法启动 Python 运行器，请使用支持 Web Worker 和 WebAssembly 的浏览器。')
  }
  return stop
}

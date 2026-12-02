import { executeScript } from './execute.js'

// The worker is created for one example, giving each script its own modules and filesystem.
self.onmessage = async ({ data: { code, indexURL } }) => {
  let python
  try {
    const moduleURL = new URL('pyodide.mjs', indexURL).href
    const { loadPyodide } = await import(/* @vite-ignore */ moduleURL)
    python = await loadPyodide({ indexURL })
  } catch {
    self.postMessage({ status: 'error', output: '无法加载 Python 环境，请检查网络后重试。' })
    return
  }

  self.postMessage({ status: 'running' })
  try {
    self.postMessage(await executeScript(python, code))
  } catch (error) {
    self.postMessage({ status: 'error', output: error.message })
  }
}

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import pyodide from 'pyodide/package.json' with { type: 'json' }

const runtimeDirectory = `pyodide-${pyodide.version}`
const runtimeFiles = ['pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json']

export default defineConfig({
  base: './',
  define: { __PYODIDE_ASSET_DIR__: JSON.stringify(runtimeDirectory + '/') },
  worker: { format: 'es' },
  plugins: [
    vue(),
    viteStaticCopy({
      targets: [{
        src: runtimeFiles.map((file) => 'node_modules/pyodide/' + file),
        dest: runtimeDirectory,
        rename: { stripBase: true },
      }],
    }),
  ],
})

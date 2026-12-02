<script setup>
import { computed, onUnmounted, ref } from 'vue'
import Prism from 'prismjs'
import 'prismjs/components/prism-python'
import Icon from './Icon.vue'
import { runExample } from '../runner/client.js'

const props = defineProps({
  code: { type: String, required: true },
  hero: Boolean,
  unavailableReason: String,
})

function flatten(tokens, inherited = '') {
  return tokens.flatMap((token) => {
    if (typeof token === 'string') return [{ text: token, style: inherited }]

    const style = token.type
    const content = Array.isArray(token.content) ? token.content : [token.content]
    return flatten(content, style)
  })
}

const tokens = computed(() => flatten(Prism.tokenize(props.code, Prism.languages.python)))
const lineCount = computed(() => props.code.split('\n').length)
const feedback = ref('')
let feedbackTimer
const execution = ref({ status: 'idle', output: '' })
const isRunning = computed(() => ['loading', 'running'].includes(execution.value.status))
const executionLabel = computed(() => ({
  idle: '',
  loading: '正在加载 Python 环境…',
  running: '正在运行…',
  success: execution.value.output ? '运行结果' : '运行完成，无输出',
  error: '运行失败',
  stopped: '已停止运行',
})[execution.value.status])
let stopExecution

function toggleExecution() {
  if (isRunning.value) {
    stopExecution()
    return
  }
  stopExecution = runExample(props.code, (update) => { execution.value = update })
}

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    feedback.value = '已复制'
  } catch {
    feedback.value = '复制失败，请选中代码手动复制'
  }
  clearTimeout(feedbackTimer)
  feedbackTimer = setTimeout(() => { feedback.value = '' }, 2400)
}

onUnmounted(() => {
  clearTimeout(feedbackTimer)
  stopExecution?.()
})
</script>

<template>
  <figure class="code-block" :class="{ 'hero-code': hero }">
    <figcaption class="code-toolbar">
      <span v-if="hero" class="file-label"><i></i><i></i><i></i><span>hello.py</span></span>
      <span v-else class="file-label"><Icon name="terminal" :size="16" /> Python</span>
      <div class="code-actions">
        <span v-if="unavailableReason" class="run-unavailable">{{ unavailableReason }}</span>
        <button v-else type="button" class="code-action run-button" @click="toggleExecution">
          <Icon :name="isRunning ? 'stop' : 'play'" :size="15" />
          {{ isRunning ? '停止' : '运行' }}
        </button>
        <button type="button" class="code-action copy-button" @click="copy">
          <Icon :name="feedback === '已复制' ? 'check' : 'copy'" :size="15" />
          {{ feedback === '已复制' ? feedback : '复制代码' }}
        </button>
      </div>
    </figcaption>
    <div class="code-body">
      <div class="line-numbers" aria-hidden="true"><span v-for="number in lineCount" :key="number">{{ number }}</span></div>
      <pre tabindex="0" aria-label="Python 代码示例"><code><template v-for="(token, index) in tokens" :key="index"><span v-if="token.style" :class="'token ' + token.style">{{ token.text }}</span><template v-else>{{ token.text }}</template></template></code></pre>
    </div>
    <div :class="execution.status === 'idle' ? 'sr-only' : 'execution-result'" :data-status="execution.status">
      <div role="status">{{ executionLabel }}</div>
      <pre v-if="execution.output" tabindex="0" aria-label="Python 运行输出">{{ execution.output }}</pre>
    </div>
    <span class="sr-only" role="status">{{ feedback }}</span>
    <p v-if="feedback.startsWith('复制失败')" class="copy-error">{{ feedback }}</p>
  </figure>
</template>

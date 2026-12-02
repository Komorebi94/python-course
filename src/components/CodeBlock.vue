<script setup>
import { computed, onUnmounted, ref } from 'vue'
import Prism from 'prismjs'
import 'prismjs/components/prism-python'
import Icon from './Icon.vue'

const props = defineProps({
  code: { type: String, required: true },
  hero: Boolean,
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

onUnmounted(() => clearTimeout(feedbackTimer))
</script>

<template>
  <figure class="code-block" :class="{ 'hero-code': hero }">
    <figcaption class="code-toolbar">
      <span v-if="hero" class="file-label"><i></i><i></i><i></i><span>hello.py</span></span>
      <span v-else class="file-label"><Icon name="terminal" :size="16" /> Python</span>
      <button type="button" class="copy-button" @click="copy">
        <Icon :name="feedback === '已复制' ? 'check' : 'copy'" :size="15" />
        {{ feedback === '已复制' ? feedback : '复制代码' }}
      </button>
    </figcaption>
    <div class="code-body">
      <div class="line-numbers" aria-hidden="true"><span v-for="number in lineCount" :key="number">{{ number }}</span></div>
      <pre tabindex="0" aria-label="Python 代码示例"><code><template v-for="(token, index) in tokens" :key="index"><span v-if="token.style" :class="'token ' + token.style">{{ token.text }}</span><template v-else>{{ token.text }}</template></template></code></pre>
    </div>
    <span class="sr-only" role="status">{{ feedback }}</span>
    <p v-if="feedback.startsWith('复制失败')" class="copy-error">{{ feedback }}</p>
  </figure>
</template>

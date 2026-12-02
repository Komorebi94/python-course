<script setup>
import { computed, nextTick, ref } from 'vue'
import { searchTopics } from '../content/index.js'
import Icon from './Icon.vue'

const emit = defineEmits(['navigate'])
const dialog = ref(null)
const input = ref(null)
const query = ref('')
const results = computed(() => searchTopics(query.value))
const suggestions = ['列表推导式', 'match', 'async', '装饰器', '3.15']

function open() {
  if (dialog.value.open) return
  query.value = ''
  dialog.value.showModal()
  input.value.focus()
}

async function useSuggestion(suggestion) {
  query.value = suggestion
  await nextTick()
  input.value.focus()
}

function select(event) {
  dialog.value.close()
  emit('navigate', event)
}

defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="search-dialog" aria-label="搜索语法手册" @click.self="dialog.close()">
    <div class="search-panel">
      <div class="search-dialog-field">
        <Icon name="search" :size="22" />
        <input ref="input" v-model="query" type="search" placeholder="搜索知识点、关键字或代码…"
          aria-label="搜索知识点、关键字或代码" autocomplete="off">
        <button class="icon-button" type="button" aria-label="关闭搜索" @click="dialog.close()"><Icon name="close" /></button>
      </div>
      <div v-if="!query.trim()" class="search-hints">
        <p>试试这些搜索</p>
        <div>
          <button v-for="suggestion in suggestions" :key="suggestion" type="button" @click="useSuggestion(suggestion)">
            {{ suggestion }}
          </button>
        </div>
      </div>
      <template v-else>
        <div class="search-count" role="status">{{ results.length ? results.length + ' 个知识点' : '没有匹配的知识点' }}</div>
        <p v-if="!results.length" class="search-empty">请试试更短的词、英文关键字或版本号。</p>
        <ul v-else class="search-results">
          <li v-for="topic in results" :key="topic.id">
            <a :href="'#' + topic.chapter.id + '/' + topic.id" @click="select">
              <span class="result-icon"><Icon :name="topic.chapter.icon" :size="19" /></span>
              <span><strong>{{ topic.title }}</strong><small>{{ topic.chapter.title }}</small></span>
              <Icon name="chevron" :size="16" />
            </a>
          </li>
        </ul>
      </template>
    </div>
  </dialog>
</template>

<script setup>
import { chapters } from '../content/index.js'
import Icon from './Icon.vue'

defineProps({ active: { type: String, default: '' } })
defineEmits(['navigate'])

const groups = [...new Set(chapters.map((chapter) => chapter.group))]
</script>

<template>
  <nav class="chapter-nav" aria-label="语法章节">
    <div class="sidebar-title">学习目录</div>
    <a href="#" class="side-link" :class="{ active: !active }"
      :aria-current="!active ? 'page' : undefined" @click="$emit('navigate', $event)">
      <Icon name="overview" :size="17" /> <span>概览</span>
    </a>
    <div v-for="group in groups" :key="group" class="nav-group">
      <h2>{{ group }}</h2>
      <a v-for="chapter in chapters.filter((item) => item.group === group)" :key="chapter.id"
        :href="'#' + chapter.id" class="side-link" :class="{ active: active === chapter.id }"
        :aria-current="active === chapter.id ? 'page' : undefined" @click="$emit('navigate', $event)">
        <Icon :name="chapter.icon" :size="17" /> <span>{{ chapter.title }}</span>
      </a>
    </div>
    <a class="side-reference" href="https://docs.python.org/3.15/reference/grammar.html" target="_blank" rel="noopener">
      <Icon name="book" :size="17" /> 完整语法文法 <Icon name="external" :size="14" />
    </a>
  </nav>
</template>

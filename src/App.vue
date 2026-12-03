<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import ChapterNav from './components/ChapterNav.vue'
import CodeBlock from './components/CodeBlock.vue'
import Icon from './components/Icon.vue'
import SearchDialog from './components/SearchDialog.vue'
import { chapters, getUnavailableReason, grammarReference, officialReference, releaseReference, topics } from './content/index.js'

const search = ref(null)
const menu = ref(null)
const route = ref(window.location.hash.slice(1))
const chapter = computed(() => chapters.find((item) => item.id === route.value.split('/')[0]))
const selectedTopic = computed(() => chapter.value?.topics.find((topic) => topic.id === route.value.split('/')[1]))
const chapterIndex = computed(() => chapters.indexOf(chapter.value))
const previous = computed(() => chapters[chapterIndex.value - 1])
const next = computed(() => chapters[chapterIndex.value + 1])

const heroCode = `# 从一行代码开始
def greet(name: str) -> str:
    # f-string 会把 name 的值填进问候语。
    return f"你好，{name}！"

# greet 返回字符串，print 再把它显示出来。
print(greet("Python"))
# 你好，Python！`

async function updateRoute(focusHeading = false) {
  route.value = window.location.hash.slice(1)
  document.title = chapter.value ? chapter.value.title + ' · Python 语法手册' : 'Python 语法手册'
  await nextTick()
  const scrollTarget = selectedTopic.value
    ? document.getElementById(selectedTopic.value.id)
    : route.value === 'chapters' ? document.getElementById('chapters') : null
  if (focusHeading) {
    const heading = scrollTarget?.querySelector('h2') ?? document.querySelector('main h1')
    heading?.focus({ preventScroll: true })
  }
  if (scrollTarget) scrollTarget.scrollIntoView({ block: 'start' })
  else window.scrollTo({ top: 0 })
}

function navigate(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const hash = event.currentTarget.getAttribute('href')
  if (hash.slice(1) !== window.location.hash.slice(1)) window.history.pushState(null, '', hash)
  updateRoute(true)
}

function skipToMain() {
  document.getElementById('main-content').focus()
}

function onHashChange() {
  updateRoute()
}

function onKey(event) {
  if (event.defaultPrevented || event.isComposing || menu.value?.open) return
  const typing = event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable]')
  if (((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') || (!typing && event.key === '/')) {
    event.preventDefault()
    search.value.open()
  }
}

function navigateFromMenu(event) {
  menu.value.close()
  navigate(event)
}

onMounted(() => {
  window.addEventListener('hashchange', onHashChange)
  window.addEventListener('keydown', onKey)
  updateRoute()
})

onUnmounted(() => {
  window.removeEventListener('hashchange', onHashChange)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <a class="skip-link" href="#main-content" @click.prevent="skipToMain">跳到主要内容</a>
  <header class="top-bar">
    <div class="top-inner">
      <div class="brand-area">
        <button class="mobile-menu icon-button" type="button" aria-label="打开学习目录" @click="menu.showModal()">
          <Icon name="menu" :size="22" />
        </button>
        <a class="brand" href="#" @click="navigate">
          <span class="brand-mark"><Icon name="logo" :size="24" /></span>
          <span>Python<span class="brand-domain"> 语法手册</span></span>
        </a>
      </div>
      <button class="search-trigger" type="button" aria-label="搜索语法手册" aria-keyshortcuts="/ Control+k Meta+k" @click="search.open()">
        <Icon name="search" :size="19" />
        <span>搜索知识点或关键字…</span>
        <kbd>/</kbd>
      </button>
      <a class="official-link" aria-label="Python 官方文档" :href="officialReference" target="_blank" rel="noopener">
        <Icon name="book" :size="18" /> <span>官方文档</span> <Icon class="external-icon" name="external" :size="15" />
      </a>
    </div>
  </header>

  <div class="layout">
    <aside class="desktop-sidebar"><ChapterNav :active="chapter?.id" @navigate="navigate" /></aside>
    <main id="main-content" tabindex="-1">
      <div v-if="!chapter" class="overview">
        <section class="hero" aria-labelledby="page-title">
          <div class="hero-copy">
            <a class="version-pill" :href="releaseReference" target="_blank" rel="noopener"><span></span> Python 3.15</a>
            <h1 id="page-title" tabindex="-1">Python 语法手册</h1>
            <p>从第一行代码到异步与泛型。按章节查阅语法，对照常见写法，练习日常编程技巧。</p>
            <div class="hero-actions">
              <a class="primary-button" href="#chapters" @click="navigate"><Icon name="book" :size="18" /> 浏览章节</a>
              <a class="secondary-button" href="#tips" @click="navigate"><Icon name="bolt" :size="17" /> 实用技巧</a>
            </div>
          </div>
          <CodeBlock :code="heroCode" hero />
        </section>

        <section id="chapters" class="chapter-directory" aria-labelledby="directory-title">
          <div class="section-heading">
            <div>
              <h2 id="directory-title" tabindex="-1">章节目录</h2>
              <p>选择主题，查阅语法说明和代码示例。</p>
            </div>
            <span class="directory-count">{{ chapters.length }} 个章节 <span>·</span> {{ topics.length }} 个知识点</span>
          </div>
          <div class="chapter-grid">
            <a v-for="item in chapters" :key="item.id" class="chapter-card" :data-group="item.group"
              :href="'#' + item.id" @click="navigate">
              <div class="card-top">
                <span class="chapter-icon"><Icon :name="item.icon" :size="23" /></span>
                <span class="card-count">{{ item.topics.length }} 个知识点</span>
              </div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
              <div class="card-topics">
                <span v-for="topic in item.topics.slice(0, 2)" :key="topic.id">{{ topic.title }}</span>
              </div>
            </a>
          </div>
        </section>
      </div>

      <div v-else class="chapter-page">
        <nav class="breadcrumb" aria-label="当前位置">
          <a href="#chapters" @click="navigate">章节目录</a>
          <Icon name="chevron" :size="14" />
          <span>{{ chapter.title }}</span>
        </nav>
        <header class="chapter-heading" :data-group="chapter.group">
          <span class="chapter-icon"><Icon :name="chapter.icon" :size="27" /></span>
          <div>
            <h1 tabindex="-1">{{ chapter.title }}</h1>
            <p>{{ chapter.description }}</p>
          </div>
        </header>
        <div class="reader-layout">
          <div class="articles">
            <article v-for="topic in chapter.topics" :id="topic.id" :key="chapter.id + '/' + topic.id" class="topic">
              <h2 tabindex="-1">
                <a :href="'#' + chapter.id + '/' + topic.id" @click="navigate">{{ topic.title }}<Icon name="link" :size="17" /></a>
              </h2>
              <span v-if="topic.since" class="topic-version">Python {{ topic.since }}+</span>
              <p>{{ topic.description }}</p>
              <CodeBlock :code="topic.code" :unavailable-reason="getUnavailableReason(topic)" />
              <p v-if="topic.note" class="topic-note"><Icon name="info" :size="18" /><span>{{ topic.note }}</span></p>
              <details v-if="topic.variant" class="topic-variant" :open="selectedTopic?.id === topic.id">
                <summary><span>写法对照</span>{{ topic.variant.title }}</summary>
                <div class="variant-content">
                  <p>{{ topic.variant.description }}</p>
                  <CodeBlock :code="topic.variant.code" :unavailable-reason="getUnavailableReason(topic.variant)" />
                </div>
              </details>
            </article>
            <a class="chapter-reference" :href="chapter.reference" target="_blank" rel="noopener">
              <Icon name="book" :size="17" /> 查阅 Python 官方文档 <Icon name="external" :size="15" />
            </a>
            <nav class="chapter-pagination" aria-label="相邻章节">
              <a v-if="previous" :href="'#' + previous.id" @click="navigate"><span>上一章</span>{{ previous.title }}</a>
              <a v-if="next" :href="'#' + next.id" @click="navigate"><span>下一章</span>{{ next.title }}</a>
            </nav>
          </div>
          <aside class="outline">
            <nav aria-label="本章知识点">
              <h2>本章内容</h2>
              <a v-for="topic in chapter.topics" :key="topic.id" :href="'#' + chapter.id + '/' + topic.id"
                :aria-current="selectedTopic?.id === topic.id ? 'location' : undefined"
                @click="navigate">{{ topic.title }}</a>
            </nav>
          </aside>
        </div>
      </div>
      <footer class="footer">
        <span>Python 3.15 语法手册</span>
        <div><a :href="officialReference" target="_blank" rel="noopener">官方语言参考</a><a :href="grammarReference" target="_blank" rel="noopener">完整语法文法</a></div>
      </footer>
    </main>
  </div>

  <dialog ref="menu" class="mobile-dialog" aria-label="学习目录" @click.self="menu.close()">
    <div class="mobile-panel">
      <button class="icon-button mobile-close" aria-label="关闭学习目录" type="button" @click="menu.close()"><Icon name="close" /></button>
      <ChapterNav :active="chapter?.id" @navigate="navigateFromMenu" />
    </div>
  </dialog>
  <SearchDialog ref="search" @navigate="navigate" />
</template>

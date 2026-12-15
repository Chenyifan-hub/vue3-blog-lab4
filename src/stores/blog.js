import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { fetchPosts } from '../api/posts.js'

const STORAGE_KEY = 'yejian.blog.v1'
export const categories = ['开发', '笔记', '生活']

function readLocalData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
  } catch {
    return {}
  }
}

function makePostId() {
  return 'p-' + crypto.randomUUID()
}

export const useBlogStore = defineStore('blog', () => {
  const saved = readLocalData()
  const seedPosts = ref([])
  const published = ref(Array.isArray(saved.published) ? saved.published : [])
  const reactions = ref(saved.reactions ?? {})
  const comments = ref(saved.comments ?? {})
  const storageError = ref(false)
  const status = ref('idle')
  const visited = new Set()
  let pending

  const posts = computed(() => [...published.value, ...seedPosts.value])
  const byId = computed(() => new Map(posts.value.map(post => [post.id, post])))

  watch([published, reactions, comments], () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        published: published.value, reactions: reactions.value, comments: comments.value,
      }))
      storageError.value = false
    } catch {
      storageError.value = true
    }
  }, { deep: true, flush: 'sync' })

  function loadPosts(options) {
    if (pending) return pending
    status.value = 'loading'
    pending = fetchPosts(options)
      .then(data => {
        seedPosts.value = data
        status.value = 'ready'
      })
      .catch(() => {
        status.value = 'error'
      })
      .finally(() => { pending = undefined })
    return pending
  }

  function getStats(id) {
    return reactions.value[id] ?? { likes: byId.value.get(id)?.likes ?? 0, views: 0 }
  }

  function likePost(id) {
    const stats = getStats(id)
    reactions.value[id] = { ...stats, likes: stats.likes + 1 }
  }

  function recordView(id) {
    const key = `${STORAGE_KEY}.viewed.${id}`
    if (visited.has(id)) return
    visited.add(id)

    try {
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, '1')
    } catch {
      // The in-memory set still counts once when session storage is unavailable.
    }

    const stats = getStats(id)
    reactions.value[id] = { ...stats, views: stats.views + 1 }
  }

  function addPost({ title, category, content }) {
    title = title.trim()
    content = content.trim()
    if (!title || !content) return '请填写标题和正文。'
    if (title.length > 80 || content.length > 12000) return '标题最多 80 字，正文最多 12000 字。'
    if (!categories.includes(category)) return '请选择文章分类。'

    published.value.unshift({
      id: makePostId(), title, category, content,
      date: new Intl.DateTimeFormat('sv-SE').format(new Date()),
    })
    return ''
  }

  function addComment(id, { author, content }) {
    author = author.trim()
    content = content.trim()
    if (!author || !content) return '请填写昵称和评论。'
    if (author.length > 24 || content.length > 500) return '昵称最多 24 字，评论最多 500 字。'
    if (!byId.value.has(id)) return '这篇文章不存在。'

    const entries = comments.value[id] ?? []
    comments.value[id] = [...entries, { id: makePostId(), author, content }]
    return ''
  }

  return { published, reactions, comments, storageError, status, posts, byId, loadPosts,
    getStats, likePost, recordView, addPost, addComment }
})

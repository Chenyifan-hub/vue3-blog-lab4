<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import RequestState from '../components/RequestState.vue'
import NotFoundView from './NotFoundView.vue'
import { useBlogStore } from '../stores/blog.js'

const props = defineProps({ id: { type: String, required: true } })
const blog = useBlogStore()
const post = computed(() => blog.byId.get(props.id))
const stats = computed(() => blog.getStats(props.id))
const comments = computed(() => blog.comments[props.id] ?? [])
const paragraphs = computed(() => post.value?.content.split(/\n\s*\n/) ?? [])
const draft = reactive({ author: '', content: '' })
const error = ref('')

watch(() => props.id, () => {
  draft.author = ''
  draft.content = ''
  error.value = ''
})
watch(() => post.value?.id, id => {
  if (id) blog.recordView(id)
}, { immediate: true })

function submitComment() {
  error.value = blog.addComment(props.id, draft)
  if (!error.value) draft.content = ''
}
</script>

<template>
  <div class="reading-width page-stack">
    <RouterLink :to="{ name: 'home' }" class="back-link">返回首页</RouterLink>
    <template v-if="post">
      <article class="reading">
        <div class="post-meta">
          <span>{{ post.category }} · </span>
          <time :datetime="post.date">{{ post.date }}</time>
        </div>
        <h1>{{ post.title }}</h1>
        <div class="prose">
          <p v-for="(paragraph, index) in paragraphs" :key="index">{{ paragraph }}</p>
        </div>
        <div class="detail-stats">
          <button class="button primary" type="button" @click="blog.likePost(id)">
            点赞 {{ stats.likes }}
          </button>
          <span class="muted">浏览：{{ stats.views }}</span>
        </div>
      </article>
      <section class="comments" aria-labelledby="comments-title">
        <h2 id="comments-title">评论（{{ comments.length }}）</h2>
        <ol v-if="comments.length" class="comment-list">
          <li v-for="comment in comments" :key="comment.id">
            <strong>{{ comment.author }}</strong><p>{{ comment.content }}</p>
          </li>
        </ol>
        <p v-else class="muted">还没有评论。</p>
        <form class="form-stack" novalidate @submit.prevent="submitComment">
          <label>昵称<input v-model="draft.author" maxlength="24" placeholder="怎么称呼你" /></label>
          <label>评论<textarea v-model="draft.content" rows="3" maxlength="500" placeholder="写下你的想法" /></label>
          <p v-if="error" class="form-error" role="alert">{{ error }}</p>
          <button class="button primary" type="submit">发表评论</button>
        </form>
      </section>
    </template>
    <RequestState v-else :state="blog.status" @retry="blog.loadPosts()">
      <NotFoundView title="文章未找到" />
    </RequestState>
  </div>
</template>

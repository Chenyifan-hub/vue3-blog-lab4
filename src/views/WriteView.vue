<script setup>
import { inject, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { notifyKey } from '../notices.js'
import { categories, useBlogStore } from '../stores/blog.js'

const blog = useBlogStore()
const router = useRouter()
const notify = inject(notifyKey)
const draft = reactive({ title: '', category: categories[0], content: '' })
const error = ref('')
const publishing = ref(false)

async function publish() {
  if (publishing.value) return
  error.value = blog.addPost(draft)
  if (error.value) return
  publishing.value = true
  await router.push({ name: 'home' })
  notify('文章已发布。')
}
</script>

<template>
  <section class="reading-width page-stack">
    <RouterLink :to="{ name: 'home' }" class="back-link">返回首页</RouterLink>
    <div class="editor">
      <h1>写文章</h1>
      <p class="muted">文章保存在当前浏览器。</p>
      <form class="form-stack" novalidate @submit.prevent="publish">
        <label>标题<input v-model="draft.title" maxlength="80" placeholder="给文章一个标题" /></label>
        <label>分类<select v-model="draft.category"><option v-for="name in categories" :key="name">{{ name }}</option></select></label>
        <label>正文<textarea v-model="draft.content" maxlength="12000" rows="9" placeholder="在这里写下你的内容" /></label>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <button class="button primary" type="submit" :disabled="publishing">发布文章</button>
      </form>
    </div>
  </section>
</template>

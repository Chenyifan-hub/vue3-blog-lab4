<script setup>
import { onMounted, onUnmounted, provide, ref } from 'vue'
import { RouterView, RouterLink } from 'vue-router'
import { notifyKey } from './notices.js'
import { useBlogStore } from './stores/blog.js'

const blog = useBlogStore()
const message = ref('')
let timer

provide(notifyKey, text => {
  clearTimeout(timer)
  message.value = text
  timer = setTimeout(() => { message.value = '' }, 4000)
})

onMounted(() => blog.loadPosts())
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <RouterLink :to="{ name: 'home' }" class="brand">Vue 博客</RouterLink>
      <nav aria-label="主导航">
        <RouterLink :to="{ name: 'home' }" class="nav-link">首页</RouterLink>
        <RouterLink :to="{ name: 'write' }" class="nav-link">写文章</RouterLink>
      </nav>
    </div>
  </header>
  <main class="main-content">
    <p v-if="blog.storageError" class="form-error" role="alert">浏览器存储不可用，刷新后可能丢失本次操作。</p>
    <p v-if="message" class="notice" role="status">{{ message }}</p>
    <RouterView v-slot="{ Component }"><component :is="Component" /></RouterView>
  </main>
</template>

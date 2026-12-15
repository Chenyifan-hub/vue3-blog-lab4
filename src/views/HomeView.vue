<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import SearchBox from '../components/SearchBox.vue'
import PostItem from '../components/PostItem.vue'
import RequestState from '../components/RequestState.vue'
import { useBlogStore } from '../stores/blog.js'

const blog = useBlogStore()
const keyword = ref('')
const totalLikes = computed(() => blog.posts.reduce((sum, post) => sum + blog.getStats(post.id).likes, 0))
const visiblePosts = computed(() => {
  const query = keyword.value.trim().toLowerCase()
  return blog.posts.filter(post => post.title.toLowerCase().includes(query))
})
</script>

<template>
  <section aria-labelledby="blog-title">
    <div class="page-heading">
      <div>
        <h1 id="blog-title">Vue 博客</h1>
        <p v-if="blog.status === 'ready'" aria-live="polite">共 {{ blog.posts.length }} 篇文章 · {{ totalLikes }} 个赞</p>
      </div>
      <RouterLink :to="{ name: 'write' }" class="button primary">写文章</RouterLink>
    </div>

    <SearchBox v-model="keyword" />
    <RequestState :state="blog.status" @retry="blog.loadPosts()">
      <div v-if="visiblePosts.length" class="post-list">
        <PostItem v-for="post in visiblePosts" :key="post.id"
          :post="post" :stats="blog.getStats(post.id)" @like="blog.likePost" />
      </div>
      <div v-else class="feedback">
        <p>没有找到匹配的文章。</p>
        <button v-if="keyword" class="button secondary" type="button" @click="keyword = ''">清空搜索</button>
      </div>
    </RequestState>

    <button type="button" class="request-demo" :disabled="blog.status !== 'ready'"
      @click="blog.loadPosts({ simulateFailure: true })">模拟加载失败</button>
  </section>
</template>

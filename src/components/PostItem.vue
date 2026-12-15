<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  post: { type: Object, required: true },
  stats: { type: Object, required: true },
})
defineEmits(['like'])
</script>

<template>
  <article class="post-card">
    <div class="post-info">
      <h2><RouterLink :to="{ name: 'post', params: { id: post.id } }">{{ post.title }}</RouterLink></h2>
      <p>点赞：{{ stats.likes }} · 浏览：{{ stats.views }}</p>
    </div>
    <div class="post-actions">
      <button class="button primary" type="button" @click="$emit('like', post.id)">点赞</button>
      <RouterLink :to="{ name: 'post', params: { id: post.id } }">查看详情</RouterLink>
    </div>
  </article>
</template>

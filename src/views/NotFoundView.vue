<script setup>
import { RouterLink } from 'vue-router'
defineProps({ title: { type: String, default: '页面未找到' } })
</script>

<template>
  <section class="feedback not-found">
    <h1>{{ title }}</h1>
    <RouterLink :to="{ name: 'home' }">返回首页</RouterLink>
  </section>
</template>

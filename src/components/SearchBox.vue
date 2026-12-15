<script setup>
const keyword = defineModel({ type: String, required: true })
</script>

<template>
  <input v-model="keyword" type="search" class="search-input"
    placeholder="搜索文章标题" aria-label="搜索文章标题" maxlength="120" />
</template>

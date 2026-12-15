<script setup>
defineProps({ state: { type: String, required: true } })
defineEmits(['retry'])
</script>

<template>
  <div v-if="state === 'idle' || state === 'loading'" class="feedback" role="status">
    <p>正在加载文章…</p>
  </div>
  <div v-else-if="state === 'error'" class="feedback" role="alert">
    <p>文章加载失败，请重试。</p>
    <button class="button primary" type="button" @click="$emit('retry')">重试</button>
  </div>
  <slot v-else />
</template>

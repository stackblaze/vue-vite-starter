<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <main>
    <h1>Your Vue app is live</h1>
    <p>Built with Vue and Vite, served by StackBlaze.</p>
    <p>Edit <code>src/App.vue</code>, push to GitHub, and it redeploys.</p>
    <button type="button" @click="count++">Clicked {{ count }} times</button>
  </main>
</template>

<style scoped>
button {
  margin-top: 8px;
  padding: 8px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
</style>

<script setup lang="ts">
const { data: hello, error } = await useFetch<string>('/api');
</script>

<template>
  <main class="container">
    <div>
      <AppLogo />
      <h1>Nuxt 4 + NestJS 11</h1>
      <p v-if="hello" class="message">{{ hello }}</p>
      <p v-else-if="error" class="error">Could not connect to the API.</p>
      <nav>
        <a href="https://nuxt.com/docs" target="_blank" rel="noopener">Nuxt</a>
        <a href="https://docs.nestjs.com" target="_blank" rel="noopener">NestJS</a>
      </nav>
    </div>
  </main>
</template>

<style scoped>
.container {
  min-height: 100vh;
  display: grid;
  place-items: center;
  text-align: center;
  color: #1f2937;
}

h1 {
  margin: 1rem 0;
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 300;
}

.message { color: #087f5b; font-size: 1.25rem; }
.error { color: #c92a2a; }
nav { display: flex; justify-content: center; gap: 1rem; }
a { color: #087f5b; }
</style>

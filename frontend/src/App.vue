<script setup lang="ts">
import { ref, watch } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const fontSize = ref(100)

function increaseFontSize() {
  fontSize.value = Math.min(200, fontSize.value + 25)
}

function decreaseFontSize() {
  fontSize.value = Math.max(100, fontSize.value - 25)
}

function resetFontSize() {
  fontSize.value = 100
}

watch(
  fontSize,
  (value) => {
    document.documentElement.style.fontSize = `${value}%`
  },
  { immediate: true },
)
</script>

<template>
  <div class="app-layout">
    <a class="skip-link" href="#main-content"> Skip to main content </a>

    <AppHeader
      @increase-font-size="increaseFontSize"
      @decrease-font-size="decreaseFontSize"
      @reset-font-size="resetFontSize"
    />

    <main id="main-content" tabindex="-1">
      <RouterView />
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}

.skip-link {
  position: absolute;
  top: -100px;
  left: 1rem;
  padding: 0.75rem 1rem;
  background-color: var(--color-accent);
  color: var(--color-background);
  z-index: 100;
}

.skip-link:focus {
  top: 1rem;
}
</style>

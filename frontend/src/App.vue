<script setup lang="ts">
import { watch } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useSettingsStore } from '@/stores/settingsStore'

const settingsStore = useSettingsStore()

watch(
  () => settingsStore.theme,
  (theme) => {
    document.documentElement.dataset.theme = theme
  },
  { immediate: true },
)

watch(
  () => settingsStore.fontSize,
  (fontSize) => {
    document.documentElement.style.fontSize = `${fontSize}%`
  },
  { immediate: true },
)
</script>

<template>
  <div class="app-layout">
    <AppHeader
      @toggle-theme="settingsStore.toggleTheme"
      @increase-font-size="settingsStore.increaseFontSize"
      @decrease-font-size="settingsStore.decreaseFontSize"
      @reset-font-size="settingsStore.resetFontSize"
    />

    <RouterView />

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

import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export type Theme = 'dark' | 'light'

const THEME_KEY = 'worldgen-theme'
const FONT_SIZE_KEY = 'worldgen-font-size'

const MIN_FONT_SIZE = 100
const MAX_FONT_SIZE = 200
const FONT_SIZE_STEP = 25

export const useSettingsStore = defineStore('settings', () => {
  const theme = ref<Theme>(localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark')

  const savedFontSize = Number(localStorage.getItem(FONT_SIZE_KEY) ?? MIN_FONT_SIZE)

  const fontSize = ref(
    [100, 125, 150, 175, 200].includes(savedFontSize) ? savedFontSize : MIN_FONT_SIZE,
  )

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  function increaseFontSize() {
    fontSize.value = Math.min(fontSize.value + FONT_SIZE_STEP, MAX_FONT_SIZE)
  }

  function decreaseFontSize() {
    fontSize.value = Math.max(fontSize.value - FONT_SIZE_STEP, MIN_FONT_SIZE)
  }

  function resetFontSize() {
    fontSize.value = MIN_FONT_SIZE
  }

  watch(theme, (newTheme) => {
    localStorage.setItem(THEME_KEY, newTheme)
  })

  watch(fontSize, (newFontSize) => {
    localStorage.setItem(FONT_SIZE_KEY, String(newFontSize))
  })

  return {
    theme,
    fontSize,
    toggleTheme,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
  }
})

import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

type Theme = 'light' | 'dark'

export const useThemeStore = defineStore('theme', () => {
  const stored = localStorage.getItem('sr-theme') as Theme | null
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const theme = ref<Theme>(stored ?? (prefersDark ? 'dark' : 'light'))

  function applyTheme(value: Theme) {
    document.documentElement.setAttribute('data-theme', value)
    localStorage.setItem('sr-theme', value)
  }

  function toggle() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  watch(theme, applyTheme, { immediate: true })

  return { theme, toggle }
})

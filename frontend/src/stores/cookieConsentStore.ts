import { defineStore } from 'pinia'
import { ref } from 'vue'

interface CookiePreferences {
  essential: boolean
  analytics: boolean
}

const STORAGE_KEY = 'worldgen-cookie-consent'

export const useCookieConsentStore = defineStore('cookieConsent', () => {
  const preferences = ref<CookiePreferences>({
    essential: true,
    analytics: false,
  })

  const hasConsent = ref(false)
  const isBannerOpen = ref(true)
  const notification = ref('')

  function loadPreferences() {
    notification.value = ''

    preferences.value = {
      essential: true,
      analytics: false,
    }

    hasConsent.value = false
    isBannerOpen.value = true

    try {
      const stored = localStorage.getItem(STORAGE_KEY)

      if (!stored) return

      const parsed = JSON.parse(stored)

      if (typeof parsed?.analytics !== 'boolean') {
        notification.value = 'Invalid stored cookie preferences.'
        return
      }

      preferences.value = {
        essential: true,
        analytics: parsed.analytics,
      }

      hasConsent.value = true
      isBannerOpen.value = false
    } catch (error) {
      console.warn('Could not load cookie preferences', error)

      notification.value =
        'Your cookie preferences could not be loaded. Please select your preferences again.'
    }
  }

  function savePreferences(analytics: boolean) {
    notification.value = ''

    //as it is not a private function this needs to be checked
    if (typeof analytics !== 'boolean') {
      notification.value = 'Invalid analytics preference.'
      return
    }

    preferences.value = {
      essential: true,
      analytics,
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences.value))
    } catch (error) {
      console.warn('Could not save cookie preferences', error)

      notification.value =
        'Your cookie preferences could not be saved permanently. ' +
        'Your current selection is active, but previous preferences ' +
        'may be restored after reloading the page.'
    }

    hasConsent.value = true
    isBannerOpen.value = false
  }

  function acceptAll() {
    savePreferences(true)
  }

  function rejectOptional() {
    savePreferences(false)
  }

  function openSettings() {
    isBannerOpen.value = true
  }

  function clearNotification() {
    notification.value = ''
  }

  loadPreferences()

  return {
    loadPreferences,
    preferences,
    hasConsent,
    isBannerOpen,
    notification,
    savePreferences,
    acceptAll,
    rejectOptional,
    openSettings,
    clearNotification,
  }
})

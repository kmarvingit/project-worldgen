<script setup lang="ts">
import { ref, watch } from 'vue'
import { Cookie, AlertTriangle } from '@lucide/vue'
import { useCookieConsentStore } from '@/stores/cookieConsentStore'

const cookieConsent = useCookieConsentStore()

const analyticsEnabled = ref(false)

watch(
  () => cookieConsent.isBannerOpen,
  (isOpen) => {
    if (isOpen) {
      analyticsEnabled.value = cookieConsent.preferences.analytics
    }
  },
  { immediate: true },
)
</script>

<template>
  <button
    v-if="!cookieConsent.isBannerOpen && !cookieConsent.notification"
    type="button"
    class="cookie-settings-button"
    aria-label="Open cookie settings"
    title="Cookie settings"
    @click="cookieConsent.openSettings()"
  >
    <Cookie :size="32" aria-hidden="true" />
  </button>
  <section
    v-if="cookieConsent.isBannerOpen || cookieConsent.notification"
    class="cookie-banner"
    aria-labelledby="cookie-heading"
  >
    <div class="cookie-heading">
      <Cookie :size="28" aria-hidden="true" />
      <h2 id="cookie-heading">Cookie Preferences</h2>
    </div>

    <div role="alert">
      <div v-if="cookieConsent.notification" class="cookie-notification">
        <AlertTriangle :size="22" aria-hidden="true" />

        <span>{{ cookieConsent.notification }}</span>
      </div>
    </div>

    <template v-if="cookieConsent.isBannerOpen">
      <p>
        We use essential storage technologies to provide website functionality. Optional analytics
        are simulated for this academic project.
      </p>

      <details class="cookie-details">
        <summary>Cookie settings</summary>

        <div class="cookie-option">
          <div>
            <h3>Essential storage</h3>
            <p>Required for website functionality.</p>
          </div>

          <span class="always-active">Always active</span>
        </div>

        <div class="cookie-option">
          <div>
            <h3>
              <label for="analytics-cookies"> Analytics (simulated) </label>
            </h3>

            <p id="analytics-description">
              Optional website usage analysis. No actual tracking takes place.
            </p>
          </div>

          <input
            id="analytics-cookies"
            v-model="analyticsEnabled"
            type="checkbox"
            aria-describedby="analytics-description"
          />
        </div>
      </details>

      <p>
        You can change your preferences at any time. For further information, see our
        <RouterLink to="/privacy">Privacy Policy</RouterLink>.
      </p>

      <div class="cookie-actions">
        <button type="button" @click="cookieConsent.rejectOptional()">Reject optional</button>

        <button type="button" @click="cookieConsent.savePreferences(analyticsEnabled)">
          Save preferences
        </button>

        <button type="button" @click="cookieConsent.acceptAll()">Accept all</button>
      </div>
    </template>

    <div v-else class="cookie-actions">
      <button type="button" @click="cookieConsent.clearNotification()">Dismiss</button>
    </div>
  </section>
</template>

<style scoped>
.cookie-banner {
  position: fixed;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1100;

  width: 92%;
  max-width: 700px;
  max-height: 85dvh;
  overflow-y: auto;
  overflow-wrap: anywhere;

  padding: 1.25rem;

  background: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 12px;

  box-shadow: 0 8px 32px rgb(0 0 0 / 30%);
}

.cookie-heading {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.cookie-heading svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

h2,
h3,
p {
  margin: 0;
}

h3 {
  font-size: 1rem;
}

p {
  margin-bottom: 1rem;
}

.cookie-details {
  margin-bottom: 1rem;
}

.cookie-details summary {
  cursor: pointer;
}

.cookie-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;

  padding: 1rem 0;
  margin-bottom: 1rem;

  border-bottom: 1px solid var(--color-border);
}

.cookie-option > div {
  flex: 1;
  min-width: 0;
}

.cookie-option p {
  margin-top: 0.25rem;
  margin-bottom: 0;
  color: var(--color-text-muted);
}

.always-active {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

input[type='checkbox'] {
  width: 1.5rem;
  height: 1.5rem;
  flex-shrink: 0;
  accent-color: var(--color-accent);
  cursor: pointer;
}

.cookie-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.cookie-actions button {
  flex: 1;
  min-width: 0;
  min-height: 44px;
  padding: 0.75rem 1rem;

  font: inherit;
  font-weight: 600;

  background: transparent;
  color: var(--color-accent);

  border: 1px solid var(--color-accent);
  border-radius: 6px;
  cursor: pointer;

  overflow-wrap: anywhere;
}

.cookie-actions button:hover {
  background: var(--color-accent);
  color: var(--color-surface);
}

.cookie-notification {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;

  padding: 0.75rem;
  margin-bottom: 1rem;

  border: 1px solid #ef4444;
  border-radius: 6px;

  color: var(--color-text);
  background: rgba(239, 68, 68, 0.08);
}

.cookie-notification svg {
  flex-shrink: 0;
  color: var(--color-text);
}

a {
  color: var(--color-accent);
  text-decoration: underline;
}

@media (max-width: 600px) {
  .cookie-banner {
    bottom: 0.75rem;
    padding: 1rem;
  }

  .cookie-actions {
    flex-direction: column;
  }
}

.cookie-settings-button svg {
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
}

.cookie-settings-button {
  position: fixed;
  bottom: 1.5rem;
  left: 1.5rem;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 3.5rem;
  height: 3.5rem;

  background: var(--color-surface);
  color: var(--color-accent);

  border: 1px solid var(--color-accent);
  border-radius: 50%;

  cursor: pointer;
  box-shadow: 0 4px 16px rgb(0 0 0 / 20%);

  transition:
    background-color 0.2s,
    color 0.2s;
}

.cookie-settings-button:hover {
  background: var(--color-accent);
  color: var(--color-surface);
}

.cookie-settings-button:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 4px;
}
</style>

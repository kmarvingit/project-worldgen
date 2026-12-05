<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X, ShoppingCart, Sun, Moon } from '@lucide/vue'
import { useCartStore } from '@/stores/cartStore'
import { useSettingsStore } from '@/stores/settingsStore'

const emit = defineEmits<{
  'toggle-theme': []
  'increase-font-size': []
  'decrease-font-size': []
  'reset-font-size': []
}>()

const route = useRoute()
const cartStore = useCartStore()
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

function closeMenu() {
  menuOpen.value = false
}

function closeMenuWithEscape() {
  if (menuOpen.value) {
    closeMenu()
    menuButton.value?.focus()
  }
}

const isScrolled = ref(false)

const settingsStore = useSettingsStore()

function handleScroll() {
  isScrolled.value = window.scrollY > 0
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

watch(() => route.fullPath, closeMenu)
</script>

<template>
  <header
    class="app-header"
    :class="{ scrolled: isScrolled, 'menu-open': menuOpen }"
    @keydown.esc="closeMenuWithEscape"
  >
    <div class="header-container">
      <RouterLink to="/" class="brand" @click="closeMenu">
        <svg
          class="brand-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2 22 7 12 12 2 7Z" />
          <path d="m2 12 10 5 10-5" />
          <path d="m2 17 10 5 10-5" />
        </svg>
        <span>Project <span class="accent">WorldGen</span></span>
      </RouterLink>

      <div class="mobile-actions">
        <RouterLink
          to="/cart"
          class="mobile-cart"
          :aria-label="`Shopping cart (${cartStore.totalQuantity})`"
          @click="closeMenu"
        >
          <ShoppingCart :size="22" aria-hidden="true" />
          <span>{{ cartStore.totalQuantity }}</span>
        </RouterLink>

        <button
          ref="menuButton"
          type="button"
          class="menu-toggle"
          :aria-label="menuOpen ? 'Close navigation' : 'Open navigation'"
          :aria-expanded="menuOpen"
          aria-controls="header-navigation"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="25" aria-hidden="true" />
          <Menu v-else :size="25" aria-hidden="true" />
        </button>
      </div>

      <div id="header-navigation" class="header-navigation" :class="{ 'is-open': menuOpen }">
        <nav aria-label="Main navigation">
          <RouterLink to="/" @click="closeMenu">Home</RouterLink>
          <RouterLink to="/product" @click="closeMenu">Product</RouterLink>
          <RouterLink to="/contact" @click="closeMenu">Contact</RouterLink>
          <RouterLink to="/cart" class="cart-button" @click="closeMenu">
            Cart <span v-if="cartStore.totalQuantity > 0">({{ cartStore.totalQuantity }})</span>
          </RouterLink>
        </nav>

        <div class="header-controls">
          <div class="font-size-controls" role="group" aria-label="Font size">
            <button
              type="button"
              aria-label="Decrease font size"
              @click="emit('decrease-font-size')"
            >
              A−
            </button>
            <button type="button" aria-label="Reset font size" @click="emit('reset-font-size')">
              A
            </button>
            <button
              type="button"
              aria-label="Increase font size"
              @click="emit('increase-font-size')"
            >
              A+
            </button>
          </div>
          <button
            type="button"
            class="theme-button"
            :aria-label="
              settingsStore.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            "
            @click="emit('toggle-theme')"
          >
            <Sun v-if="settingsStore.theme === 'dark'" :size="22" />
            <Moon v-else :size="22" />
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: transparent;
  transition:
    background-color 0.25s ease,
    box-shadow 0.25s ease;
}

.app-header.scrolled {
  background: var(--color-background);
  background: color-mix(in srgb, var(--color-background) 95%, transparent);
  backdrop-filter: blur(16px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.header-container {
  width: var(--container-width, 90%);
  max-width: var(--max-width, 1600px);
  margin: 0 auto;
  padding: 0.875rem 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.25rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
  color: var(--color-text);
  font-size: 1.4rem;
  font-weight: 700;
  line-height: 1.3;
  text-decoration: none;
}

.brand > span {
  overflow-wrap: anywhere;
}

.brand-icon {
  width: 1.75rem;
  height: 1.75rem;
  flex-shrink: 0;
  color: var(--color-accent);
}

.accent {
  color: var(--color-accent);
}

.header-navigation {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 2rem;
  margin-left: auto;
  min-width: 0;
}

nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;
}

nav a {
  color: var(--color-text);
  text-decoration: none;
}

nav a:hover,
nav a.router-link-exact-active {
  color: var(--color-accent);
  text-decoration: underline;
}

nav .cart-button {
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.3rem;
  padding: 0.6rem 1.25rem;
  background: var(--color-accent);
  color: var(--color-on-accent);
  border-radius: 0.5rem;
  font-weight: 600;
}

nav .cart-button:hover,
nav .cart-button.router-link-exact-active {
  color: var(--color-on-accent);
  text-decoration: underline;
}

.header-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  min-width: 0;
}

.font-size-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  max-width: 100%;
}

.font-size-controls button {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 2.5rem;
  min-height: 2.75rem;
  padding: 0.3rem 0.65rem;
  background: transparent;
  color: var(--color-text);
  border: none;
  border-radius: 0;
  font: inherit;
  cursor: pointer;
}

.font-size-controls button:not(:last-child) {
  border-right: 1px solid var(--color-border);
}

.theme-button,
.menu-toggle,
.mobile-cart {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-width: 44px;
  min-height: 44px;
  padding: 0.5rem;
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  font: inherit;
  cursor: pointer;
}

.theme-button {
  font-size: 1.3rem;
}

.font-size-controls button:hover,
.theme-button:hover,
.menu-toggle:hover {
  color: var(--color-accent);
  background: var(--color-surface);
}

.mobile-actions {
  display: none;
}

/* Mobile navigation: use the same links and controls as on desktop. */
@media (max-width: 1100px) {
  .app-header.menu-open {
    background: var(--color-background);
  }

  .header-container {
    width: 92%;
    gap: 0.75rem;
  }

  .brand {
    flex: 1 1 9rem;
    font-size: 1.2rem;
  }

  .mobile-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-left: auto;
    max-width: 100%;
  }

  .mobile-cart {
    background: var(--color-accent);
    border-color: var(--color-accent);
    color: #101c19;
    font-weight: 600;
    text-decoration: none;
    overflow-wrap: anywhere;
  }

  .mobile-cart svg {
    flex-shrink: 0;
  }

  .header-navigation {
    display: none;
    flex: 1 0 100%;
    width: 100%;
    margin: 0;
    padding: 0.75rem;
    border: 1px solid var(--color-border);
    border-radius: 0.75rem;
    background: var(--color-surface);
  }

  .header-navigation.is-open {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
  }

  nav {
    flex-direction: column;
    align-items: stretch;
    gap: 0.35rem;
  }

  nav a {
    display: block;
    padding: 0.75rem;
    border-radius: 0.4rem;
  }

  nav a:hover,
  nav a.router-link-exact-active {
    background: #55d6a012;
    color: var(--color-accent);
  }

  nav .cart-button {
    justify-content: flex-start;
    padding: 0.75rem;
  }

  nav .cart-button:hover,
  nav .cart-button.router-link-exact-active {
    background: var(--color-accent);
    color: #101c19;
  }

  .header-controls {
    padding-top: 1rem;
    border-top: 1px solid var(--color-border);
    justify-content: space-between;
  }
}
<<<<<<< Updated upstream
=======

.brand {
  gap: 0.5rem;
  font-family: var(--font-brand, sans-serif);
  font-size: 1.6rem;
  font-weight: 800;
  line-height: 1.15;
}

.brand-icon {
  display: block;
  width: 3.5rem;
  height: auto;
  flex-shrink: 0;
}

@media (max-width: 1100px) {
  .brand {
    font-size: 1.35rem;
  }

  .brand-icon {
    width: 3rem;
  }
}

@media (max-width: 450px) {
  .brand {
    font-size: 1.2rem;
  }
}

@media (max-width: 400px) {
  .brand {
    font-size: 1rem;
  }
}

@media (max-width: 350px) {
  .brand {
    font-size: 0.8rem;
  }
}

@media (max-width: 320px) {
  .brand {
    font-size: 0.7rem;
  }
}

@media (max-width: 310px) {
  .brand-name {
    display: none;
  }
}
>>>>>>> Stashed changes
</style>

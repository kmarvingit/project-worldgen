<script setup lang="ts">
defineEmits<{
  'toggle-theme': []
  'increase-font-size': []
  'decrease-font-size': []
  'reset-font-size': []
}>()
</script>

<template>
  <header class="app-header">
    <div class="header-container">
      <RouterLink to="/" class="brand">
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

      <nav aria-label="Main navigation">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/product">Product</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>

        <RouterLink to="/cart" class="cart-button"> Cart </RouterLink>
      </nav>

      <div class="font-size-controls" role="group" aria-label="Font size">
        <button type="button" aria-label="Decrease font size" @click="$emit('decrease-font-size')">
          A−
        </button>

        <button type="button" aria-label="Reset font size" @click="$emit('reset-font-size')">
          A
        </button>

        <button type="button" aria-label="Increase font size" @click="$emit('increase-font-size')">
          A+
        </button>
      </div>
      <button
        type="button"
        class="theme-button"
        aria-label="Toggle color theme"
        @click="$emit('toggle-theme')"
      >
        ☀
      </button>
    </div>
  </header>
</template>

<style scoped>
.header-container {
  width: 90%;
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 1.25rem 0;
  width: var(--container-width);
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;

  color: var(--color-text);
  font-size: 1.4rem;
  font-weight: bold;
  text-decoration: none;
}

.brand-icon {
  width: 28px;
  height: 28px;
  color: var(--color-accent);
}

.accent {
  color: var(--color-accent);
}

nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;
  margin-left: auto;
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
  background-color: var(--color-accent);
  color: var(--color-background);
  padding: 0.6rem 1.25rem;
  border-radius: 8px;
  font-weight: 600;
}

nav .cart-button:hover,
nav .cart-button.router-link-exact-active {
  color: var(--color-background);
  text-decoration: underline;
}

.theme-button {
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  min-width: 44px;
  min-height: 44px;
  font-size: 1.3rem;
  cursor: pointer;
}

.theme-button:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
}

@media (max-width: 768px) {
  .header-container {
    gap: 1rem;
  }

  nav {
    width: 100%;
    margin-left: 0;
    gap: 1.25rem;
  }
}

.font-size-controls {
  display: flex;
  align-items: center;

  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
}

.font-size-controls button {
  width: 3rem;
  height: 2.75rem;
  padding: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  background: transparent;
  color: var(--color-text);

  border: none;
  border-radius: 0;

  font-size: var(--font-size-base);
  cursor: pointer;
}

.font-size-controls button:not(:last-child) {
  border-right: 1px solid var(--color-border);
}

.font-size-controls button:hover {
  color: var(--color-accent);
  background-color: var(--color-surface);
}
</style>

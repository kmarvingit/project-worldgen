<script setup lang="ts">
import { Heart } from '@lucide/vue'
</script>
<template>
  <footer class="app-footer">
    <div class="footer-container">
      <div class="footer-brand">
        <p class="footer-title">Project WorldGen</p>
        <p>Procedural world generation software.</p>
      </div>

      <nav aria-label="Footer navigation">
        <h2>Quick links</h2>

        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about-us">About us</RouterLink>
        <RouterLink to="/product">Product</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
        <RouterLink to="/cart">Cart</RouterLink>
      </nav>

      <nav aria-label="Legal navigation">
        <h2>Legal</h2>

        <RouterLink to="/imprint">Imprint</RouterLink>
        <RouterLink to="/privacy">Privacy</RouterLink>
        <RouterLink to="/license">License</RouterLink>
        <RouterLink to="/accessibility">Accessibility</RouterLink>
      </nav>
    </div>

    <div class="footer-bottom">
      <div>
        <p>&copy; 2026 Project WorldGen</p>
      </div>
      <div>Made with <Heart :size="18" aria-hidden="true" /></div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  padding: 2rem 5% 1rem;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  overflow-wrap: anywhere;
}

.footer-container {
  max-width: var(--max-width, 1600px);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 2rem;
}

.footer-bottom {
  max-width: var(--max-width, 1600px);
  margin: 2rem auto 0;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
  font-size: 0.875rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-brand {
  min-width: 0;
}

.footer-title {
  color: var(--color-accent);
  font-family: var(--font-brand, sans-serif);
  font-size: 1.3rem;
  font-weight: 800;
}

nav {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  min-width: 0;
}

nav h2 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
  color: var(--color-text);
}

nav a {
  color: var(--color-text-muted);
  text-decoration: underline;
  text-underline-offset: 0.2rem;
}

nav a:hover {
  color: var(--color-accent);
}

.footer-bottom {
  max-width: var(--max-width, 1600px);
  margin: 2rem auto 0;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .footer-container {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 480px) {
  .footer-container {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
  }

  .app-footer {
    padding: 1.5rem 5%;
  }
}

footer a {
  text-decoration: none;
}

footer a:hover,
footer a:focus-visible {
  text-decoration: underline;
}
</style>

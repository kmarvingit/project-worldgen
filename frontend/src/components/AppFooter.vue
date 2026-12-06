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

      <div class="footer-links">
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
          <RouterLink to="/copyright">Copyright</RouterLink>
        </nav>
      </div>
    </div>

    <div class="footer-bottom">
      <p>&copy; 2026 Project WorldGen</p>

      <div class="footer-made-with">
        Made with <Heart :size="18" aria-hidden="true" />by Marvin Kuba
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  padding: 2rem 0 1rem;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  overflow-wrap: anywhere;
}

.footer-container {
  width: var(--container-width);
  max-width: var(--max-width, 1200px);
  margin: 0 auto;
  display: flex;
  align-items: flex-start;
  gap: 2rem;
}

.footer-brand {
  flex: 1;
  min-width: 0;
}

.footer-links {
  flex: 1;
  display: flex;
  justify-content: space-around;
  align-items: flex-start;
  gap: 2rem;
  min-width: 0;
}

.footer-brand p {
  margin: 0 0 1rem;
}

.footer-title {
  color: var(--color-accent);
  font-family: var(--font-brand, sans-serif);
  font-size: 1.3rem;
  font-weight: 800;
}

.footer-links nav {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  text-align: left;
  min-width: 0;
  gap: 0.75rem;
}

.footer-links nav h2 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
  color: var(--color-text);
  text-align: left;
}

.footer-links nav a {
  color: var(--color-text-muted);
  text-decoration: none;
  text-underline-offset: 0.2rem;
  text-align: left;
}

.footer-links nav a:hover,
.footer-links nav a:focus-visible {
  color: var(--color-accent);
  text-decoration: underline;
}

.footer-bottom {
  width: var(--container-width);
  max-width: var(--max-width, 1200px);
  margin: 2rem auto 0;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
  font-size: 0.875rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-bottom p {
  margin: 0;
}

.footer-made-with {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
  }

  .footer-links {
    width: 100%;
    justify-content: flex-start;
    gap: 3rem;
    flex-wrap: wrap;
  }
}

@media (max-width: 480px) {
  .footer-links {
    gap: 1.5rem;
  }

  .app-footer {
    padding: 1.5rem 0;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>

<template>
  <footer class="app-footer">
    <p>&copy; 2026 Project WorldGen</p>

    <nav aria-label="Legal navigation">
      <RouterLink to="/imprint">Imprint</RouterLink>
      <RouterLink to="/privacy">Privacy</RouterLink>
      <RouterLink to="/license">License</RouterLink>
      <RouterLink to="/accessibility"> Accessibility </RouterLink>
    </nav>
  </footer>
</template>

<style scoped>
.app-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding: 1.5rem 5%;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}

nav a {
  color: var(--color-text-muted);
}

nav a:hover {
  color: var(--color-accent);
}
</style>

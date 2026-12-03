<template>
  <header class="app-header">
    <RouterLink to="/" class="brand"> PROJECT WORLDGEN </RouterLink>

    <nav aria-label="Main navigation">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/product">Product</RouterLink>
      <RouterLink to="/contact">Contact</RouterLink>
      <RouterLink to="/cart">Cart</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding: 1.5rem 5%;
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.brand {
  color: var(--color-accent);
  font-size: 1.2rem;
  font-weight: bold;
  letter-spacing: 2px;
  text-decoration: none;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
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
</style>

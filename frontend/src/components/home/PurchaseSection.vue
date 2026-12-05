<script setup lang="ts">
import { Layers, Check, ShoppingCart, ArrowRight } from '@lucide/vue'

const benefits = [
  'Multiple generation algorithms',
  'Advanced terrain customization',
  'Flexible export options',
  'One-time purchase',
]
</script>

<template>
  <section class="purchase-section">
    <div class="purchase-content">
      <p class="eyebrow">START BUILDING TODAY</p>

      <h2>Your next world starts here.</h2>

      <p class="purchase-description">
        Unlock the full potential of procedural world generation with Project WorldGen.
      </p>

      <ul class="benefits">
        <li v-for="benefit in benefits" :key="benefit">
          <Check size="1.25rem" />
          {{ benefit }}
        </li>
      </ul>
    </div>

    <div class="product-card">
      <Layers size="2rem" class="product-icon" />

      <h3>WorldGen Studio</h3>

      <p class="edition">Standard Edition</p>

      <p class="price">€49.90</p>

      <p class="purchase-type">One-time purchase</p>

      <RouterLink to="/product" class="purchase-button">
        <ShoppingCart size="1.25rem" />
        Get WorldGen
        <ArrowRight size="1.25rem" />
      </RouterLink>

      <p class="delivery">Digital software download</p>
    </div>
  </section>
</template>

<style scoped>
.purchase-button svg {
  flex-shrink: 0;
}

@media (max-width: 350px) {
  .purchase-button {
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 0.75rem;
    gap: 0.5rem;
    width: 100%;
    min-width: 0;
    text-align: center;
  }
}

.purchase-section {
  width: var(--container-width);
  max-width: var(--max-width);
  margin: 3rem auto;

  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: center;
  gap: 4rem;

  padding: 3rem;
  border: 1px solid var(--color-border);
  border-radius: 12px;
}

.eyebrow {
  color: var(--color-accent);
  font-size: 0.875rem;
  letter-spacing: 0.08em;
  margin: 0 0 1rem;
}

.purchase-content h2 {
  font-size: clamp(2rem, 3vw, 3rem);
  line-height: 1.15;
  margin: 0 0 1.5rem;
}

.purchase-description {
  color: var(--color-text-muted);
  font-size: 1.125rem;
}

.benefits {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  list-style: none;
  padding: 0;
  margin-top: 2rem;
}

.benefits li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.benefits svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

.product-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  padding: 2rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
}

.product-icon {
  color: var(--color-accent);
}

.product-card h3 {
  font-size: 1.5rem;
  margin: 0;
}

.edition,
.purchase-type,
.delivery {
  color: var(--color-text-muted);
  margin: 0;
}

.price {
  font-size: 3rem;
  font-weight: 700;
  color: var(--color-accent);
  line-height: 1.2;
  margin: 1rem 0 0;
}

.purchase-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  padding: 1rem;
  margin-top: 1.5rem;

  background: var(--color-accent);
  color: var(--color-background);
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
}

.purchase-button:hover {
  filter: brightness(1.1);
}

.delivery {
  text-align: center;
  font-size: 0.875rem;
}

@media (max-width: 900px) {
  .purchase-section {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
    padding: 1.5rem;
  }
}
</style>

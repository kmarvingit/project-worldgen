<script setup lang="ts">
import { useOrderStore } from '@/stores/orderStore'
import { formatPrice } from '@/utils/formatPrice'
import CheckoutSteps from '@/components/checkout/CheckoutSteps.vue'

import { CircleCheck, Layers, House, Info } from '@lucide/vue'

const orderStore = useOrderStore()
</script>

<template>
  <main class="confirmation-page">
    <template v-if="orderStore.lastOrder">
      <CheckoutSteps />

      <section class="success-section">
        <div class="success-icon">
          <CircleCheck :size="56" />
        </div>

        <span class="eyebrow">SIMULATION COMPLETED</span>

        <h1>Thank you for your order!</h1>

        <p>Your simulated order has been completed successfully.</p>
      </section>

      <section class="order-card">
        <div class="order-header">
          <div>
            <span class="muted">Order reference</span>

            <h2>#WG-{{ orderStore.lastOrder.id.slice(0, 8).toUpperCase() }}</h2>
          </div>

          <span class="order-status">
            <CircleCheck :size="18" />
            Completed
          </span>
        </div>

        <div class="order-date">
          {{ new Date(orderStore.lastOrder.createdAt).toLocaleString('en-IE') }}
        </div>

        <div v-for="item in orderStore.lastOrder.items" :key="item.productId" class="order-item">
          <div class="product-icon">
            <Layers :size="28" />
          </div>

          <div class="product-details">
            <strong>{{ item.name }}</strong>

            <span>{{ item.edition }}</span>

            <span>Quantity: {{ item.quantity }}</span>
          </div>

          <strong>
            {{ formatPrice(item.priceInCents * item.quantity) }}
          </strong>
        </div>

        <div class="order-total">
          <span>Total</span>

          <strong>
            {{ formatPrice(orderStore.lastOrder.totalPrice) }}
          </strong>
        </div>
      </section>

      <div class="information">
        <Info :size="24" />

        <p>
          This was a simulated purchase. No payment has been processed and no software has been
          purchased.
        </p>
      </div>

      <div class="confirmation-actions">
        <RouterLink to="/" class="primary-button">
          <House :size="20" />
          Back to homepage
        </RouterLink>

        <RouterLink to="/product" class="secondary-button"> Explore products </RouterLink>
      </div>
    </template>

    <!-- Direct navigation or reload without order -->
    <section v-else class="success-section">
      <Info :size="48" />

      <h1>No order available</h1>

      <p>There is no completed order in your current session.</p>

      <RouterLink to="/product" class="primary-button"> Explore WorldGen Studio </RouterLink>
    </section>
  </main>
</template>

<style scoped>
.confirmation-page {
  width: var(--container-width, 90%);
  max-width: 900px;
  margin: 0 auto;
  padding-bottom: 5rem;
}

.success-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1rem;
  padding: 3rem 0;
}

.success-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 7rem;
  height: 7rem;
  border-radius: 50%;
  background: #55d6a015;
  color: var(--color-accent);
  border: 1px solid #55d6a040;
  margin-bottom: 1rem;
}

.eyebrow {
  color: var(--color-accent);
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}

.success-section h1 {
  font-size: 2.75rem;
  line-height: 1.2;
  margin: 0;
}

.success-section p {
  color: var(--color-text-muted);
  font-size: 1.125rem;
  margin: 0;
}

.order-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 2rem;
}

.order-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.order-header h2 {
  font-size: 1.5rem;
  margin: 0.25rem 0;
}

.muted,
.order-date {
  color: var(--color-text-muted);
}

.order-status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-accent);
}

.order-date {
  font-size: 0.875rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.order-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.product-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 4rem;
  height: 4rem;
  border-radius: 0.75rem;
  background: #55d6a015;
  color: var(--color-accent);
}

.product-details {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.product-details span {
  color: var(--color-text-muted);
}

.order-total {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-top: 1.5rem;
  font-size: 1.25rem;
}

.order-total strong {
  color: var(--color-accent);
  font-size: 2rem;
}

.information {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  margin-top: 1.5rem;
  border: 1px solid var(--color-border);
  background: #55d6a010;
  border-radius: 0.75rem;
}

.information svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

.information p {
  color: var(--color-text-muted);
  margin: 0;
}

.confirmation-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
}

.primary-button,
.secondary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1rem 1.5rem;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 600;
}

.primary-button {
  color: #101c19;
  background: var(--color-accent);
}

.secondary-button {
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.primary-button:hover {
  filter: brightness(1.1);
}

.secondary-button:hover {
  border-color: var(--color-accent);
}

@media (max-width: 600px) {
  .success-section h1 {
    font-size: 2rem;
  }

  .order-card {
    padding: 1.25rem;
  }
}
</style>

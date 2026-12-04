<script setup lang="ts">
import { useCartStore } from '@/stores/cartStore'
import { formatPrice } from '@/utils/formatPrice'
import { ShoppingCart, ArrowRight, Trash2 } from '@lucide/vue'
const cartStore = useCartStore()
</script>

<template>
  <section>
    <main class="cart-page">
      <h1>Your shopping cart</h1>

      <div v-if="cartStore.items.length === 0" class="empty-cart">
        <div class="empty-cart-icon">
          <ShoppingCart :size="40" />
        </div>

        <h2>Your cart is empty</h2>

        <p>Discover WorldGen Studio and start creating your own worlds.</p>

        <RouterLink to="/product" class="primary-button">
          Explore WorldGen Studio
          <ArrowRight :size="20" />
        </RouterLink>
      </div>
      <div v-else class="cart-layout">
        <section class="cart-items">
          <article v-for="item in cartStore.items" :key="item.product.id" class="cart-item">
            <h2>{{ item.product.name }}</h2>

            <p>{{ item.product.edition }}</p>

            <p>
              {{ formatPrice(item.product.priceInCents) }}
            </p>

            <!-- TODO: Quantity controls -->
            <div class="quantity-controls">
              <button @click="cartStore.updateQuantity(item.product.id, item.quantity - 1)">
                −
              </button>

              <span>{{ item.quantity }}</span>

              <!-- TODO: Plus button -->
              <button @click="cartStore.updateQuantity(item.product.id, item.quantity + 1)">
                +
              </button>
            </div>
            <!-- TODO: Remove button -->
            <button class="remove-button" @click="cartStore.removeProduct(item.product.id)">
              <Trash2 :size="18" />
              Remove
            </button>
            <p>
              Subtotal:
              {{ formatPrice(item.product.priceInCents * item.quantity) }}
            </p>
          </article>
        </section>

        <section class="order-summary">
          <h2>Order summary</h2>

          <p>Items: {{ cartStore.totalQuantity }}</p>

          <p>Total: {{ formatPrice(cartStore.totalPrice) }}</p>
          <RouterLink to="/checkout" class="primary-button">
            Proceed to checkout
            <ArrowRight :size="20" />
          </RouterLink>
        </section>
      </div>
    </main>
  </section>
</template>

<style scoped>
.cart-button {
  color: var(--color-background);
}

.cart-page {
  width: var(--container-width, 90%);
  max-width: var(--max-width, 1600px);
  margin: 0 auto;
  padding: 3rem 0 5rem;
}

.cart-page h1 {
  font-size: 2.5rem;
  margin-bottom: 2rem;
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1rem;
  padding: 4rem 1.5rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
}

.empty-cart-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  background: #19392e;
  color: var(--color-accent);
}

.empty-cart h2 {
  font-size: 1.75rem;
  margin: 0;
}

.empty-cart p {
  color: var(--color-text-muted);
  margin: 0;
}

.primary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  background: var(--color-accent);
  color: var(--color-background);
  padding: 0.9rem 1.5rem;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 600;
  margin-top: 1rem;
}

.cart-layout {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 2rem;
  align-items: stretch;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cart-item,
.order-summary {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 2rem;
}

.cart-item h2,
.order-summary h2 {
  margin-top: 0;
}

.cart-item p {
  color: var(--color-text-muted);
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1.5rem 0;
}

.quantity-controls button {
  width: 2.75rem;
  height: 2.75rem;
  background: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  font-size: 1.25rem;
  cursor: pointer;
}

.quantity-controls button:hover {
  border-color: var(--color-accent);
}

.remove-button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: transparent;
  color: var(--color-text-muted);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  padding: 0.6rem 1rem;
  cursor: pointer;
}

.remove-button:hover {
  color: #ef7777;
  border-color: #ef7777;
}

.order-summary {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (max-width: 900px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }
}
</style>

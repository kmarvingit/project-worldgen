<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'
import { useCheckoutStore } from '@/stores/checkoutStore'
import { useOrderStore } from '@/stores/orderStore'
import { formatPrice } from '@/utils/formatPrice'
import CheckoutSteps from '@/components/checkout/CheckoutSteps.vue'

import {
  UserRound,
  MapPin,
  CreditCard,
  Layers,
  ArrowLeft,
  ArrowRight,
  ShoppingCart,
} from '@lucide/vue'

const router = useRouter()
const cartStore = useCartStore()
const checkoutStore = useCheckoutStore()
const orderStore = useOrderStore()

async function submitOrder() {
  const order = orderStore.createOrder(cartStore.items)

  if (!order) {
    return
  }

  cartStore.clearCart()

  Object.assign(checkoutStore.customer, {
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    postalCode: '',
    city: '',
    country: '',
  })

  await router.push('/order-confirmation')
}
</script>

<template>
  <main class="checkout-page">
    <CheckoutSteps />

    <header class="page-heading">
      <span class="eyebrow">COMPLETE YOUR ORDER</span>

      <h1>Checkout</h1>

      <p>Enter your details and review your order.</p>
    </header>

    <!-- Empty shopping cart -->
    <div v-if="cartStore.items.length === 0" class="empty-cart">
      <ShoppingCart :size="48" />

      <h2>Your cart is empty</h2>

      <RouterLink to="/product" class="primary-button">
        Explore WorldGen Studio
        <ArrowRight :size="20" />
      </RouterLink>
    </div>

    <!-- Checkout form -->
    <form v-else class="checkout-layout" @submit.prevent="submitOrder">
      <div class="checkout-details">
        <!-- Personal information -->
        <section class="checkout-card">
          <div class="section-heading">
            <UserRound :size="24" />
            <h2>Personal information</h2>
          </div>

          <div class="form-grid">
            <div class="form-field">
              <label for="firstName">First name</label>

              <input
                id="firstName"
                v-model.trim="checkoutStore.customer.firstName"
                type="text"
                placeholder="John"
                required
              />
            </div>

            <div class="form-field">
              <label for="lastName">Last name</label>

              <input
                id="lastName"
                v-model.trim="checkoutStore.customer.lastName"
                type="text"
                placeholder="Doe"
                required
              />
            </div>

            <div class="form-field full-width">
              <label for="email">Email address</label>

              <input
                id="email"
                v-model.trim="checkoutStore.customer.email"
                type="email"
                placeholder="john@example.com"
                required
              />
            </div>
          </div>
        </section>

        <!-- Billing address -->
        <section class="checkout-card">
          <div class="section-heading">
            <MapPin :size="24" />
            <h2>Billing address</h2>
          </div>

          <div class="form-grid">
            <div class="form-field full-width">
              <label for="street"> Street and house number </label>

              <input
                id="street"
                v-model.trim="checkoutStore.customer.street"
                type="text"
                placeholder="Example Street 12"
                required
              />
            </div>

            <div class="form-field">
              <label for="postalCode">Postal code</label>

              <input
                id="postalCode"
                v-model.trim="checkoutStore.customer.postalCode"
                type="text"
                placeholder="1010"
                required
              />
            </div>

            <div class="form-field">
              <label for="city">City</label>

              <input
                id="city"
                v-model.trim="checkoutStore.customer.city"
                type="text"
                placeholder="Vienna"
                required
              />
            </div>

            <div class="form-field full-width">
              <label for="country">Country</label>

              <input
                id="country"
                v-model.trim="checkoutStore.customer.country"
                type="text"
                placeholder="Austria"
                required
              />
            </div>
          </div>
        </section>

        <!-- Payment simulation -->
        <section class="checkout-card">
          <div class="section-heading">
            <CreditCard :size="24" />
            <h2>Payment simulation</h2>
          </div>

          <div class="payment-method">
            <CreditCard :size="28" />

            <div>
              <strong>Demo payment</strong>
              <p>No actual payment will be processed.</p>
            </div>
          </div>
        </section>
      </div>

      <!-- Order summary -->
      <aside class="checkout-card order-summary">
        <h2>Order summary</h2>

        <div v-for="item in cartStore.items" :key="item.product.id" class="summary-item">
          <div class="product-icon">
            <Layers :size="28" />
          </div>

          <div class="summary-product">
            <strong>{{ item.product.name }}</strong>

            <span>{{ item.product.edition }}</span>

            <span>Quantity: {{ item.quantity }}</span>
          </div>

          <strong>
            {{ formatPrice(item.product.priceInCents * item.quantity) }}
          </strong>
        </div>

        <div class="summary-total">
          <span>Total</span>

          <strong>
            {{ formatPrice(cartStore.totalPrice) }}
          </strong>
        </div>

        <!-- TODO: Independently implement legal checkout requirements -->

        <button type="submit" class="primary-button">
          Run demo order
          <ArrowRight :size="20" />
        </button>

        <p class="simulation-note">University project · Simulated purchase</p>

        <RouterLink to="/cart" class="back-link">
          <ArrowLeft :size="18" />
          Back to cart
        </RouterLink>
      </aside>
    </form>
  </main>
</template>

<style scoped>
.checkout-page {
  width: var(--container-width, 90%);
  max-width: var(--max-width, 1600px);
  margin: 0 auto;
  padding-bottom: 5rem;
}

.page-heading {
  margin: 2rem 0;
}

.page-heading h1 {
  font-size: 2.75rem;
  margin: 0.5rem 0;
}

.page-heading p {
  color: var(--color-text-muted);
  font-size: 1.125rem;
}

.eyebrow {
  color: var(--color-accent);
  font-size: 0.875rem;
  letter-spacing: 0.12em;
  font-weight: 600;
}

.checkout-layout {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: 2rem;
  align-items: start;
}

.checkout-details {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.checkout-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 2rem;
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.section-heading svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

.section-heading h2 {
  margin: 0;
  font-size: 1.5rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.full-width {
  grid-column: 1 / -1;
}

.form-field label {
  font-weight: 600;
}

.form-field input {
  width: 100%;
  min-width: 0;
  background: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  padding: 0.9rem 1rem;
  font: inherit;
}

.form-field input:focus {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.payment-method {
  display: flex;
  align-items: center;
  gap: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.25rem;
  background: var(--color-background);
}

.payment-method svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

.payment-method p {
  color: var(--color-text-muted);
  margin: 0.25rem 0 0;
}

/* Order summary */

.order-summary {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.order-summary h2 {
  margin: 0;
  font-size: 1.5rem;
}

.summary-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.product-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #55d6a015;
  color: var(--color-accent);
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 0.75rem;
  flex-shrink: 0;
}

.summary-product {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.summary-product span {
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.25rem;
}

.summary-total strong {
  color: var(--color-accent);
  font-size: 2rem;
}

.primary-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.5rem;
  background: var(--color-accent);
  color: #101c19;
  border: none;
  border-radius: 0.5rem;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  text-decoration: none;
}

.primary-button:hover {
  filter: brightness(1.1);
}

.simulation-note {
  color: var(--color-text-muted);
  font-size: 0.875rem;
  margin: 0;
}

.order-summary .simulation-note {
  text-align: center;
}

.back-link {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-muted);
  text-decoration: none;
}

.back-link:hover {
  color: var(--color-accent);
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 4rem 1.5rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
}

.empty-cart svg {
  color: var(--color-accent);
}

@media (max-width: 1000px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .checkout-card {
    padding: 1.25rem;
  }

  .page-heading h1 {
    font-size: 2rem;
  }
}
</style>

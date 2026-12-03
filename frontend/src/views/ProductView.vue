<script setup lang="ts">
import { products } from '@/data/products'
import { useCartStore } from '@/stores/cartStore'
import { formatPrice } from '@/utils/formatPrice'
import { ShoppingCart, Check, Layers, ArrowRight, Mountain } from '@lucide/vue'

const cartStore = useCartStore()

function getProductQuantity(productId: string): number {
  return cartStore.items.find((item) => item.product.id === productId)?.quantity ?? 0
}
</script>

<template>
  <main class="product-page">
    <div class="breadcrumb">
      <RouterLink to="/">Home</RouterLink>
      <span>/</span>
      <span>Product</span>
    </div>

    <article v-for="product in products" :key="product.id" class="product">
      <div class="product-layout">
        <!-- Product preview -->
        <div class="product-preview">
          <div class="preview-header">
            <Layers :size="26" />
            <span>WORLDGEN STUDIO</span>
          </div>

          <div class="preview-artwork">
            <Mountain :size="120" :stroke-width="1" />
            <h2>WorldGen Studio</h2>
            <p>Create worlds without limits.</p>
          </div>

          <div class="preview-footer">
            <span>Procedural Generation</span>
            <span>2D / Isometric</span>
          </div>
        </div>

        <!-- Product details -->
        <div class="product-details">
          <span class="eyebrow"> PROCEDURAL GENERATION SOFTWARE </span>

          <h1>{{ product.name }}</h1>

          <p class="product-version">{{ product.edition }} · Version {{ product.version }}</p>

          <p class="product-description">
            {{ product.description }}
          </p>

          <div class="purchase-area">
            <div class="price">
              {{ formatPrice(product.priceInCents) }}
            </div>

            <p class="purchase-type">One-time purchase</p>

            <button type="button" class="add-to-cart" @click="cartStore.addProduct(product)">
              <ShoppingCart :size="22" />
              Add to cart
            </button>

            <div v-if="getProductQuantity(product.id) > 0" class="cart-feedback">
              <Check :size="20" />

              {{ getProductQuantity(product.id) }}
              in your cart
            </div>

            <RouterLink to="/cart" class="view-cart">
              View shopping cart
              <ArrowRight :size="18" />
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Product features -->
      <section class="features">
        <span class="eyebrow">YOUR CREATIVE TOOLKIT</span>

        <h2>What's included</h2>

        <p>Discover the capabilities of WorldGen Studio.</p>

        <div class="feature-grid">
          <div v-for="feature in product.features" :key="feature" class="feature-card">
            <div class="feature-icon">
              <Check :size="22" />
            </div>

            <h3>{{ feature }}</h3>
          </div>
        </div>
      </section>
    </article>
  </main>
</template>

<style scoped>
.product-page {
  width: var(--container-width, 90%);
  max-width: var(--max-width, 1600px);
  margin: 0 auto;
  padding: 3rem 0 5rem;
}

.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  color: var(--color-text-muted);
  margin-bottom: 2rem;
}

.breadcrumb a {
  color: var(--color-accent);
  text-decoration: none;
}

.product-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 3rem;
  align-items: start;
}

/* Product preview */

.product-preview {
  display: flex;
  flex-direction: column;
  min-height: 28rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  overflow: hidden;
}

.preview-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem;
  color: var(--color-accent);
  font-weight: 600;
  letter-spacing: 0.1em;
}

.preview-artwork {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 3rem 1rem;

  background:
    radial-gradient(ellipse at center, #55d6a025, transparent 70%),
    repeating-linear-gradient(0deg, transparent, transparent 39px, #55d6a012 40px),
    repeating-linear-gradient(90deg, transparent, transparent 39px, #55d6a012 40px);
}

.preview-artwork svg {
  color: var(--color-accent);
}

.preview-artwork h2 {
  font-size: 2rem;
  margin-bottom: 0;
}

.preview-artwork p {
  color: var(--color-text-muted);
}

.preview-footer {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1.5rem;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
}

/* Product details */

.product-details {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.eyebrow {
  color: var(--color-accent);
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}

.product-details h1 {
  font-size: 3rem;
  line-height: 1.2;
  margin: 1rem 0 0.5rem;
}

.product-version {
  color: var(--color-text-muted);
  margin: 0;
}

.product-description {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--color-text-muted);
  margin: 1.5rem 0;
}

.purchase-area {
  width: 100%;
  border-top: 1px solid var(--color-border);
  padding-top: 1.5rem;
}

.price {
  font-size: 3rem;
  font-weight: 700;
  color: var(--color-accent);
}

.purchase-type {
  color: var(--color-text-muted);
  margin: 0 0 1.5rem;
}

.add-to-cart {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem;
  border: none;
  border-radius: 0.5rem;
  background: var(--color-accent);
  color: #101c19;
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
}

.add-to-cart:hover {
  filter: brightness(1.1);
}

.cart-feedback {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
  color: var(--color-accent);
}

.view-cart {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text);
  margin-top: 1rem;
}

/* Features */

.features {
  margin-top: 4rem;
  padding-top: 3rem;
  border-top: 1px solid var(--color-border);
}

.features h2 {
  font-size: 2rem;
  margin: 0.75rem 0;
}

.features > p {
  color: var(--color-text-muted);
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1.25rem;
  margin-top: 2rem;
}

.feature-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  padding: 1.5rem;
  border-radius: 0.75rem;
}

.feature-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 0.5rem;
  background: #55d6a015;
  color: var(--color-accent);
}

.feature-card h3 {
  font-size: 1.125rem;
  margin-bottom: 0;
}

/* Responsive layout */

@media (max-width: 900px) {
  .product-layout {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .product-details h1 {
    font-size: 2.25rem;
  }
}
</style>

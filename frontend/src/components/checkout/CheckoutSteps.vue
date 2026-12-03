<script setup lang="ts">
import { CircleCheck, ChevronRight } from '@lucide/vue'
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()

const currentStep = computed(() => {
  switch (route.path) {
    case '/cart':
      return 'cart'
    case '/checkout':
      return 'checkout'
    case '/order-confirmation':
      return 'confirmation'
    default:
      return null
  }
})
</script>

<template>
  <div class="checkout-steps">
    <!-- Cart -->
    <RouterLink v-if="currentStep === 'checkout'" to="/cart" class="step completed">
      <CircleCheck :size="16" />
      <span>Cart</span>
    </RouterLink>

    <div
      v-else
      class="step"
      :class="{
        active: currentStep === 'cart',
        completed: currentStep === 'confirmation',
      }"
    >
      <CircleCheck v-if="currentStep === 'confirmation'" :size="16" />
      <span>Cart</span>
    </div>

    <ChevronRight class="separator" :size="16" />

    <!-- Checkout -->
    <div
      class="step"
      :class="{
        active: currentStep === 'checkout',
        completed: currentStep === 'confirmation',
      }"
    >
      <CircleCheck v-if="currentStep === 'confirmation'" :size="16" />
      <span>Checkout</span>
    </div>

    <ChevronRight class="separator" :size="16" />

    <!-- Confirmation -->
    <div
      class="step"
      :class="{
        active: currentStep === 'confirmation',
      }"
    >
      <span>Confirmation</span>
    </div>
  </div>
</template>

<style scoped>
.checkout-steps {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1.5rem 0;
}

.step {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 1rem;
  color: var(--color-text-muted);
  text-decoration: none;
}

.step.active {
  color: var(--color-text);
  font-weight: 700;
}

.step.completed {
  color: var(--color-accent);
}

a.step:hover {
  text-decoration: underline;
}

.separator {
  color: var(--color-text-muted);
  flex-shrink: 0;
}
</style>

<script setup lang="ts">
import { CircleCheck, ChevronRight } from '@lucide/vue'
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const steps = [
  { path: '/cart', label: 'Cart' },
  { path: '/checkout', label: 'Checkout' },
  { path: '/order-review', label: 'Review order' },
  { path: '/order-confirmation', label: 'Confirmation' },
]
const current = computed(() => steps.findIndex((step) => step.path === route.path))
</script>

<template>
  <nav aria-label="Checkout progress">
    <ol class="checkout-steps">
      <li v-for="(step, index) in steps" :key="step.path" class="step-item">
        <ChevronRight v-if="index > 0" :size="16" aria-hidden="true" />
        <RouterLink v-if="index < current && current < 3" :to="step.path" class="step completed">
          <CircleCheck :size="16" aria-hidden="true" />{{ step.label }}
        </RouterLink>
        <span
          v-else
          class="step"
          :class="{ active: index === current, completed: index < current }"
          :aria-current="index === current ? 'step' : undefined"
        >
          <CircleCheck v-if="index < current" :size="16" aria-hidden="true" />{{ step.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.checkout-steps {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1.5rem 0;
  margin: 0;
  list-style: none;
}
.step-item,
.step {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.step-item,
.step {
  color: var(--color-text-muted);
}
.step {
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
</style>

<script setup lang="ts">
import BrandMark from '@/components/BrandMark.vue'
import MotionMark from './MotionMark.vue'
</script>

<template>
  <section class="brand-showcase">
    <div class="section-heading">
      <p class="eyebrow">BRAND IDENTITY</p>
      <h2>One vision. Three expressions.</h2>
      <p>Discover the visual identity of Project WorldGen.</p>
    </div>

    <div class="brand-grid">
      <article class="brand-card">
        <p class="number">01 / WORD MARK</p>
        <div class="brand-stage">
          <span class="wordmark">Project <span class="accent">WorldGen</span></span>
        </div>
        <h3>Word mark</h3>
        <slot name="word-description">
          <!-- TODO: Add your own explanation of the name. -->
        </slot>
      </article>
      <article class="brand-card">
        <p class="number">02 / FIGURATIVE MARK</p>
        <div class="brand-stage">
          <BrandMark />
        </div>
        <h3>Figurative mark</h3>
        <slot name="symbol-description">
          <!-- TODO: Add your own interpretation of the symbol. -->
        </slot>
      </article>
      <article class="brand-card">
        <p class="number">03 / MOTION MARK</p>
        <div class="brand-stage motion-stage">
          <MotionMark />
        </div>
        <h3>Motion mark</h3>
        <slot name="motion-description">
          <!-- TODO: Add your own explanation of the motion sequence. -->
        </slot>
      </article>
    </div>
  </section>
</template>

<style scoped>
.brand-showcase {
  padding: 3rem 0;
}
.section-heading {
  margin-bottom: 2rem;
}
.eyebrow,
.number {
  color: var(--color-accent);
  font-weight: 700;
  font-size: 0.875rem;
  letter-spacing: 0.08em;
}
.section-heading h2 {
  margin: 0.5rem 0;
}
.section-heading > p:last-child {
  color: var(--color-text-muted);
}
.brand-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}
.brand-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  background: var(--color-surface);
  overflow-wrap: anywhere;
}
.number {
  margin: 0 0 1rem;
}
.brand-stage {
  flex: 1;
  display: grid;
  place-items: center;
  min-height: 15rem;
  align-content: center;
  padding: 1rem;
  background: var(--color-background);
  border-radius: 0.75rem;
}
.wordmark {
  font-size: 1.7rem;
  font-weight: 700;
  text-align: center;
  line-height: 1.2;
}
.brand-stage {
  --brand-mark-size: 10rem;
}
.brand-card h3 {
  margin: 1.25rem 0 0.5rem;
}
.brand-card :slotted(p) {
  color: var(--color-text-muted);
  margin: 0.25rem 0;
}

.accent {
  color: var(--color-accent);
}

@media (max-width: 1050px) {
  .brand-grid {
    grid-template-columns: 1fr;
  }
}
</style>

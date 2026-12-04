<script setup lang="ts">
import BrandShowcase from '@/components/about/BrandShowcase.vue'
import BrandMark from '@/components/BrandMark.vue'
</script>

<template>
  <main class="about-page">
    <section class="about-hero">
      <div class="hero-copy">
        <p class="eyebrow">ABOUT US</p>
        <h1>Creating worlds.<br />Empowering creators.</h1>
        <p class="intro">
          Project WorldGen explores procedural terrain generation for game developers and creative
          projects.
        </p>
        <!-- TODO: Add your own company story and vision. -->
        <RouterLink to="/contact" class="contact-link">Get in touch</RouterLink>
      </div>
      <div class="hero-art">
        <BrandMark decorative class="hero-symbol" />
        <p class="lockup">Project <span>WorldGen</span></p>
      </div>
    </section>

    <BrandShowcase>
      <template #word-description>
        <!-- Add your own explanation of the word mark here. -->
      </template>
      <template #symbol-description>
        <!-- Add your own explanation of the figurative mark here. -->
      </template>
      <template #motion-description>
        <!-- Add your own explanation of the motion mark here. -->
      </template>
    </BrandShowcase>

    <!-- Add the researched Nice classes and your reasoning here before submission. -->
  </main>
</template>

<style scoped>
.about-page {
  width: var(--container-width, 90%);
  max-width: var(--max-width, 1600px);
  margin: 0 auto;
  padding: 3rem 0 5rem;
  flex: 1;
  overflow-wrap: anywhere;
}
.about-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  align-items: center;
  gap: 2.5rem;
  padding: 2rem 0 3rem;
  border-bottom: 1px solid var(--color-border);
}
.eyebrow {
  font-size: 0.875rem;
  letter-spacing: 0.12em;
  font-weight: 700;
  color: var(--color-accent);
}
h1 {
  margin: 0.75rem 0 1rem;
}
.intro {
  color: var(--color-text-muted);
  max-width: 38rem;
  font-size: 1.125rem;
}
.contact-link {
  display: inline-block;
  margin-top: 1rem;
  border: 1px solid var(--color-accent);
  border-radius: 0.5rem;
  padding: 0.65rem 1rem;
  color: var(--color-accent);
  font-weight: 600;
}
.hero-art {
  display: grid;
  justify-items: center;
  padding: 2rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  background: var(--color-surface);
}
.hero-symbol {
  --brand-mark-size: 10rem;
}
.lockup {
  font-size: 1.8rem;
  font-weight: 700;
  text-align: center;
  margin: 1rem 0 0;
  line-height: 1.2;
}
.lockup span {
  color: var(--color-accent);
}
@media (max-width: 850px) {
  .about-hero {
    grid-template-columns: 1fr;
  }
  .about-page {
    width: 90%;
  }
}
</style>

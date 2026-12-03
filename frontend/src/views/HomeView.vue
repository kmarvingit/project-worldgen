<script setup lang="ts">
import { Layers, SlidersHorizontal, Zap, Check } from '@lucide/vue'
import TerrainPreview from '@/components/TerrainPreview.vue'
</script>

<template>
  <section class="hero">
    <div class="hero-container">
      <h1>
        Generate worlds.
        <span>Without limits.</span>
      </h1>

      <p>Procedural world generation software for game developers.</p>

      <RouterLink to="/product" class="explore-button">
        Explore WorldGen <span aria-hidden="true">→</span>
      </RouterLink>
    </div>
  </section>

  <section class="features">
    <article class="feature">
      <div class="feature-icon">
        <Layers size="2rem" aria-hidden="true" />
      </div>

      <div class="feature-content">
        <h2>Procedural Generation</h2>
        <p>Create vast, unique worlds with powerful and flexible generation tools.</p>
      </div>
    </article>

    <article class="feature">
      <div class="feature-icon">
        <SlidersHorizontal size="2rem" aria-hidden="true" />
      </div>

      <div class="feature-content">
        <h2>Highly Customizable</h2>
        <p>Shape your worlds with modular algorithms and intuitive controls.</p>
      </div>
    </article>

    <article class="feature">
      <div class="feature-icon">
        <Zap size="2rem" aria-hidden="true" />
      </div>

      <div class="feature-content">
        <h2>Built for Games</h2>
        <p>Designed for performance, scalability, and seamless integration.</p>
      </div>
    </article>
  </section>

  <section class="showcase">
    <div class="showcase-image">
      <TerrainPreview />
    </div>

    <div class="showcase-content">
      <h2>From Noise to Worlds</h2>

      <p>
        Turn simple parameters into rich, playable landscapes — from rolling hills to massive
        mountain ranges.
      </p>

      <ul>
        <li><Check size="1.25rem" aria-hidden="true" />Terrain, biomes, and climate</li>
        <li><Check size="1.25rem" aria-hidden="true" />Erosion and realistic detail</li>
        <li><Check size="1.25rem" aria-hidden="true" />Deterministic and seed-based</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;

  min-height: 480px;
  display: flex;
  align-items: center;
}

.hero-container {
  width: 90%;
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 4rem 0;
}

.hero h1 {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  margin: 0 0 1.5rem;
}

.hero h1 span {
  display: block;
  color: var(--color-accent);
}

.hero p {
  font-size: 1.2rem;
  color: var(--color-text-muted);
  margin-bottom: 2rem;
}

.explore-button {
  display: inline-flex;
  align-items: center;
  gap: 1rem;

  padding: 0.9rem 1.5rem;
  background-color: var(--color-accent);
  color: var(--color-background);

  border-radius: 10px;
  text-decoration: none;
  font-weight: 600;
}

.explore-button:hover {
  text-decoration: underline;
}

.hero::before {
  content: '';
  position: absolute;

  width: 1200px;
  height: 650px;

  left: 62%;
  top: 50%;

  background: repeating-radial-gradient(
    ellipse at center,
    transparent 0px,
    transparent 36px,
    var(--color-accent) 37px,
    var(--color-accent) 39px,
    transparent 40px
  );

  mask-image: radial-gradient(ellipse closest-side at center, black 10%, transparent 80%);

  transform: translate(-50%, -50%) rotate(-25deg);

  opacity: 0.65;
  z-index: -1;
  pointer-events: none;
}

.features {
  max-width: var(--max-width);
  margin: 0 auto;

  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.feature {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 1.5rem;
  transition:
    background-color 0.3s ease,
    border-color 0.3s;
}

.feature-icon {
  width: 2rem;
  height: 2rem;

  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.feature-content h2 {
  font-size: 1.5rem;
  line-height: 2rem;
  margin: 0;
}

/*
.feature:not(:last-child)::after {
  content: '';
  position: absolute;

  right: -1rem;
  top: 50%;
  transform: translateY(-50%);

  width: 1px;
  height: 60%;

  background-color: var(--color-border);
}

@media (max-width: 768px) {
  .feature::after {
    display: none;
  }
}
*/
.showcase {
  width: var(--container-width);
  max-width: var(--max-width);
  margin: 0 auto;

  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 3rem;
  align-items: center;

  padding: 3rem 0;
}

.showcase-content ul {
  list-style: none;
  padding: 0;
  margin: 1.5rem 0 0;
}

.showcase-content li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.showcase-content li svg {
  color: var(--color-accent);
  flex-shrink: 0;
}
</style>

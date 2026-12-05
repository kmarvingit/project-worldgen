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
        <details class="brand-faq">
          <summary>What does "Project WorldGen" mean?</summary>
          <p>
            "WorldGen" is short for "world generation". The "Gen” in the name also hints at
            "genesis", the creation of a world. "Project" reflects how game developers use the tool:
            they start with an idea and shape a world for their own game.
          </p>
        </details>
      </template>

      <template #symbol-description>
        <details class="brand-faq">
          <summary>What do the mountain and layers represent?</summary>
          <p>
            The three stacked layers show how a landscape takes shape. The curved lines represent
            elevation on a map, while the mountain shows that same idea in three dimensions.
          </p>
        </details>
      </template>

      <template #motion-description>
        <details class="brand-faq">
          <summary>Why does the logo build from the bottom up?</summary>
          <p>
            The animation starts with the base (our what), adds the middle layer (the terrain), and
            finishes the terrain with the mountain. The name "Project WorldGen" appears last, once
            the world has taken shape.
          </p>
        </details>
      </template>
    </BrandShowcase>

    <details>
      <summary>Which Nice class applies to the Project WorldGen marks?</summary>

      <p>
        Our word mark, mountain symbol and motion mark all identify the same product: downloadable
        software that game developers use to generate terrain. This places all three marks in Nice
        Class 9.
      </p>

      <p>
        <a
          href="https://euipo.europa.eu/ec2/search/find?language=de&amp;text=herunterladbare+Software&amp;harmonised=true"
        >
          EUIPO TMclass search for “herunterladbare Software”
        </a>
        (accessed 5 December 2026)
      </p>
    </details>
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

.brand-faq {
  margin-top: 1rem;
  border-top: 1px solid var(--color-border);
}

.brand-faq summary {
  padding: 0.875rem 0;
  color: var(--color-text);
  font-weight: 600;
  line-height: 1.4;
  cursor: pointer;
}

.brand-faq summary::marker {
  color: var(--color-accent);
}

.brand-faq summary:hover {
  text-decoration: underline;
}

.brand-faq summary:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 2px;
}

.brand-faq p {
  margin: 0 0 1rem;
  color: var(--color-text-muted);
  line-height: 1.6;
}
</style>

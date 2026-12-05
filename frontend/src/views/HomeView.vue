<script setup lang="ts">
import {
  Layers,
  SlidersHorizontal,
  Zap,
  Shuffle,
  Box,
  Gamepad2,
  Bot,
  CodeXml,
  Mountain,
  Download,
} from '@lucide/vue'
import TerrainPreview from '@/components/TerrainPreview.vue'
import PurchaseSection from '@/components/home/PurchaseSection.vue'

const platforms = [
  { name: 'Unity', description: 'Game Engine', icon: Box },
  { name: 'Unreal Engine', description: 'Game Engine', icon: Gamepad2 },
  { name: 'Godot', description: 'Game Engine', icon: Bot },
  { name: 'Custom Engines', description: 'Flexible Export', icon: CodeXml },
]

const exportFormats = ['PNG Heightmaps', 'RAW', 'OBJ', 'JSON']

const workflowSteps = [
  {
    title: 'Configure',
    description: 'Choose your algorithm, define your seed and customize generation parameters.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Generate',
    description: 'Explore unique landscapes and refine your terrain in real time.',
    icon: Mountain,
  },
  {
    title: 'Export',
    description: 'Bring your generated world into your development workflow.',
    icon: Download,
  },
]
</script>

<template>
  <main class="home-page">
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
      <div class="showcase-heading">
        <p class="showcase-eyebrow">Interactive Product Demo</p>
        <h2>From Noise to Worlds.</h2>
        <p>Experiment with procedural generation and create your own unique landscape.</p>
      </div>

      <TerrainPreview />

      <div class="showcase-benefits">
        <div><Layers :size="22" aria-hidden="true" /><span>Multiple algorithms</span></div>
        <div><Shuffle :size="22" aria-hidden="true" /><span>Seed-based generation</span></div>
        <div>
          <SlidersHorizontal :size="22" aria-hidden="true" /><span>Real-time customization</span>
        </div>
      </div>
    </section>

    <section class="platforms">
      <div class="showcase-heading">
        <p class="showcase-eyebrow">Built for your workflow</p>
        <h2>Create here. Build anywhere.</h2>
        <p>Bring your procedurally generated worlds into your favorite game engine.</p>
      </div>

      <div class="platform-grid">
        <article v-for="platform in platforms" :key="platform.name" class="platform-card">
          <component :is="platform.icon" :size="32" aria-hidden="true" />
          <h3>{{ platform.name }}</h3>
          <p>{{ platform.description }}</p>
        </article>
      </div>

      <ul class="export-formats">
        <li v-for="format in exportFormats" :key="format">
          <CodeXml :size="16" aria-hidden="true" />
          <span>{{ format }}</span>
        </li>
      </ul>
      <p class="demo-note">
        Planned export formats and engine compatibility for the full product; exports are not
        included in this demo.
      </p>
    </section>

    <section class="workflow">
      <div class="showcase-heading">
        <p class="showcase-eyebrow">From idea to reality</p>
        <h2>Your world in three steps.</h2>
        <p>From your first seed to your next game world.</p>
      </div>

      <ol class="workflow-grid">
        <li v-for="(step, index) in workflowSteps" :key="step.title" class="workflow-step">
          <div class="step-marker">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
          </div>
          <div v-if="index < workflowSteps.length - 1" class="step-connector"></div>
          <component :is="step.icon" class="step-icon" :size="28" aria-hidden="true" />
          <h3>{{ step.title }}</h3>
          <p>{{ step.description }}</p>
        </li>
      </ol>
    </section>
    <PurchaseSection />
  </main>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 480px;
  display: flex;
  align-items: center;
}

.hero-container {
  width: var(--container-width);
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

  opacity: 0.1;
  z-index: -1;
  pointer-events: none;
}

.features {
  width: var(--container-width);
  max-width: var(--max-width);
  margin: 0 auto;
  overflow-wrap: anywhere;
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

.showcase {
  width: var(--container-width);
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 4rem 0;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.showcase-heading {
  text-align: center;
}

.showcase-heading h2 {
  margin: 0.5rem 0;
}

.showcase-heading p {
  margin: 0;
  color: var(--color-text-muted);
}

.showcase-heading .showcase-eyebrow {
  color: var(--color-accent);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.showcase-benefits {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  text-align: center;
  font-size: 0.875rem;
}

.showcase-benefits > div {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.showcase-benefits svg {
  color: var(--color-accent);
}

@media (max-width: 600px) {
  .showcase-benefits {
    grid-template-columns: 1fr;
  }
}

.platforms,
.workflow {
  width: var(--container-width);
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 3rem 0;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.platform-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

.platform-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  text-align: center;
  padding: 1.75rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  transition:
    background-color 0.2s,
    border-color 0.2s;
}

.platform-card:hover {
  background: var(--color-surface);
  border-color: var(--color-accent);
}

.platform-card svg {
  color: var(--color-text-muted);
}

.platform-card h3,
.workflow-step h3 {
  margin: 0;
  font-size: 1.125rem;
}

.platform-card p,
.workflow-step p {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

.export-formats {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.export-formats li {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.65rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-size: 0.875rem;
}

.export-formats svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

.demo-note {
  margin: -1rem 0 0;
  text-align: center;
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.workflow {
  background: var(--color-surface);
  border-radius: 12px;
  padding: 3.5rem 2rem 4rem;
  margin-bottom: 3rem;
  gap: 3rem;
}

.workflow-grid {
  --step-gap: 2rem;
  --marker-size: 4.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--step-gap);
}

.workflow-step {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
  min-width: 0;
}

.step-marker {
  width: var(--marker-size);
  height: var(--marker-size);
  display: grid;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: var(--color-background);
  margin-bottom: 1rem;
  flex-shrink: 0;
}

.step-marker span {
  width: 3.5rem;
  height: 3.5rem;
  display: grid;
  place-items: center;
  border: 1px solid var(--color-accent);
  border-radius: 50%;
  background: color-mix(in srgb, var(--color-accent) 12%, var(--color-background));
  color: var(--color-accent);
  font-size: 1.5rem;
  font-weight: 600;
}

.step-connector {
  position: absolute;
  top: calc(var(--marker-size) / 2);
  left: calc(50% + var(--marker-size) / 2);
  width: calc(100% + var(--step-gap) - var(--marker-size));
  border-top: 2px dashed var(--color-border);
}

.step-connector::after {
  content: '';
  position: absolute;
  left: 50%;
  top: -1px;
  width: 0.5rem;
  height: 0.5rem;
  border-top: 2px solid var(--color-accent);
  border-right: 2px solid var(--color-accent);
  background: var(--color-surface);
  transform: translate(-50%, -50%) rotate(45deg);
}

.step-icon {
  color: var(--color-accent);
  flex-shrink: 0;
}

.workflow-step p {
  max-width: 28ch;
  line-height: 1.6;
}

@media (max-width: 950px) {
  .features {
    grid-template-columns: 1fr;
  }

  .workflow-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .step-connector {
    display: none;
  }

  .workflow {
    padding: 2.5rem 1rem;
  }

  .platform-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 480px) {
  .platform-grid {
    grid-template-columns: 1fr;
  }
}

.showcase-heading h2 {
  font-size: var(--font-size-2xl);
}

.showcase-heading p {
  font-size: var(--font-size-md);
}

.showcase-heading .showcase-eyebrow {
  font-size: var(--font-size-sm);
}

.platform-card h3,
.workflow-step h3 {
  font-size: var(--font-size-lg);
}

.platform-card p,
.workflow-step p {
  font-size: var(--font-size-base);
}

.export-formats li {
  font-size: var(--font-size-base);
}

.demo-note {
  font-size: var(--font-size-base);
}

.showcase-benefits {
  font-size: var(--font-size-base);
}

.landscape-figure {
  margin: 0;
}

.landscape-figure img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
}

.landscape-figure figcaption {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.landscape-figure a {
  color: var(--color-accent);
  text-decoration: underline;
}

@media (max-width: 768px) {
  .hero::before {
    opacity: 0.05;
  }
}

@media (max-width: 480px) {
  .feature {
    flex-direction: column;
    align-items: flex-start;
    padding: 1rem;
    gap: 0.75rem;
  }

  .feature svg {
    flex-shrink: 0;
  }

  .feature h2,
  .feature h3 {
    overflow-wrap: anywhere;
  }
}
</style>

<script setup lang="ts">
import { Image, Layers, Mountain, FileText } from '@lucide/vue'
const lucideLicenseUrl = `${import.meta.env.BASE_URL}licenses/lucide.txt`
</script>

<template>
  <main class="copyright-page">
    <div class="copyright-page">
      <header class="page-heading">
        <p class="eyebrow">Legal information</p>
        <h1>Copyright &amp; Licenses</h1>
        <p>
          Information about the media, graphics and third-party resources used on Project WorldGen.
        </p>
      </header>

      <section class="license-card" aria-labelledby="icons-heading">
        <h2 id="icons-heading"><Layers :size="22" aria-hidden="true" /> Icons</h2>
        <p>
          Interface icons are provided by Lucide (@lucide/vue). Lucide icons are licensed under the
          ISC License; icons derived from Feather are covered by the MIT License.
        </p>
        <p>Copyright holders: Lucide Icons and Contributors; Cole Bemis (Feather).</p>
        <p>
          Both licenses permit commercial use and modification subject to the preservation of the
          applicable copyright and permission notices.
        </p>
        <div class="license-links">
          <a href="https://lucide.dev/license">Official Lucide license information</a>
          <a :href="lucideLicenseUrl">License notices for the installed package (TXT)</a>
        </div>
      </section>

      <section class="license-card" aria-labelledby="terrain-heading">
        <h2 id="terrain-heading">
          <Mountain :size="22" aria-hidden="true" /> Procedural Terrain &amp; Graphics
        </h2>
        <p>
          The interactive Terrain Playground generates landscape graphics directly from heightmap
          data. The website also contains project-specific CSS graphics. Development of these
          elements was assisted by AI.
        </p>
        <p>
          The external fractal landscape shown above is separately licensed and is not part of the
          terrain generator's output.
        </p>
      </section>

      <section class="license-card" aria-labelledby="text-heading">
        <h2 id="text-heading">
          <FileText :size="22" aria-hidden="true" /> Texts &amp; AI-assisted Content
        </h2>
        <p>Parts of the implementation were developed with assistance from ChatGPT (OpenAI).</p>
        <p>
          Rights in AI-generated output are governed by the applicable OpenAI terms and applicable
          law. This does not establish copyright protection for every AI-generated element or remove
          potential third-party rights.
        </p>
        <a href="https://openai.com/policies/eu-terms-of-use/">OpenAI Europe Terms of Use</a>
      </section>

      <!-- Add the verified typography and any additional media notices here before submission. -->
    </div>
  </main>
</template>

<style scoped>
.copyright-page {
  width: 100%;
  max-width: var(--max-width, 1200px);
  margin: 0 auto;
  padding: clamp(1rem, 4vw, 3rem) clamp(1rem, 3vw, 2rem) 4rem;
  color: var(--color-text);
  overflow-wrap: anywhere;
}

.page-heading {
  margin-bottom: 2rem;
}
.eyebrow {
  color: var(--color-accent);
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 0 0 0.5rem;
}
.page-heading h1 {
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.15;
  margin: 0 0 1rem;
}
.page-heading > p:last-child {
  color: var(--color-text-muted);
  max-width: 65ch;
}
.license-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: clamp(1rem, 3vw, 1.5rem);
  margin-bottom: 1rem;
  min-width: 0;
}
.license-card h2 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.25rem;
  line-height: 1.4;
  margin: 0 0 1rem;
}
.license-card h2 svg {
  color: var(--color-accent);
  flex-shrink: 0;
}
.license-card h3 {
  font-size: 1.125rem;
  margin: 0 0 0.5rem;
}
.license-card p {
  margin: 0 0 0.75rem;
  color: var(--color-text-muted);
}
.license-card a {
  color: var(--color-accent);
  text-decoration: underline;
  text-underline-offset: 0.18em;
  overflow-wrap: anywhere;
}
.license-card a:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}
.image-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: start;
  gap: 1.5rem;
}
.landscape {
  min-width: 0;
  margin: 0;
}
.landscape img {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 8px;
}
.landscape figcaption {
  color: var(--color-text-muted);
  font-size: 0.875rem;
  margin-top: 0.75rem;
}
.image-information {
  min-width: 0;
}
.license-facts {
  margin: 1rem 0;
}
.license-facts > div {
  display: grid;
  grid-template-columns: minmax(0, 7rem) minmax(0, 1fr);
  gap: 0.5rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--color-border);
}
.license-facts dt {
  color: var(--color-text-muted);
}
.license-facts dd {
  margin: 0;
  font-weight: 500;
}
.license-note {
  font-size: 0.875rem;
}
.license-links {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
}
@media (max-width: 780px) {
  .image-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 400px) {
  .license-facts > div {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.2rem;
  }
}
</style>

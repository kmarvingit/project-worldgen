<script setup lang="ts">
import { ref } from 'vue'
import { Play } from '@lucide/vue'
import BrandMark from '@/components/BrandMark.vue'

import areaBottom from '@/assets/images/brand/area-bottom.png'
import areaMiddle from '@/assets/images/brand/area-middle.png'
import areaTop from '@/assets/images/brand/area-top.png'

const animationKey = ref(0)
const animated = ref(false)

function playAnimation() {
  animated.value = true
  animationKey.value++
}

const phases = [
  { src: areaBottom, label: 'Dark base' },
  { src: areaMiddle, label: 'Green layer' },
  { src: areaTop, label: 'Mountain landscape' },
]
</script>

<template>
  <div class="motion-mark">
    <!-- Animated logo and company name -->
    <div :key="animationKey" class="motion-brand" :class="{ 'is-animated': animated }">
      <BrandMark decorative :animated="animated" class="motion-symbol" />

      <span class="brand-name"> Project <span class="accent">WorldGen</span> </span>
    </div>

    <button type="button" class="play-button" @click="playAnimation">
      <Play :size="18" aria-hidden="true" />
      Play animation
    </button>
  </div>
</template>

<style scoped>
.motion-mark {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  width: 100%;
  min-width: 0;
}

/* Complete animated brand */

.motion-brand {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
}

.motion-symbol {
  --brand-mark-size: 7rem;
}

.brand-name {
  position: relative;
  top: 0.25em;

  font-family: var(--font-brand);
  font-size: 1.4rem;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.035em;

  color: var(--color-text);
  text-align: left;
  overflow-wrap: anywhere;
}

.accent {
  color: var(--color-accent);
}

.motion-symbol {
  --brand-mark-size: 7rem;
}

/* Fourth animation phase */

.is-animated .brand-name {
  animation: reveal-name 0.65s ease-out 1.8s both;
}

@keyframes reveal-name {
  from {
    opacity: 0;
    transform: translateX(-0.75rem);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Play button */

.play-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  padding: 0.75rem 1rem;

  background: transparent;
  color: var(--color-accent);
  border: 1px solid var(--color-accent);
  border-radius: 0.5rem;

  font: inherit;
  cursor: pointer;
}

.play-button:hover {
  background: var(--color-surface);
}

.motion-description {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
  text-align: center;
}

/* Animation steps */

.phases {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  width: 100%;
}

.phases figure {
  margin: 0;
  min-width: 0;
  text-align: center;
}

.phase-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 6rem;
}

.phase-preview img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.phase-name {
  font-size: 0.9rem;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.phases figcaption {
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

@media (prefers-reduced-motion: reduce) {
  .is-animated .brand-name {
    animation: none;
  }
}
</style>

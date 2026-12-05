<script setup lang="ts">
import areaBottom from '@/assets/images/brand/area-bottom.png'
import areaMiddle from '@/assets/images/brand/area-middle.png'
import areaTop from '@/assets/images/brand/area-top.png'

withDefaults(
  defineProps<{
    decorative?: boolean
    animated?: boolean
  }>(),
  {
    decorative: false,
    animated: false,
  },
)
</script>

<template>
  <div
    class="brand-mark"
    :class="{ 'brand-mark--animated': animated }"
    :role="decorative ? undefined : 'img'"
    :aria-hidden="decorative ? 'true' : undefined"
    :aria-label="
      decorative
        ? undefined
        : 'Project WorldGen symbol with three stacked terrain layers and mountain peaks'
    "
  >
    <div>
      <img :src="areaBottom" class="brand-layer layer-bottom" alt="" draggable="false" />

      <img :src="areaMiddle" class="brand-layer layer-middle" alt="" draggable="false" />

      <img :src="areaTop" class="brand-layer layer-top" alt="" draggable="false" />
    </div>
  </div>
</template>

<style scoped>
.brand-mark {
  position: relative;
  display: block;

  width: var(--brand-mark-size, 10rem);
  max-width: 100%;
  aspect-ratio: 1 / 1.2;

  flex-shrink: 0;
  isolation: isolate;
}

.brand-layer {
  position: absolute;
  display: block;

  left: 0;
  width: 100%;
  height: auto;

  pointer-events: none;
  user-select: none;
}

/* Bottom layer */
.layer-bottom {
  bottom: 0;
}

/* Middle layer */
.layer-middle {
  bottom: 10%;
}

/* Mountains and terrain */
.layer-top {
  bottom: 20%;
}

/* Animation */
.brand-mark--animated .brand-layer {
  animation: build-layer 0.6s ease-out both;
}

.brand-mark--animated .layer-bottom {
  animation-delay: 0s;
}

.brand-mark--animated .layer-middle {
  animation-delay: 0.6s;
}

.brand-mark--animated .layer-top {
  animation-delay: 1.2s;
}

@keyframes build-layer {
  from {
    opacity: 0;
    transform: translateY(-20%);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .brand-mark--animated .brand-layer {
    animation: none;
  }
}
</style>

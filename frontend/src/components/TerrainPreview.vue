<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue'
import { generateHeightMap } from '@/utils/terrainGenerator'

const canvas = ref<HTMLCanvasElement | null>(null)

const mapWidth = 33
const mapHeight = 33

const seed = ref(42)
const gridSize = ref(4)
const waterLevel = ref(0.35)

const heightMap = computed(() => generateHeightMap(mapWidth, mapHeight, seed.value, gridSize.value))

onMounted(() => {
  drawTerrain()
})

function getTerrainColor(height: number): string {
  if (height < waterLevel.value * 0.7) return '#23536c'
  if (height < waterLevel.value) return '#397f9c'
  if (height < waterLevel.value + 0.05) return '#c5b681'
  if (height < 0.6) return '#699b59'
  if (height < 0.75) return '#3e754b'
  if (height < 0.86) return '#89958e'

  return '#e7eee8'
}

function drawTerrain() {
  const element = canvas.value

  if (!element) return

  const ctx = element.getContext('2d')

  if (!ctx) return

  const cellWidth = element.width / mapWidth
  const cellHeight = element.height / mapHeight

  ctx.clearRect(0, 0, element.width, element.height)

  for (let y = 0; y < mapHeight; y++) {
    for (let x = 0; x < mapWidth; x++) {
      const height = heightMap.value[y]![x]!

      ctx.fillStyle = getTerrainColor(height)

      ctx.fillRect(x * cellWidth, y * cellHeight, cellWidth, cellHeight)
    }
  }
}

function randomizeSeed() {
  seed.value = Math.floor(Math.random() * 1000000)
}

watch([heightMap, waterLevel], () => {
  drawTerrain()
})
</script>

<template>
  <div class="terrain-preview">
    <canvas
      ref="canvas"
      width="528"
      height="528"
      aria-label="Procedurally generated terrain preview"
    ></canvas>

    <div class="terrain-controls">
      <label>
        World Seed

        <input type="number" v-model.number="seed" />
      </label>

      <button type="button" @click="randomizeSeed">Generate World</button>

      <label>
        Grid Size: {{ gridSize }}

        <input type="range" min="2" max="16" step="1" v-model.number="gridSize" />
      </label>

      <label>
        Water Level: {{ Math.round(waterLevel * 100) }}%

        <input type="range" min="0.1" max="0.5" step="0.01" v-model.number="waterLevel" />
      </label>
    </div>
  </div>
</template>

<style scoped>
canvas {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
}
</style>

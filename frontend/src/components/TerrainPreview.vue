<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { generateHeightMap, generateRecursiveHeightMap } from '@/utils/terrainGenerator'

const canvas = ref<HTMLCanvasElement | null>(null)

const mapWidth = 33
const mapHeight = 33

// Terrain parameters
const seed = ref(42)
const gridSize = ref(4)
const waterLevel = ref(0.35)

const algorithm = ref<'value' | 'recursive'>('value')
const roughness = ref(0.3)

// Rendering parameters
const viewMode = ref<'2d' | 'isometric'>('isometric')
const heightScale = ref(70)

const tileWidth = 16
const tileHeight = 7

// Generate heightmap
const heightMap = computed(() => {
  if (algorithm.value === 'recursive') {
    return generateRecursiveHeightMap(mapWidth, seed.value, roughness.value)
  }

  return generateHeightMap(mapWidth, mapHeight, seed.value, gridSize.value)
})

// Initial rendering
onMounted(() => {
  drawTerrain()
})

// Redraw when parameters change
watch(
  [heightMap, waterLevel, heightScale, viewMode],
  () => {
    drawTerrain()
  },
  { flush: 'post' },
)

// Generate a new random seed
function randomizeSeed() {
  seed.value = Math.floor(Math.random() * 1000000)
}

// Assign a color to a height value
function getTerrainColor(height: number): string {
  if (height < waterLevel.value * 0.7) return '#23536c'
  if (height < waterLevel.value) return '#397f9c'
  if (height < waterLevel.value + 0.05) return '#c5b681'
  if (height < 0.6) return '#699b59'
  if (height < 0.75) return '#3e754b'
  if (height < 0.86) return '#89958e'

  return '#e7eee8'
}

// Select rendering mode
function drawTerrain() {
  if (viewMode.value === '2d') {
    drawTopDown()
  } else {
    drawIsometric()
  }
}

// Render the terrain from above
function drawTopDown() {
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

// Project terrain coordinates onto the canvas
function project(x: number, y: number, height: number) {
  return {
    x: 320 + ((x - y) * tileWidth) / 2,
    y: 90 + ((x + y) * tileHeight) / 2 - height * heightScale.value,
  }
}

// Render the terrain using isometric-style projection
function drawIsometric() {
  const element = canvas.value

  if (!element) return

  const ctx = element.getContext('2d')

  if (!ctx) return

  ctx.clearRect(0, 0, element.width, element.height)

  const map = heightMap.value

  // Draw polygons from back to front
  for (let sum = 0; sum <= mapWidth + mapHeight - 4; sum++) {
    for (let x = 0; x < mapWidth - 1; x++) {
      const y = sum - x

      if (y < 0 || y >= mapHeight - 1) continue

      // Retrieve four neighbouring height values
      const a = map[y]![x]!
      const b = map[y]![x + 1]!
      const c = map[y + 1]![x]!
      const d = map[y + 1]![x + 1]!

      // Project each corner onto the canvas
      const p1 = project(x, y, Math.max(a, waterLevel.value))

      const p2 = project(x + 1, y, Math.max(b, waterLevel.value))

      const p3 = project(x + 1, y + 1, Math.max(d, waterLevel.value))

      const p4 = project(x, y + 1, Math.max(c, waterLevel.value))

      // Determine the color of the polygon
      const averageHeight = (a + b + c + d) / 4

      // Create polygon
      ctx.beginPath()

      ctx.moveTo(p1.x, p1.y)
      ctx.lineTo(p2.x, p2.y)
      ctx.lineTo(p3.x, p3.y)
      ctx.lineTo(p4.x, p4.y)

      ctx.closePath()

      // Fill polygon
      ctx.fillStyle = getTerrainColor(averageHeight)
      ctx.fill()

      // Draw polygon edges
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)'
      ctx.lineWidth = 0.5
      ctx.stroke()
    }
  }
}

function resetParameters() {
  seed.value = 42
  gridSize.value = 4
  waterLevel.value = 0.35
  heightScale.value = 70
  viewMode.value = 'isometric'

  algorithm.value = 'value'
  roughness.value = 0.3
}
</script>

<template>
  <div class="terrain-preview">
    <div class="preview-header">
      <h3>Terrain Playground</h3>

      <div class="view-switch">
        <button
          type="button"
          :class="{ active: viewMode === '2d' }"
          :aria-pressed="viewMode === '2d'"
          @click="viewMode = '2d'"
        >
          2D
        </button>

        <button
          type="button"
          :class="{ active: viewMode === 'isometric' }"
          :aria-pressed="viewMode === 'isometric'"
          @click="viewMode = 'isometric'"
        >
          Isometric
        </button>
      </div>
    </div>

    <canvas
      ref="canvas"
      :width="viewMode === '2d' ? 528 : 640"
      :height="viewMode === '2d' ? 528 : 360"
      aria-label="Procedurally generated terrain preview"
    ></canvas>

    <div class="terrain-controls">
      <h3>Terrain Settings</h3>

      <div class="control-group">
        <label for="algorithm">Generation Algorithm</label>

        <select id="algorithm" v-model="algorithm">
          <option value="value">Value Noise</option>
          <option value="recursive">Recursive Midpoint Displacement</option>
        </select>
      </div>
      <div class="control-group">
        <label for="seed">World Seed</label>

        <div class="seed-controls">
          <input id="seed" type="number" v-model.number="seed" />

          <button class="generate-button" type="button" @click="randomizeSeed">
            Generate World
          </button>
        </div>
      </div>

      <div class="control-group">
        <label for="grid-size">
          Grid Size
          <div v-if="algorithm === 'value'" class="control-group">
            <label for="grid-size">
              Grid Size
              <span>{{ gridSize }}</span>
            </label>

            <input
              id="grid-size"
              type="range"
              min="2"
              max="16"
              step="1"
              v-model.number="gridSize"
            />
          </div>
          <div v-if="algorithm === 'recursive'" class="control-group">
            <label for="roughness">
              Roughness
              <span>{{ Math.round(roughness * 100) }}%</span>
            </label>

            <input
              id="roughness"
              type="range"
              min="0"
              max="1"
              step="0.01"
              v-model.number="roughness"
            />
          </div>
        </label>

        <input id="grid-size" type="range" min="2" max="16" step="1" v-model.number="gridSize" />
      </div>

      <div class="control-group">
        <label for="water-level">
          Water Level
          <span>{{ Math.round(waterLevel * 100) }}%</span>
        </label>

        <input
          id="water-level"
          type="range"
          min="0.1"
          max="0.5"
          step="0.01"
          v-model.number="waterLevel"
        />
      </div>

      <div v-if="viewMode === 'isometric'" class="control-group">
        <label for="height-scale">
          Height Scale
          <span>{{ heightScale }}</span>
        </label>

        <input
          id="height-scale"
          type="range"
          min="0"
          max="80"
          step="1"
          v-model.number="heightScale"
        />
      </div>

      <button type="button" class="reset-button" @click="resetParameters">Reset Parameters</button>
    </div>
  </div>
</template>

<style scoped>
.terrain-preview {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  overflow: hidden;
}

.preview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.preview-header h3 {
  margin: 0;
  font-size: 1.125rem;
}

.view-switch {
  display: flex;
  padding: 4px;
  gap: 4px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
}

.view-switch button {
  padding: 0.5rem 1rem;
  background-color: transparent;
  color: var(--color-text-muted);
  border: none;
  border-radius: 5px;
  font: inherit;
  cursor: pointer;
}

.view-switch button.active {
  background-color: var(--color-accent);
  color: var(--color-background);
}

canvas {
  display: block;
  width: 100%;
  height: auto;
  background-color: var(--color-background);
}

.terrain-controls {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
  border-top: 1px solid var(--color-border);
}

.terrain-controls h3 {
  margin: 0;
  font-size: 1.25rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.control-group label {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.control-group label span {
  color: var(--color-accent);
  font-weight: 600;
}

.seed-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.seed-controls input {
  flex: 1;
  min-width: 100px;
}

input[type='number'] {
  padding: 0.75rem;
  background-color: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font: inherit;
}

input[type='range'] {
  width: 100%;
  accent-color: var(--color-accent);
  cursor: pointer;
}

.generate-button {
  padding: 0.75rem 1rem;
  background-color: var(--color-accent);
  color: var(--color-background);
  border: none;
  border-radius: 6px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.reset-button {
  padding: 0.75rem 1rem;
  background-color: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font: inherit;
  cursor: pointer;
}

button:hover {
  filter: brightness(1.1);
}

input:focus-visible,
button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

select {
  width: 100%;
  padding: 0.75rem;
  background-color: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font: inherit;
  cursor: pointer;
}

select:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}
</style>

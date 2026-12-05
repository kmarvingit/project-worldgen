<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { Layers, Shuffle, SlidersHorizontal } from '@lucide/vue'
import { generateHeightMap, generateRecursiveHeightMap } from '@/utils/terrainGenerator'
import {
  calculateTerrainStatistics,
  formatRelativeElevation,
  getCellHeight,
  getTerrainColor,
  getTerrainType,
} from '@/utils/terrainStatistics'

const canvas = ref<HTMLCanvasElement | null>(null)

const mapWidth = 33
const mapHeight = 33

// Terrain parameters
const seed = ref(42)
const seedInput = ref<number | string>(42)
const validSeed = computed(
  () =>
    seedInput.value !== '' &&
    Number.isInteger(Number(seedInput.value)) &&
    Number(seedInput.value) >= 0 &&
    Number(seedInput.value) <= 4294967295,
)
const gridSize = ref(4)
const waterLevel = ref(0.35)

const algorithm = ref<'value' | 'recursive'>('value')
const roughness = ref(0.3)

// Rendering parameters
const viewMode = ref<'2d' | 'isometric'>('isometric')
const heightScale = ref(70)

const tileWidth = 16
const tileHeight = 9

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
  seedInput.value = Math.floor(Math.random() * 1000000)
}

function generateWorld() {
  if (validSeed.value) seed.value = Number(seedInput.value)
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

  const cellWidth = element.width / (mapWidth - 1)
  const cellHeight = element.height / (mapHeight - 1)

  ctx.clearRect(0, 0, element.width, element.height)

  for (let y = 0; y < mapHeight - 1; y++) {
    for (let x = 0; x < mapWidth - 1; x++) {
      const height = getCellHeight(heightMap.value, x, y)

      ctx.fillStyle = getTerrainColor(height, waterLevel.value)

      ctx.fillRect(x * cellWidth, y * cellHeight, cellWidth, cellHeight)
    }
  }
}

// Project terrain coordinates onto the canvas
function project(x: number, y: number, height: number) {
  return {
    x: 320 + ((x - y) * tileWidth) / 2,
    y: 120 + ((x + y) * tileHeight) / 2 - height * heightScale.value,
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
      const averageHeight = getCellHeight(map, x, y)

      // Create polygon
      ctx.beginPath()

      ctx.moveTo(p1.x, p1.y)
      ctx.lineTo(p2.x, p2.y)
      ctx.lineTo(p3.x, p3.y)
      ctx.lineTo(p4.x, p4.y)

      ctx.closePath()

      // Fill polygon
      ctx.fillStyle = getTerrainColor(averageHeight, waterLevel.value)
      ctx.fill()

      // Draw polygon edges
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.12)'
      ctx.lineWidth = 0.5
      ctx.stroke()
    }
  }
}

// Keep the textual alternative synchronized with the rendered terrain.
const statistics = computed(() => calculateTerrainStatistics(heightMap.value, waterLevel.value))
const terrainSummary = computed(
  () =>
    `Seed ${seed.value}. ${statistics.value.waterCoverage.toFixed(1)}% water coverage. ` +
    `Elevation ranges from ${formatRelativeElevation(statistics.value.minElevation, waterLevel.value)} to ` +
    `${formatRelativeElevation(statistics.value.maxElevation, waterLevel.value)} relative terrain units, with water level at zero. Full statistics and spatial details follow.`,
)

// Announce updates after the user stops changing a slider.
const statusMessage = ref('')
watch([heightMap, waterLevel], (_, __, onCleanup) => {
  const timer = setTimeout(() => {
    statusMessage.value =
      `Terrain updated. Seed ${seed.value}. ` +
      `${statistics.value.waterCoverage.toFixed(1)}% water coverage.`
  }, 400)
  onCleanup(() => clearTimeout(timer))
})

// Optional cell inspection provides spatial information without relying on color.
const selectedRow = ref(1)
const selectedColumn = ref(1)
const selectedCell = computed(() => {
  const x = selectedColumn.value - 1
  const y = selectedRow.value - 1
  const map = heightMap.value
  const elevation = getCellHeight(map, x, y)
  return {
    type: getTerrainType(elevation, waterLevel.value),
    elevation,
    corners: [map[y]![x]!, map[y]![x + 1]!, map[y + 1]![x]!, map[y + 1]![x + 1]!],
  }
})

function resetParameters() {
  seed.value = 42
  seedInput.value = 42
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
      <h3><Layers :size="20" aria-hidden="true" /> Terrain Playground</h3>
      <div class="view-switch" role="group" aria-label="Terrain view">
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

    <div class="studio-layout">
      <div class="preview-viewport">
        <div class="canvas-stage">
          <canvas
            ref="canvas"
            :class="{ 'top-down': viewMode === '2d' }"
            :width="viewMode === '2d' ? 528 : 640"
            :height="viewMode === '2d' ? 528 : 420"
            role="img"
            :aria-label="`${viewMode === '2d' ? 'Top-down' : 'Isometric'} terrain preview`"
            aria-describedby="terrain-summary"
          ></canvas>
        </div>
        <p id="terrain-summary" class="sr-only">{{ terrainSummary }}</p>
        <div class="preview-meta">
          <span>{{ mapWidth }} × {{ mapHeight }} vertices</span>
          <span class="active-seed">SEED {{ seed }}</span>
        </div>
        <div class="preview-legend">
          <p class="sr-only">Terrain distribution by map cell.</p>
          <ul class="terrain-legend" role="list" aria-label="Terrain distribution">
            <li v-for="item in statistics.distribution" :key="item.name">
              <span
                class="legend-dot"
                :style="{ backgroundColor: item.color }"
                aria-hidden="true"
              ></span>
              <span>{{ item.name }}</span>
              <strong>{{ item.percentage.toFixed(1) }}%</strong>
            </li>
          </ul>
        </div>
      </div>

      <div class="terrain-controls">
        <h4><SlidersHorizontal :size="18" aria-hidden="true" /> World Settings</h4>
        <div class="control-group">
          <label for="algorithm">Algorithm</label>
          <select id="algorithm" v-model="algorithm">
            <option value="value">Value Noise</option>
            <option value="recursive">Recursive Midpoint Displacement</option>
          </select>
        </div>

        <div class="control-group">
          <label for="seed">World Seed</label>
          <div class="seed-controls">
            <input
              id="seed"
              type="number"
              min="0"
              max="4294967295"
              step="1"
              v-model.number="seedInput"
            />
            <button
              type="button"
              class="shuffle-button"
              @click="randomizeSeed"
              aria-label="Randomize seed"
              title="Randomize seed"
            >
              <Shuffle :size="18" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div v-if="algorithm === 'value'" class="control-group">
          <label for="grid-size"
            >Grid Size <span aria-hidden="true">{{ gridSize }}</span></label
          >
          <input id="grid-size" type="range" min="2" max="16" step="1" v-model.number="gridSize" />
        </div>
        <div v-else class="control-group">
          <label for="roughness"
            >Roughness <span aria-hidden="true">{{ Math.round(roughness * 100) }}%</span></label
          >
          <input
            id="roughness"
            :aria-valuetext="`${Math.round(roughness * 100)} percent`"
            type="range"
            min="0"
            max="1"
            step="0.01"
            v-model.number="roughness"
          />
        </div>

        <div class="control-group">
          <label for="water-level"
            >Water Level <span aria-hidden="true">{{ Math.round(waterLevel * 100) }}%</span></label
          >
          <input
            id="water-level"
            :aria-valuetext="`${Math.round(waterLevel * 100)} percent`"
            type="range"
            min="0.1"
            max="0.5"
            step="0.01"
            v-model.number="waterLevel"
          />
        </div>

        <div v-if="viewMode === 'isometric'" class="control-group">
          <label for="height-scale"
            >Height Scale <span aria-hidden="true">{{ heightScale }}</span></label
          >
          <input
            id="height-scale"
            type="range"
            min="0"
            max="80"
            step="1"
            v-model.number="heightScale"
          />
        </div>

        <div class="control-actions">
          <button
            type="button"
            class="generate-button"
            :disabled="!validSeed"
            @click="generateWorld"
          >
            Generate World
          </button>
          <button type="button" class="reset-button" @click="resetParameters">
            Reset Parameters
          </button>
        </div>
      </div>
    </div>

    <section class="terrain-statistics" aria-labelledby="terrain-statistics-heading">
      <h4 id="terrain-statistics-heading">Terrain Statistics</h4>
      <dl class="elevation-grid">
        <div>
          <dt>Lowest point</dt>
          <dd>{{ formatRelativeElevation(statistics.minElevation, waterLevel) }}</dd>
        </div>
        <div>
          <dt>Average elevation</dt>
          <dd>{{ formatRelativeElevation(statistics.avgElevation, waterLevel) }}</dd>
        </div>
        <div>
          <dt>Highest point</dt>
          <dd>{{ formatRelativeElevation(statistics.maxElevation, waterLevel) }}</dd>
        </div>
      </dl>
      <p class="statistics-note">
        Relative terrain units (not metres). Water level = 0. Negative values are below water level;
        positive values are above it.
      </p>
      <p class="statistics-note">
        Elevation is calculated from {{ mapWidth * mapHeight }} vertices. Terrain distribution is
        based on {{ statistics.cellCount }} cells; percentages are rounded.
      </p>
      <details class="terrain-details">
        <summary>Detailed terrain description</summary>
        <p class="statistics-note">
          Regions use the top-down map orientation: north is the top edge.
        </p>
        <ul class="region-list">
          <li v-for="region in statistics.regions" :key="region.name">
            <strong>{{ region.name }}:</strong> {{ region.waterCoverage.toFixed(1) }}% water,
            {{ region.mountainCoverage.toFixed(1) }}% mountains or snow, average elevation
            {{ formatRelativeElevation(region.avgElevation, waterLevel) }} units.
          </li>
        </ul>
        <h5>Inspect a terrain cell</h5>
        <p class="statistics-note">
          Rows run north to south, columns west to east. Select a cell to read its type and four
          corner heights relative to water level.
        </p>
        <div class="cell-controls">
          <div class="control-group">
            <label for="terrain-row">Row</label>
            <select id="terrain-row" v-model.number="selectedRow">
              <option v-for="row in mapHeight - 1" :key="row" :value="row">{{ row }}</option>
            </select>
          </div>
          <div class="control-group">
            <label for="terrain-column">Column</label>
            <select id="terrain-column" v-model.number="selectedColumn">
              <option v-for="column in mapWidth - 1" :key="column" :value="column">
                {{ column }}
              </option>
            </select>
          </div>
        </div>
        <p aria-live="polite" aria-atomic="true">
          Terrain: {{ selectedCell.type }}. Average elevation:
          {{ formatRelativeElevation(selectedCell.elevation, waterLevel) }}.
        </p>
        <p class="statistics-note">
          Corner heights: northwest
          {{ formatRelativeElevation(selectedCell.corners[0]!, waterLevel) }}, northeast
          {{ formatRelativeElevation(selectedCell.corners[1]!, waterLevel) }}, southwest
          {{ formatRelativeElevation(selectedCell.corners[2]!, waterLevel) }}, southeast
          {{ formatRelativeElevation(selectedCell.corners[3]!, waterLevel) }}.
        </p>
      </details>
      <p class="sr-only" role="status">{{ statusMessage }}</p>
    </section>
  </div>
</template>

<style scoped>
.terrain-preview {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  width: 100%;
  max-width: var(--max-width);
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

.preview-header h3,
.terrain-controls h4 {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}

.preview-header h3 svg,
.terrain-controls h4 svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

.view-switch {
  display: flex;
  gap: 0.25rem;
  padding: 0.25rem;
  border: 1px solid var(--color-border);
  border-radius: 7px;
}

.view-switch button {
  background: transparent;
  color: var(--color-text-muted);
  padding: 0.4rem 0.75rem;
  border-radius: 5px;
  font: inherit;
  font-size: 0.875rem;
}

.view-switch button.active {
  background: var(--color-accent);
  color: var(--color-background);
}

.studio-layout {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
}

.preview-viewport {
  min-width: 0;
  display: flex;
  flex-direction: column;
  background-color: var(--color-terrain-background);
  padding: 1.5rem;
}

.canvas-stage {
  flex: 1;
  display: grid;
  place-items: center;
  min-width: 0;
}

canvas {
  display: block;
  width: 100%;
  height: auto;
}

canvas.top-down {
  max-width: 528px;
}

.preview-meta {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  color: var(--color-terrain-text);
  font-size: 0.75rem;
  margin-top: 1rem;
}

.active-seed {
  color: var(--color-terrain-seed);
  overflow-wrap: anywhere;
}

.terrain-controls {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  border-left: 1px solid var(--color-border);
}

.terrain-controls h4 {
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.control-group label {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.875rem;
}

.control-group label span {
  color: var(--color-accent);
  font-variant-numeric: tabular-nums;
}

.seed-controls {
  display: flex;
  gap: 0.5rem;
}

.seed-controls input {
  flex: 1;
  min-width: 0;
}

input[type='number'],
select {
  width: 100%;
  min-width: 0;
  padding: 0.65rem 0.75rem;
  color: var(--color-text);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font: inherit;
  font-size: 0.875rem;
}

input[type='range'] {
  width: 100%;
  margin: 0;
  accent-color: var(--color-accent);
  cursor: pointer;
}

.shuffle-button {
  display: grid;
  place-items: center;
  padding: 0.65rem;
  flex-shrink: 0;
}

.control-actions {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: auto;
}

.generate-button,
.reset-button {
  padding: 0.65rem 1rem;
  border-radius: 6px;
  font: inherit;
  font-size: 0.875rem;
}

.generate-button,
.shuffle-button {
  background: var(--color-accent);
  color: var(--color-background);
  font-weight: 600;
}

.generate-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.reset-button {
  background: transparent;
  color: var(--color-text-muted);
}

button:not(:disabled):hover {
  filter: brightness(1.1);
}

.terrain-statistics {
  border-top: 1px solid var(--color-border);
  padding: 1.25rem 1.5rem;
  color: var(--color-text);
  min-width: 0;
}
.terrain-statistics h4,
.terrain-statistics h5 {
  font-size: 1rem;
  margin: 0 0 0.75rem;
}
.statistics-note {
  color: var(--color-text-muted);
  font-size: 0.875rem;
  margin: 0.75rem 0;
}
.elevation-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
  gap: 0.75rem;
  margin: 1rem 0;
}
.elevation-grid div {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 0.75rem;
  min-width: 0;
}
.elevation-grid dt {
  color: var(--color-text-muted);
  font-size: 0.875rem;
}
.elevation-grid dd {
  color: var(--color-accent);
  font-size: 1.25rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  margin: 0.25rem 0 0;
  overflow-wrap: anywhere;
}
.preview-legend {
  border-top: 1px solid var(--color-border);
  padding-top: 0.75rem;
  margin-top: 1rem;
}
.terrain-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 0.8125rem;
  color: var(--color-terrain-text);
}
.terrain-legend li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  min-width: 0;
  max-width: 100%;
}
.terrain-legend strong {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.legend-dot {
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 50%;
  flex-shrink: 0;
}
.terrain-details {
  border-top: 1px solid var(--color-border);
  margin-top: 1rem;
  padding-top: 0.75rem;
}
.terrain-details summary {
  cursor: pointer;
  font-weight: 600;
  padding: 0.4rem 0;
}
.terrain-details summary:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}
.region-list {
  padding-inline-start: 1.25rem;
  font-size: 0.875rem;
}
.region-list li {
  margin-bottom: 0.4rem;
}
.cell-controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr));
  gap: 0.75rem;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 950px) {
  .studio-layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .terrain-controls {
    border-left: 0;
    border-top: 1px solid var(--color-border);
  }
}
</style>

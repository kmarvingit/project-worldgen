export function generateHeightMap(
  width: number,
  height: number,
  seed: number,
  gridSize: number = 4,
): number[][] {
  if (!Number.isInteger(gridSize) || gridSize <= 0) {
    throw new Error('Grid size must be a positive integer')
  }

  // Calculate noise grid dimensions
  const noiseWidth = Math.ceil((width - 1) / gridSize) + 1
  const noiseHeight = Math.ceil((height - 1) / gridSize) + 1

  const random = createRandomGenerator(seed)

  const noiseGrid = generateNoiseGrid(noiseWidth, noiseHeight, random)

  const heightMap: number[][] = []

  for (let y = 0; y < height; y++) {
    const row: number[] = []

    for (let x = 0; x < width; x++) {
      // Convert coordinates
      // calculates how much intervals fit into the current coordinate
      const gridX = x / gridSize
      const gridY = y / gridSize

      // Determine surrounding support point indices
      const x0 = Math.floor(gridX)
      const y0 = Math.floor(gridY)

      // Ensure indices are within bounds
      // because otherwise we would get an index out of bounds error when accessing the last element noise grid
      const x1 = Math.min(x0 + 1, noiseWidth - 1)
      const y1 = Math.min(y0 + 1, noiseHeight - 1)

      // Retrieve height values
      const a = noiseGrid[y0]![x0]!
      const b = noiseGrid[y0]![x1]!
      const c = noiseGrid[y1]![x0]!
      const d = noiseGrid[y1]![x1]!

      // Calculate relative position
      // shows how much of the distance between the support points has been covered
      const tx = gridX - x0
      const ty = gridY - y0

      // Calculate interpolated height
      const heightValue = bilinearInterpolation(a, b, c, d, tx, ty)

      row.push(heightValue)
    }

    heightMap.push(row)
  }

  return heightMap
}

//generate a grid of random noise values between 0 and 1
function generateNoiseGrid(width: number, height: number, random: () => number): number[][] {
  const noiseGrid: number[][] = []

  for (let y = 0; y < height; y++) {
    const row: number[] = []

    for (let x = 0; x < width; x++) {
      row.push(random())
    }

    noiseGrid.push(row)
  }

  return noiseGrid
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function bilinearInterpolation(
  a: number,
  b: number,
  c: number,
  d: number,
  tx: number,
  ty: number,
): number {
  const top = lerp(a, b, tx)

  const bottom = lerp(c, d, tx)
  return lerp(top, bottom, ty)
}

function createRandomGenerator(seed: number): () => number {
  let state = seed >>> 0

  const a = 1664525
  const c = 1013904223
  const m = 2 ** 32

  return () => {
    state = (a * state + c) % m

    return state / m
  }
}

export function generateRecursiveHeightMap(
  size: number,
  seed: number,
  roughness: number = 0.3,
): number[][] {
  // Ensure that the size is 2^n + 1
  if (size < 2 || !Number.isInteger(Math.log2(size - 1))) {
    throw new Error('Size must be 2^n + 1')
  }

  if (!Number.isFinite(roughness) || roughness < 0 || roughness > 1) {
    throw new Error('Roughness must be between 0 and 1')
  }

  const random = createRandomGenerator(seed)

  const heightMap: number[][] = Array.from({ length: size }, () =>
    new Array<number>(size).fill(NaN),
  )

  const last = size - 1

  // Initialize the four corner points
  heightMap[0]![0] = random()
  heightMap[0]![last] = random()
  heightMap[last]![0] = random()
  heightMap[last]![last] = random()

  subdivide(heightMap, 0, 0, last, last, roughness, random)

  return heightMap
}

function subdivide(
  heightMap: number[][],
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  roughness: number,
  random: () => number,
): void {
  // Base case
  if (x1 - x0 <= 1 && y1 - y0 <= 1) {
    return
  }

  const midX = (x0 + x1) / 2
  const midY = (y0 + y1) / 2

  // Retrieve the four corner values
  const a = heightMap[y0]![x0]!
  const b = heightMap[y0]![x1]!
  const c = heightMap[y1]![x0]!
  const d = heightMap[y1]![x1]!

  // Interpolate edge midpoints
  const top = lerp(a, b, 0.5)
  const bottom = lerp(c, d, 0.5)
  const left = lerp(a, c, 0.5)
  const right = lerp(b, d, 0.5)

  // Interpolate center point
  const center = bilinearInterpolation(a, b, c, d, 0.5, 0.5)

  // Store new height values with random displacement
  setHeight(heightMap, midX, y0, top, roughness, random)
  setHeight(heightMap, midX, y1, bottom, roughness, random)
  setHeight(heightMap, x0, midY, left, roughness, random)
  setHeight(heightMap, x1, midY, right, roughness, random)
  setHeight(heightMap, midX, midY, center, roughness, random)

  // Reduce displacement for smaller subdivisions
  const nextRoughness = roughness / 2

  // Recursively subdivide all four quadrants
  subdivide(heightMap, x0, y0, midX, midY, nextRoughness, random)

  subdivide(heightMap, midX, y0, x1, midY, nextRoughness, random)

  subdivide(heightMap, x0, midY, midX, y1, nextRoughness, random)

  subdivide(heightMap, midX, midY, x1, y1, nextRoughness, random)
}

function setHeight(
  heightMap: number[][],
  x: number,
  y: number,
  value: number,
  roughness: number,
  random: () => number,
): void {
  // Do not overwrite an existing height value
  if (!Number.isNaN(heightMap[y]![x]!)) {
    return
  }

  const displacement = (random() * 2 - 1) * roughness

  // Keep the resulting height between 0 and 1
  heightMap[y]![x] = Math.max(0, Math.min(1, value + displacement))
}

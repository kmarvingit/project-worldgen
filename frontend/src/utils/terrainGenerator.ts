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

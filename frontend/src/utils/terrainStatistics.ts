export const terrainLegend = [
  { name: 'Deep water', color: '#23536c' },
  { name: 'Water', color: '#397f9c' },
  { name: 'Sand', color: '#c5b681' },
  { name: 'Grassland', color: '#699b59' },
  { name: 'Forest', color: '#3e754b' },
  { name: 'Mountains', color: '#89958e' },
  { name: 'Snow', color: '#e7eee8' },
] as const

export type TerrainType = (typeof terrainLegend)[number]['name']

export function getTerrainType(height: number, waterLevel: number): TerrainType {
  if (height < waterLevel * 0.7) return 'Deep water'
  if (height < waterLevel) return 'Water'
  if (height < waterLevel + 0.05) return 'Sand'
  if (height < 0.6) return 'Grassland'
  if (height < 0.75) return 'Forest'
  if (height < 0.86) return 'Mountains'
  return 'Snow'
}

export function getTerrainColor(height: number, waterLevel: number): string {
  const type = getTerrainType(height, waterLevel)
  return terrainLegend.find((item) => item.name === type)!.color
}

export function getCellHeight(map: number[][], x: number, y: number): number {
  return (map[y]![x]! + map[y]![x + 1]! + map[y + 1]![x]! + map[y + 1]![x + 1]!) / 4
}

export function formatElevation(height: number): string {
  return `${(height * 100).toFixed(1)}%`
}

// Relative terrain units, with the current water level as zero.
export function formatRelativeElevation(height: number, waterLevel: number): string {
  const rounded = Number(((height - waterLevel) * 100).toFixed(1))
  return `${rounded > 0 ? '+' : ''}${rounded.toFixed(1)}`
}

export function calculateTerrainStatistics(map: number[][], waterLevel: number) {
  const heights = map.flat()
  const minElevation = Math.min(...heights)
  const maxElevation = Math.max(...heights)
  const avgElevation = heights.reduce((sum, height) => sum + height, 0) / heights.length

  const width = map[0]!.length - 1
  const height = map.length - 1
  const cellCount = width * height
  const counts = terrainLegend.map((item) => ({ ...item, count: 0 }))
  const regions = [
    'Northwest',
    'North',
    'Northeast',
    'West',
    'Center',
    'East',
    'Southwest',
    'South',
    'Southeast',
  ].map((name) => ({ name, count: 0, sum: 0, water: 0, mountains: 0 }))

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const elevation = getCellHeight(map, x, y)
      const type = getTerrainType(elevation, waterLevel)
      counts.find((item) => item.name === type)!.count++
      const region = regions[Math.floor((y * 3) / height) * 3 + Math.floor((x * 3) / width)]!
      region.count++
      region.sum += elevation
      if (type === 'Deep water' || type === 'Water') region.water++
      if (type === 'Mountains' || type === 'Snow') region.mountains++
    }
  }

  const distribution = counts.map((item) => ({
    ...item,
    percentage: (item.count / cellCount) * 100,
  }))
  const waterCoverage = distribution
    .filter((item) => item.name === 'Water' || item.name === 'Deep water')
    .reduce((sum, item) => sum + item.percentage, 0)

  return {
    minElevation,
    avgElevation,
    maxElevation,
    distribution,
    waterCoverage,
    cellCount,
    regions: regions
      .filter((region) => region.count > 0)
      .map((region) => ({
        name: region.name,
        avgElevation: region.sum / region.count,
        waterCoverage: (region.water / region.count) * 100,
        mountainCoverage: (region.mountains / region.count) * 100,
      })),
  }
}

import type { Product } from '@/types/product'

export const products: Product[] = [
  {
    id: 'worldgen-studio',
    name: 'WorldGen Studio',
    description: 'Procedural world generation software for game developers.',
    edition: 'Standard Edition',
    priceInCents: 4990,
    features: [
      'Value Noise Generation',
      'Recursive Midpoint Displacement',
      'Deterministic Seed-based Generation',
      'Advanced Terrain Customization',
      '2D and Isometric Visualization',
    ],
    version: '1.0.0',
  },
]

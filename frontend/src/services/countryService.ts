import type { Country } from '@/types/country'

const API_URL = 'https://countriesnow.space/api/v0.1/countries/iso'

export async function fetchCountries(): Promise<Country[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Could not load countries')
  }

  const result = await response.json()

  if (result.error || !Array.isArray(result.data)) {
    throw new Error('Invalid country data')
  }

  const countries: Country[] = result.data

  return countries.sort((a, b) => a.name.localeCompare(b.name))
}

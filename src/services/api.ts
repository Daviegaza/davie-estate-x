import type { Property, Agent, Review, SearchFilters } from '@/types'
import propertiesData from '@/data/properties.json'
import agentsData from '@/data/agents.json'
import reviewsData from '@/data/reviews.json'

const properties: Property[] = propertiesData as Property[]
const agents: Agent[] = agentsData as Agent[]
const reviews: Review[] = reviewsData as Review[]

function delay(ms = 300): Promise<void> {
  return new Promise((r) => setTimeout(r, ms + Math.random() * 400))
}

export async function getProperties(): Promise<Property[]> {
  await delay()
  return [...properties]
}

export async function getPropertyById(id: string): Promise<Property | null> {
  await delay(200)
  return properties.find((p) => p.id === id) || null
}

export async function getFeaturedProperties(): Promise<Property[]> {
  await delay()
  return properties.filter((p) => p.tags.includes('featured'))
}

export async function getTrendingProperties(): Promise<Property[]> {
  await delay()
  return [...properties].sort((a, b) => b.views - a.views).slice(0, 8)
}

export async function getRecommendedProperties(
  excludeId?: string
): Promise<Property[]> {
  await delay()
  return [...properties]
    .filter((p) => p.id !== excludeId)
    .sort(() => Math.random() - 0.5)
    .slice(0, 6)
}

export async function getSimilarProperties(
  propertyId: string
): Promise<Property[]> {
  await delay()
  const prop = properties.find((p) => p.id === propertyId)
  if (!prop) return []
  return properties
    .filter((p) => p.id !== propertyId && p.type === prop.type)
    .slice(0, 4)
}

export async function searchProperties(
  filters: SearchFilters
): Promise<Property[]> {
  await delay(500)
  let results = [...properties]

  if (filters.query) {
    const q = filters.query.toLowerCase()
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    )
  }

  if (filters.type.length > 0) {
    results = results.filter((p) => filters.type.includes(p.type))
  }

  if (filters.minPrice > 0) {
    results = results.filter((p) => p.price >= filters.minPrice)
  }

  if (filters.maxPrice < 20000000) {
    results = results.filter((p) => p.price <= filters.maxPrice)
  }

  if (filters.bedrooms !== null) {
    results = results.filter((p) => p.bedrooms >= filters.bedrooms!)
  }

  if (filters.bathrooms !== null) {
    results = results.filter((p) => p.bathrooms >= filters.bathrooms!)
  }

  if (filters.amenities.length > 0) {
    results = results.filter((p) =>
      filters.amenities.every((a) => p.amenities.includes(a))
    )
  }

  switch (filters.sort) {
    case 'price-asc':
      results.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      results.sort((a, b) => b.price - a.price)
      break
    case 'newest':
      results.sort(
        (a, b) =>
          new Date(b.dateListed).getTime() - new Date(a.dateListed).getTime()
      )
      break
    case 'popularity':
      results.sort((a, b) => b.views - a.views)
      break
  }

  return results
}

export async function getLocationSuggestions(
  query: string
): Promise<string[]> {
  await delay(150)
  if (!query || query.length < 2) return []
  const q = query.toLowerCase()
  const locations = [
    ...new Set(properties.map((p) => p.location)),
  ].filter((l) => l.toLowerCase().includes(q))
  return locations.slice(0, 5)
}

export async function getAgentById(id: string): Promise<Agent | null> {
  await delay(200)
  return agents.find((a) => a.id === id) || null
}

export async function getReviewsForProperty(
  propertyId: string
): Promise<Review[]> {
  await delay(250)
  return reviews.filter((r) => r.propertyId === propertyId)
}

export async function getPropertiesByIds(ids: string[]): Promise<Property[]> {
  await delay()
  return ids
    .map((id) => properties.find((p) => p.id === id))
    .filter(Boolean) as Property[]
}

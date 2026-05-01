import { useState, useEffect, useCallback } from 'react'
import type { Property, SearchFilters } from '@/types'
import { searchProperties, getFeaturedProperties, getTrendingProperties } from '@/services/api'

export function useSearch(filters: SearchFilters) {
  const [results, setResults] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const search = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const data = await searchProperties(filters)
      setResults(data)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [filters.query, filters.type.join(','), filters.minPrice, filters.maxPrice, filters.bedrooms, filters.bathrooms, filters.amenities.join(','), filters.sort])

  useEffect(() => {
    search()
  }, [search])

  return { results, loading, error, refetch: search }
}

export function useFeatured() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getFeaturedProperties().then((data) => {
      setProperties(data)
      setLoading(false)
    })
  }, [])

  return { properties, loading }
}

export function useTrending() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getTrendingProperties().then((data) => {
      setProperties(data)
      setLoading(false)
    })
  }, [])

  return { properties, loading }
}

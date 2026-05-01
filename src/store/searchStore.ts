import { create } from 'zustand'
import type { SearchFilters } from '@/types'

interface SearchState {
  query: string
  filters: SearchFilters
  isSearching: boolean
  results: string[]
  suggestions: string[]
  setQuery: (query: string) => void
  setFilters: (filters: Partial<SearchFilters>) => void
  resetFilters: () => void
  setIsSearching: (v: boolean) => void
  setResults: (ids: string[]) => void
  setSuggestions: (s: string[]) => void
}

const defaultFilters: SearchFilters = {
  query: '',
  type: [],
  minPrice: 0,
  maxPrice: 20000000,
  bedrooms: null,
  bathrooms: null,
  amenities: [],
  sort: 'popularity',
}

export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  filters: { ...defaultFilters },
  isSearching: false,
  results: [],
  suggestions: [],
  setQuery: (query) => set((s) => ({ query, filters: { ...s.filters, query } })),
  setFilters: (partial) =>
    set((s) => ({ filters: { ...s.filters, ...partial } })),
  resetFilters: () => set({ filters: { ...defaultFilters }, query: '' }),
  setIsSearching: (isSearching) => set({ isSearching }),
  setResults: (results) => set({ results }),
  setSuggestions: (suggestions) => set({ suggestions }),
}))

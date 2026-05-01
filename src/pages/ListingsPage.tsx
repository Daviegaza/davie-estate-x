import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Grid3X3, List, Map, SlidersHorizontal, LayoutGrid } from 'lucide-react'
import { SearchBar } from '@/components/search/SearchBar'
import { FilterSidebar } from '@/components/search/FilterSidebar'
import { FilterContent } from '@/components/search/FilterContent'
import { PropertyCard } from '@/components/property/PropertyCard'
import { MapView } from '@/components/map/MapView'
import { PropertyCardSkeleton } from '@/components/common/SkeletonLoader'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { useSearchStore, useUIStore } from '@/store'
import { useSearch } from '@/hooks/useProperties'

export function ListingsPage() {
  const [searchParams] = useSearchParams()
  const { filters, setQuery } = useSearchStore()
  const { viewMode, setViewMode, toggleFilter } = useUIStore()
  const { results, loading, error } = useSearch(filters)
  const currency = useUIStore((s) => s.currency)

  useEffect(() => {
    const q = searchParams.get('q')
    const sort = searchParams.get('sort')
    if (q) setQuery(q)
    if (sort) useSearchStore.getState().setFilters({ sort: sort as typeof filters.sort })
  }, [searchParams, setQuery])

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-6">
          <SearchBar variant="inline" />
        </div>

        <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleFilter}
              className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {results.length} properties found
            </span>
          </div>

          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
            {[
              { mode: 'grid' as const, icon: Grid3X3 },
              { mode: 'list' as const, icon: List },
              { mode: 'map' as const, icon: Map },
            ].map(({ mode, icon: Icon }) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === mode
                    ? 'bg-white dark:bg-gray-700 text-amber-500 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-6 mt-6">
          <div className="hidden lg:block w-64 shrink-0">
            <FilterContent variant="inline" />
          </div>

          <div className="flex-1 min-w-0">
            {error ? (
              <ErrorState />
            ) : loading ? (
              <div className={viewMode === 'map' ? 'hidden' : 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <PropertyCardSkeleton key={i} />
                ))}
              </div>
            ) : results.length === 0 ? (
              <EmptyState />
            ) : viewMode === 'map' ? (
              <MapView properties={results} currency={currency} />
            ) : (
              <motion.div
                key={viewMode}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={
                  viewMode === 'list'
                    ? 'space-y-4'
                    : 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                }
              >
                {results.map((p, i) => (
                  <PropertyCard key={p.id} property={p} index={i} />
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

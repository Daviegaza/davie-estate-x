import { X, Check } from 'lucide-react'
import { useSearchStore, useUIStore } from '@/store'

const AMENITIES = [
  'pool', 'gym', 'parking', 'garden', 'smart-home',
  'wine-cellar', 'spa', 'sauna', 'roof-deck', 'beach-access',
  'fireplace', 'concierge', 'guest-house', 'tennis-court', 'home-theater',
]

const AMENITY_LABELS: Record<string, string> = {
  pool: 'Pool', gym: 'Gym', parking: 'Parking', garden: 'Garden',
  'smart-home': 'Smart Home', 'wine-cellar': 'Wine Cellar', spa: 'Spa',
  sauna: 'Sauna', 'roof-deck': 'Roof Deck', 'beach-access': 'Beach Access',
  fireplace: 'Fireplace', concierge: 'Concierge', 'guest-house': 'Guest House',
  'tennis-court': 'Tennis Court', 'home-theater': 'Home Theater',
}

interface Props {
  variant?: 'inline' | 'overlay'
}

export function FilterContent({ variant = 'inline' }: Props) {
  const { toggleFilter } = useUIStore()
  const { filters, setFilters, resetFilters } = useSearchStore()

  const toggleAmenity = (a: string) => {
    const next = filters.amenities.includes(a)
      ? filters.amenities.filter((x) => x !== a)
      : [...filters.amenities, a]
    setFilters({ amenities: next })
  }

  return (
    <div className={variant === 'overlay' ? 'p-4 space-y-6' : 'space-y-6'}>
      {variant === 'overlay' && (
        <div className="sticky top-0 bg-white dark:bg-gray-900 z-10 flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Filters</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={resetFilters}
              className="text-xs text-amber-600 dark:text-amber-400 font-medium hover:underline"
            >
              Reset
            </button>
            <button
              onClick={toggleFilter}
              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>
      )}

      <div>
        <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Property Type
        </label>
        <div className="mt-2 space-y-1">
          {['house', 'apartment', 'villa'].map((t) => (
            <button
              key={t}
              onClick={() => {
                const next = filters.type.includes(t)
                  ? filters.type.filter((x) => x !== t)
                  : [...filters.type, t]
                setFilters({ type: next })
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                filters.type.includes(t)
                  ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 font-medium'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Price Range
        </label>
        <div className="mt-2 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 w-8">Min</span>
            <input
              type="range"
              min={0}
              max={20000000}
              step={100000}
              value={filters.minPrice}
              onChange={(e) => setFilters({ minPrice: Number(e.target.value) })}
              className="flex-1 accent-amber-500"
            />
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300 w-16 text-right">
              ${(filters.minPrice / 1000000).toFixed(1)}M
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 w-8">Max</span>
            <input
              type="range"
              min={0}
              max={20000000}
              step={100000}
              value={filters.maxPrice}
              onChange={(e) => setFilters({ maxPrice: Number(e.target.value) })}
              className="flex-1 accent-amber-500"
            />
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300 w-16 text-right">
              ${(filters.maxPrice / 1000000).toFixed(1)}M
            </span>
          </div>
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Bedrooms
        </label>
        <div className="mt-2 flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setFilters({ bedrooms: filters.bedrooms === n ? null : n })}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                filters.bedrooms === n
                  ? 'bg-amber-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {n}+
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Bathrooms
        </label>
        <div className="mt-2 flex gap-2">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => setFilters({ bathrooms: filters.bathrooms === n ? null : n })}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                filters.bathrooms === n
                  ? 'bg-amber-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {n}+
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Sort By
        </label>
        <select
          value={filters.sort}
          onChange={(e) => setFilters({ sort: e.target.value as typeof filters.sort })}
          className="mt-2 w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 outline-none focus:ring-2 focus:ring-amber-400"
        >
          <option value="popularity">Popularity</option>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Amenities
        </label>
        <div className="mt-2 flex flex-wrap gap-2">
          {AMENITIES.map((a) => {
            const active = filters.amenities.includes(a)
            return (
              <button
                key={a}
                onClick={() => toggleAmenity(a)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {active && <Check className="w-3 h-3" />}
                {AMENITY_LABELS[a]}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

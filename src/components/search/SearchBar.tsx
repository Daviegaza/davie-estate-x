import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MapPin, DollarSign, Home, SlidersHorizontal } from 'lucide-react'
import { useSearchStore, useUIStore } from '@/store'
import { getLocationSuggestions } from '@/services/api'

interface Props {
  variant?: 'hero' | 'inline'
}

export function SearchBar({ variant = 'inline' }: Props) {
  const navigate = useNavigate()
  const { query, setQuery, filters, setFilters } = useSearchStore()
  const { toggleFilter } = useUIStore()
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length >= 2) {
        const s = await getLocationSuggestions(query)
        setSuggestions(s)
        setShowSuggestions(s.length > 0)
      } else {
        setSuggestions([])
        setShowSuggestions(false)
      }
    }, 200)
    return () => clearTimeout(timer)
  }, [query])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleSearch = () => {
    setShowSuggestions(false)
    navigate('/listings')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch()
  }

  const hero = variant === 'hero'

  return (
    <div ref={containerRef} className="relative w-full max-w-4xl mx-auto">
      <motion.div
        initial={hero ? { opacity: 0, y: 20 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className={`flex items-center gap-2 p-2 rounded-2xl transition-all duration-300 ${
          focused
            ? 'ring-2 ring-amber-400 shadow-lg'
            : 'shadow-md'
        } ${
          hero
            ? 'bg-white/10 backdrop-blur-xl border border-white/20'
            : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
        }`}
      >
        <div className="flex-1 flex items-center gap-2 px-3">
          <MapPin className={`w-5 h-5 ${hero ? 'text-white/70' : 'text-gray-400'}`} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder="Search by location, city, or keyword..."
            className={`flex-1 bg-transparent border-none outline-none text-sm py-2.5 ${
              hero
                ? 'text-white placeholder:text-white/50'
                : 'text-gray-900 dark:text-white placeholder:text-gray-400'
            }`}
          />
        </div>

        <div className="hidden sm:flex items-center gap-2 border-l border-gray-200 dark:border-gray-700 pl-3">
          <select
            value={filters.type[0] || ''}
            onChange={(e) =>
              setFilters({ type: e.target.value ? [e.target.value] : [] })
            }
            className={`bg-transparent border-none outline-none text-sm py-2.5 cursor-pointer ${
              hero ? 'text-white/80' : 'text-gray-700 dark:text-gray-300'
            }`}
          >
            <option value="" className="text-gray-900">All Types</option>
            <option value="house" className="text-gray-900">House</option>
            <option value="apartment" className="text-gray-900">Apartment</option>
            <option value="villa" className="text-gray-900">Villa</option>
          </select>
        </div>

        <button
          onClick={handleSearch}
          className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-medium text-sm transition-all active:scale-95"
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </motion.div>

      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className={`absolute left-0 right-0 mt-2 rounded-xl overflow-hidden shadow-xl border z-30 ${
              hero
                ? 'bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border-white/20'
                : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
            }`}
          >
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setQuery(s)
                  setShowSuggestions(false)
                  navigate('/listings')
                }}
                className="w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                {s}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

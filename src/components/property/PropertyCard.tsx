import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Bed, Bath, Maximize, Star, Plus, ArrowRight } from 'lucide-react'
import type { Property } from '@/types'
import { useFavoritesStore, useUIStore, useRecentStore } from '@/store'
import { formatCurrency } from '@/utils/currency'

interface Props {
  property: Property
  index?: number
}

export function PropertyCard({ property, index = 0 }: Props) {
  const { toggleFavorite, isFavorite } = useFavoritesStore()
  const { currency } = useUIStore()
  const { addRecent } = useRecentStore()
  const { addCompare } = useUIStore()
  const fav = isFavorite(property.id)
  const [imgLoaded, setImgLoaded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative rounded-2xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm hover:shadow-xl transition-shadow duration-300"
    >
      <Link to={`/property/${property.id}`} onClick={() => addRecent(property.id)}>
        <div className="aspect-[4/3] overflow-hidden relative">
          <img
            src={property.images[0]}
            alt={property.title}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {!imgLoaded && (
            <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse" />
          )}
          <div className="absolute top-3 left-3 flex gap-2">
            {property.tags.includes('featured') && (
              <span className="px-2.5 py-1 bg-amber-500 text-white text-xs font-semibold rounded-lg">
                Featured
              </span>
            )}
            {property.tags.includes('trending') && (
              <span className="px-2.5 py-1 bg-emerald-500 text-white text-xs font-semibold rounded-lg">
                Trending
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggleFavorite(property.id)
            }}
            className={`absolute top-3 right-3 p-2 rounded-xl transition-all ${
              fav
                ? 'bg-rose-500 text-white'
                : 'bg-white/80 dark:bg-gray-900/80 text-gray-600 dark:text-gray-300 hover:bg-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${fav ? 'fill-white' : ''}`} />
          </button>
          <div className="absolute bottom-3 left-3 flex gap-1">
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                addCompare(property.id)
              }}
              className="p-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-white transition-colors flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              Compare
            </button>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate text-sm md:text-base">
              {property.title}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
              {property.location}
            </p>
          </div>
          <div className="flex items-center gap-1 ml-2 shrink-0">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              {property.rating}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <Bed className="w-3.5 h-3.5" /> {property.bedrooms}
          </span>
          <span className="flex items-center gap-1">
            <Bath className="w-3.5 h-3.5" /> {property.bathrooms}
          </span>
          <span className="flex items-center gap-1">
            <Maximize className="w-3.5 h-3.5" /> {property.area.toLocaleString()} sqft
          </span>
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            {formatCurrency(property.price, currency)}
          </span>
          <Link
            to={`/property/${property.id}`}
            onClick={() => addRecent(property.id)}
            className="flex items-center gap-1 text-xs font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 transition-colors"
          >
            View <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

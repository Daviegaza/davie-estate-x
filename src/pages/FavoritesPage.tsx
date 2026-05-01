import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PropertyCard } from '@/components/property/PropertyCard'
import { PropertyCardSkeleton } from '@/components/common/SkeletonLoader'
import { FavoritesEmptyState } from '@/components/common/EmptyState'
import { useFavoritesStore } from '@/store'
import { getPropertiesByIds } from '@/services/api'
import type { Property } from '@/types'

export function FavoritesPage() {
  const { favorites } = useFavoritesStore()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (favorites.length === 0) {
      setProperties([])
      setLoading(false)
      return
    }
    setLoading(true)
    getPropertiesByIds(favorites).then((data) => {
      setProperties(data)
      setLoading(false)
    })
  }, [favorites])

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-amber-600 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
              <Heart className="w-5 h-5 text-rose-500" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Your Favorites
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {favorites.length} {favorites.length === 1 ? 'property' : 'properties'} saved
              </p>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <PropertyCardSkeleton key={i} />
              ))}
            </div>
          ) : properties.length === 0 ? (
            <FavoritesEmptyState />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {properties.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

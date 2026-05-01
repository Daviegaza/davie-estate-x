import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star, TrendingUp, Sparkles, MapPin, ChevronRight } from 'lucide-react'
import { SearchBar } from '@/components/search/SearchBar'
import { PropertyCard } from '@/components/property/PropertyCard'
import { PropertyCardSkeleton } from '@/components/common/SkeletonLoader'
import { useRecentStore } from '@/store'
import { getFeaturedProperties, getTrendingProperties, getRecommendedProperties, getPropertiesByIds } from '@/services/api'
import type { Property } from '@/types'

const heroImages = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600',
]

const trendingCities = [
  { name: 'New York', count: 245, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600' },
  { name: 'London', count: 189, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600' },
  { name: 'Dubai', count: 312, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600' },
  { name: 'Nairobi', count: 98, image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600' },
  { name: 'Paris', count: 167, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600' },
  { name: 'Tokyo', count: 203, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600' },
]

export function HomePage() {
  const [featured, setFeatured] = useState<Property[]>([])
  const [trending, setTrending] = useState<Property[]>([])
  const [recommended, setRecommended] = useState<Property[]>([])
  const [recent, setRecent] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [heroImg, setHeroImg] = useState(0)
  const recentIds = useRecentStore((s) => s.recentIds)

  useEffect(() => {
    const timer = setInterval(() => setHeroImg((i) => (i + 1) % heroImages.length), 6000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    Promise.all([
      getFeaturedProperties(),
      getTrendingProperties(),
      getRecommendedProperties(),
    ]).then(([f, t, r]) => {
      setFeatured(f)
      setTrending(t)
      setRecommended(r)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    if (recentIds.length > 0) {
      getPropertiesByIds(recentIds.slice(0, 4)).then(setRecent)
    }
  }, [recentIds])

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center">
        {heroImages.map((img, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-[2000ms]"
            style={{ opacity: i === heroImg ? 1 : 0 }}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mb-10"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
              Find Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
                Extraordinary
              </span>
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/70 font-light leading-relaxed max-w-xl">
              The world's most exceptional properties, curated for those who settle for nothing less than remarkable.
            </p>
          </motion.div>

          <SearchBar variant="hero" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {['New York', 'Malibu', 'London', 'Dubai', 'Nairobi'].map((loc) => (
              <Link
                key={loc}
                to={`/listings?q=${encodeURIComponent(loc)}`}
                className="px-4 py-2 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white/80 text-sm hover:bg-white/20 hover:text-white transition-all"
              >
                {loc}
              </Link>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroImg(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === heroImg ? 'bg-white w-8' : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                Featured
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Exceptional Properties
            </h2>
          </div>
          <Link
            to="/listings"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 transition-colors"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <PropertyCardSkeleton key={i} />)
            : featured.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
        </div>
      </section>

      {/* Trending Cities */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            <span className="text-sm font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
              Trending
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Popular Destinations
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {trendingCities.map((city, i) => (
              <Link
                key={city.name}
                to={`/listings?q=${encodeURIComponent(city.name)}`}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative rounded-2xl overflow-hidden aspect-[3/4]"
                >
                  <img
                    src={city.image}
                    alt={city.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-semibold">{city.name}</h3>
                    <p className="text-white/60 text-xs">{city.count} properties</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Star className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                Most Viewed
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Trending Now
            </h2>
          </div>
          <Link
            to="/listings?sort=popularity"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 transition-colors"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <PropertyCardSkeleton key={i} />)
            : trending.slice(0, 4).map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
        </div>
      </section>

      {/* Recommended */}
      {recommended.length > 0 && (
        <section className="bg-gray-50 dark:bg-gray-900/50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <span className="text-sm font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                    For You
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  Recommended For You
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommended.slice(0, 6).map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recent.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Recently Viewed
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recent.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-amber-900 p-10 md:p-16 text-center"
        >
          <div className="absolute inset-0 opacity-10">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-white/60 mb-8">
              Join thousands of discerning buyers who have found their perfect property through Davie Estate X.
            </p>
            <Link
              to="/listings"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-medium transition-all"
            >
              Explore Properties <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

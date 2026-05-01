import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Bed,
  Bath,
  Maximize,
  Star,
  MapPin,
  Calendar,
  Heart,
  Share2,
  ChevronLeft,
  Check,
  Building2,
  ArrowRight,
} from 'lucide-react'
import { ImageCarousel } from '@/components/property/ImageCarousel'
import { AgentCard } from '@/components/user/AgentCard'
import { ReviewCard } from '@/components/user/ReviewCard'
import { MortgageCalculator } from '@/components/common/MortgageCalculator'
import { PropertyCard } from '@/components/property/PropertyCard'
import { DetailSkeleton } from '@/components/common/SkeletonLoader'
import { ErrorState } from '@/components/common/ErrorState'
import { BookingModal } from '@/components/booking/BookingModal'
import { useFavoritesStore, useBookingStore, useUIStore, useRecentStore } from '@/store'
import { formatCurrency } from '@/utils/currency'
import {
  getPropertyById,
  getAgentById,
  getReviewsForProperty,
  getSimilarProperties,
} from '@/services/api'
import type { Property, Agent, Review } from '@/types'

export function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [property, setProperty] = useState<Property | null>(null)
  const [agent, setAgent] = useState<Agent | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [similar, setSimilar] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const { toggleFavorite, isFavorite } = useFavoritesStore()
  const { openBooking } = useBookingStore()
  const { currency } = useUIStore()
  const { addRecent } = useRecentStore()

  useEffect(() => {
    if (!id) return
    setLoading(true)
    Promise.all([
      getPropertyById(id),
      getSimilarProperties(id),
    ])
      .then(async ([prop, sim]) => {
        if (!prop) {
          setError(true)
          return
        }
        setProperty(prop)
        setSimilar(sim)
        addRecent(prop.id)
        const [ag, revs] = await Promise.all([
          getAgentById(prop.agentId),
          getReviewsForProperty(prop.id),
        ])
        setAgent(ag)
        setReviews(revs)
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [id, addRecent])

  if (loading) return <div className="pt-20"><DetailSkeleton /></div>
  if (error || !property) return <div className="pt-20"><ErrorState /></div>

  const fav = isFavorite(property.id)

  return (
    <div className="min-h-screen pt-20 pb-16">
      <BookingModal />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 py-4">
          <Link to="/" className="hover:text-amber-600 transition-colors">Home</Link>
          <ChevronLeft className="w-3 h-3" />
          <Link to="/listings" className="hover:text-amber-600 transition-colors">Listings</Link>
          <ChevronLeft className="w-3 h-3" />
          <span className="text-gray-900 dark:text-white truncate">{property.title}</span>
        </nav>

        {/* Image Gallery */}
        <ImageCarousel images={property.images} />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {property.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-medium rounded-md capitalize"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {property.title}
                  </h1>
                  <div className="flex items-center gap-1.5 mt-2 text-gray-500 dark:text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{property.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleFavorite(property.id)}
                    className={`p-2.5 rounded-xl transition-all ${
                      fav
                        ? 'bg-rose-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${fav ? 'fill-white' : ''}`} />
                  </button>
                  <button className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-6 mt-4">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(property.price, currency)}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {property.rating}
                  </span>
                  <span className="text-gray-500 text-sm">
                    ({property.reviewCount} reviews)
                  </span>
                </div>
              </div>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Bed, label: 'Bedrooms', value: property.bedrooms },
                { icon: Bath, label: 'Bathrooms', value: property.bathrooms },
                { icon: Maximize, label: 'Area', value: `${property.area.toLocaleString()} sqft` },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-center"
                >
                  <Icon className="w-5 h-5 text-amber-500 mx-auto mb-1" />
                  <p className="text-lg font-bold text-gray-900 dark:text-white">{value}</p>
                  <p className="text-xs text-gray-500">{label}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                About This Property
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {property.description}
              </p>
              <div className="mt-3 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span>Year Built: <strong className="text-gray-700 dark:text-gray-300">{property.yearBuilt}</strong></span>
                <span>Status: <strong className="text-emerald-600 dark:text-emerald-400 capitalize">{property.status.replace('-', ' ')}</strong></span>
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Amenities
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {property.amenities.map((a) => (
                  <div
                    key={a}
                    className="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300"
                  >
                    <Check className="w-4 h-4 text-emerald-500" />
                    {a.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </div>
                ))}
              </div>
            </div>

            {/* Floor Plan */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Floor Plan
              </h2>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden">
                <img
                  src={property.floorPlan}
                  alt="Floor Plan"
                  className="w-full object-contain max-h-96"
                />
              </div>
            </div>

            {/* Reviews */}
            {reviews.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Reviews ({reviews.length})
                </h2>
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                  {reviews.map((r) => (
                    <ReviewCard key={r.id} review={r} />
                  ))}
                </div>
              </div>
            )}

            {/* Similar Properties */}
            {similar.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Similar Properties
                  </h2>
                  <Link
                    to="/listings"
                    className="text-sm font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 flex items-center gap-1"
                  >
                    View All <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {similar.map((p, i) => (
                    <PropertyCard key={p.id} property={p} index={i} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <button
              onClick={() => openBooking(property.id)}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-amber-500/25 active:scale-[0.98]"
            >
              <Calendar className="w-5 h-5" />
              Schedule Viewing
            </button>

            <MortgageCalculator price={property.price} currency={currency} />

            {agent && <AgentCard agent={agent} />}

            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-5">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                Property Highlights
              </h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-amber-500" />
                  Built in {property.yearBuilt}
                </li>
                <li className="flex items-center gap-2">
                  <Maximize className="w-4 h-4 text-amber-500" />
                  {property.area.toLocaleString()} sqft
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500" />
                  {property.rating} rating from {property.reviewCount} reviews
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  {property.location}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

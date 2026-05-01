import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowLeftRight, Trash2 } from 'lucide-react'
import { useUIStore } from '@/store'
import { getPropertiesByIds } from '@/services/api'
import { formatCurrency } from '@/utils/currency'
import type { Property } from '@/types'

export function ComparisonTable() {
  const { compareIds, isCompareOpen, toggleCompare, removeCompare, clearCompare, currency } =
    useUIStore()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isCompareOpen && compareIds.length > 0) {
      setLoading(true)
      getPropertiesByIds(compareIds).then((data) => {
        setProperties(data)
        setLoading(false)
      })
    }
  }, [isCompareOpen, compareIds])

  if (!isCompareOpen || compareIds.length === 0) return null

  const rows: { label: string; render: (p: Property) => string }[] = [
    { label: 'Price', render: (p) => formatCurrency(p.price, currency) },
    { label: 'Type', render: (p) => p.type.charAt(0).toUpperCase() + p.type.slice(1) },
    { label: 'Location', render: (p) => p.location },
    { label: 'Bedrooms', render: (p) => String(p.bedrooms) },
    { label: 'Bathrooms', render: (p) => String(p.bathrooms) },
    { label: 'Area', render: (p) => `${p.area.toLocaleString()} sqft` },
    { label: 'Year Built', render: (p) => String(p.yearBuilt) },
    { label: 'Rating', render: (p) => `${p.rating} (${p.reviewCount})` },
    { label: 'Amenities', render: (p) => p.amenities.length.toString() },
  ]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50"
      >
        <div className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 shadow-2xl">
          <div className="max-w-7xl mx-auto p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <ArrowLeftRight className="w-5 h-5 text-amber-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Compare Properties ({compareIds.length}/3)
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={clearCompare}
                  className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  <Trash2 className="w-3 h-3" /> Clear All
                </button>
                <button onClick={toggleCompare}>
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-8 text-gray-400">Loading...</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      <th className="text-left py-2 pr-4 text-gray-500 font-medium w-32" />
                      {properties.map((p) => (
                        <th key={p.id} className="text-left py-2 px-3">
                          <div className="relative">
                            <img
                              src={p.images[0]}
                              alt={p.title}
                              className="w-full h-24 object-cover rounded-lg"
                            />
                            <button
                              onClick={() => removeCompare(p.id)}
                              className="absolute -top-1 -right-1 p-0.5 bg-white dark:bg-gray-800 rounded-full shadow"
                            >
                              <X className="w-3 h-3 text-gray-500" />
                            </button>
                            <p className="font-medium text-gray-900 dark:text-white mt-1 truncate text-xs">
                              {p.title}
                            </p>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.label} className="border-t border-gray-100 dark:border-gray-700">
                        <td className="py-2.5 pr-4 text-xs font-medium text-gray-500">
                          {row.label}
                        </td>
                        {properties.map((p) => (
                          <td
                            key={p.id}
                            className="py-2.5 px-3 text-xs text-gray-700 dark:text-gray-300"
                          >
                            {row.render(p)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

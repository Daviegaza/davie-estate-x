import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, X } from 'lucide-react'
import type { Property } from '@/types'
import { formatCurrency } from '@/utils/currency'

interface Props {
  properties: Property[]
  currency: string
}

const WORLD_CITIES: Record<string, { x: number; y: number }> = {
  'New York': { x: 26, y: 28 },
  'Malibu': { x: 10, y: 32 },
  'London': { x: 44, y: 25 },
  'Dubai': { x: 62, y: 38 },
  'Lake Como': { x: 48, y: 28 },
  'Beverly Hills': { x: 9, y: 33 },
  'Paris': { x: 46, y: 27 },
  'Val d\'Isère': { x: 48, y: 29 },
  'Nairobi': { x: 55, y: 52 },
  'Sydney': { x: 85, y: 70 },
  'Tokyo': { x: 82, y: 32 },
  'Cape Town': { x: 52, y: 78 },
  'Santorini': { x: 52, y: 35 },
  'Miami': { x: 24, y: 42 },
  'Montepulciano': { x: 49, y: 30 },
  'Singapore': { x: 74, y: 52 },
  'Barcelona': { x: 45, y: 32 },
  'Aspen': { x: 18, y: 30 },
  'Diani Beach': { x: 57, y: 55 },
}

function getCoords(location: string) {
  for (const [city, coords] of Object.entries(WORLD_CITIES)) {
    if (location.includes(city)) return coords
  }
  return { x: 50, y: 50 }
}

export function MapView({ properties, currency }: Props) {
  const [selected, setSelected] = useState<Property | null>(null)

  return (
    <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 dark:opacity-20"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1400)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-emerald-500/10" />

      {properties.map((prop) => {
        const { x, y } = getCoords(prop.location)
        return (
          <button
            key={prop.id}
            onClick={() => setSelected(selected?.id === prop.id ? null : prop)}
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <div className="relative">
              <div
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  selected?.id === prop.id
                    ? 'bg-amber-500 scale-125 ring-4 ring-amber-500/30'
                    : 'bg-gray-900 dark:bg-white group-hover:scale-110'
                }`}
              />
              <div className="absolute inset-0 rounded-full animate-ping bg-amber-500/40" />
            </div>
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              <span className="px-2 py-1 bg-white dark:bg-gray-900 text-xs font-medium rounded-lg shadow">
                {formatCurrency(prop.price, currency)}
              </span>
            </div>
          </button>
        )
      })}

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="relative">
              <img
                src={selected.images[0]}
                alt={selected.title}
                className="w-full h-40 object-cover"
              />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-3">
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                {selected.title}
              </h4>
              <p className="text-xs text-gray-500 truncate">{selected.location}</p>
              <p className="text-sm font-bold text-gray-900 dark:text-white mt-1">
                {formatCurrency(selected.price, currency)}
              </p>
              <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                <span>{selected.bedrooms} beds</span>
                <span>{selected.bathrooms} baths</span>
                <span>{selected.area.toLocaleString()} sqft</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute top-4 left-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300">
        Map View (Mock)
      </div>
    </div>
  )
}

export interface Property {
  id: string
  title: string
  location: string
  price: number
  bedrooms: number
  bathrooms: number
  area: number
  type: 'house' | 'apartment' | 'villa'
  status: 'for-sale' | 'for-rent'
  images: string[]
  amenities: string[]
  rating: number
  reviewCount: number
  description: string
  agentId: string
  floorPlan: string
  yearBuilt: number
  tags: string[]
  views: number
  dateListed: string
}

export interface Agent {
  id: string
  name: string
  title: string
  company: string
  image: string
  rating: number
  reviewCount: number
  sales: number
  phone: string
  email: string
  specialties: string[]
  bio: string
}

export interface Review {
  id: string
  propertyId: string
  user: string
  rating: number
  date: string
  comment: string
}

export interface SearchFilters {
  query: string
  type: string[]
  minPrice: number
  maxPrice: number
  bedrooms: number | null
  bathrooms: number | null
  amenities: string[]
  sort: 'price-asc' | 'price-desc' | 'newest' | 'popularity'
}

export interface BookingFormData {
  propertyId: string
  date: string
  time: string
  name: string
  email: string
  phone: string
  message: string
}

export type Currency = 'USD' | 'EUR' | 'KES'
export type Theme = 'light' | 'dark'
export type ViewMode = 'grid' | 'list' | 'map'

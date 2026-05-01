import { create } from 'zustand'
import type { BookingFormData } from '@/types'

interface BookingState {
  isOpen: boolean
  propertyId: string | null
  step: 'form' | 'confirm'
  formData: BookingFormData | null
  isSubmitting: boolean
  openBooking: (propertyId: string) => void
  closeBooking: () => void
  setFormData: (data: BookingFormData) => void
  submitBooking: () => Promise<void>
  reset: () => void
}

export const useBookingStore = create<BookingState>((set) => ({
  isOpen: false,
  propertyId: null,
  step: 'form',
  formData: null,
  isSubmitting: false,
  openBooking: (propertyId) =>
    set({ isOpen: true, propertyId, step: 'form', formData: null }),
  closeBooking: () => set({ isOpen: false, propertyId: null, step: 'form' }),
  setFormData: (data) => set({ formData: data }),
  submitBooking: async () => {
    set({ isSubmitting: true })
    await new Promise((r) => setTimeout(r, 2000))
    set({ step: 'confirm', isSubmitting: false })
  },
  reset: () =>
    set({
      isOpen: false,
      propertyId: null,
      step: 'form',
      formData: null,
      isSubmitting: false,
    }),
}))

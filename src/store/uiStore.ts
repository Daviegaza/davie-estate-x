import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Currency, Theme, ViewMode } from '@/types'

interface UIState {
  theme: Theme
  currency: Currency
  viewMode: ViewMode
  isFilterOpen: boolean
  isCompareOpen: boolean
  compareIds: string[]
  splashDone: boolean
  toggleTheme: () => void
  setCurrency: (c: Currency) => void
  setViewMode: (m: ViewMode) => void
  toggleFilter: () => void
  toggleCompare: () => void
  addCompare: (id: string) => void
  removeCompare: (id: string) => void
  clearCompare: () => void
  setSplashDone: () => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'light',
      currency: 'USD',
      viewMode: 'grid',
      isFilterOpen: false,
      isCompareOpen: false,
      compareIds: [],
      splashDone: false,
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
      setCurrency: (currency) => set({ currency }),
      setViewMode: (viewMode) => set({ viewMode }),
      toggleFilter: () => set((s) => ({ isFilterOpen: !s.isFilterOpen })),
      toggleCompare: () => set((s) => ({ isCompareOpen: !s.isCompareOpen })),
      addCompare: (id) =>
        set((s) =>
          s.compareIds.length < 3 && !s.compareIds.includes(id)
            ? { compareIds: [...s.compareIds, id] }
            : s
        ),
      removeCompare: (id) =>
        set((s) => ({
          compareIds: s.compareIds.filter((c) => c !== id),
        })),
      clearCompare: () => set({ compareIds: [] }),
      setSplashDone: () => set({ splashDone: true }),
    }),
    { name: 'davie-estate-ui' }
  )
)

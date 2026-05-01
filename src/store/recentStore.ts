import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface RecentState {
  recentIds: string[]
  addRecent: (id: string) => void
  clearRecent: () => void
}

export const useRecentStore = create<RecentState>()(
  persist(
    (set) => ({
      recentIds: [],
      addRecent: (id) =>
        set((s) => {
          const filtered = s.recentIds.filter((r) => r !== id)
          return { recentIds: [id, ...filtered].slice(0, 12) }
        }),
      clearRecent: () => set({ recentIds: [] }),
    }),
    { name: 'davie-estate-recent' }
  )
)

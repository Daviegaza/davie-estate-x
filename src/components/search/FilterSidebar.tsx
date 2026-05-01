import { motion } from 'framer-motion'
import { useUIStore } from '@/store'
import { FilterContent } from './FilterContent'

export function FilterSidebar() {
  const { isFilterOpen, toggleFilter } = useUIStore()

  return (
    <>
      {isFilterOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={toggleFilter}
        />
      )}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: isFilterOpen ? 0 : -300 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={`fixed top-0 left-0 h-full w-80 bg-white dark:bg-gray-900 z-50 overflow-y-auto shadow-2xl border-r border-gray-200 dark:border-gray-700 ${
          isFilterOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <FilterContent variant="overlay" />
      </motion.aside>
    </>
  )
}

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import type { Review } from '@/types'

interface Props {
  review: Review
}

export function ReviewCard({ review }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400 font-semibold text-sm">
            {review.user[0]}
          </div>
          <span className="font-medium text-sm text-gray-900 dark:text-white">
            {review.user}
          </span>
        </div>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3 h-3 ${
                i < review.rating
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-gray-300 dark:text-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
        {review.comment}
      </p>
      <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
        {review.date}
      </p>
    </motion.div>
  )
}

import { motion } from 'framer-motion'
import { Star, Phone, Mail, Award } from 'lucide-react'
import type { Agent } from '@/types'

interface Props {
  agent: Agent
}

export function AgentCard({ agent }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
    >
      <div className="flex items-start gap-4">
        <img
          src={agent.image}
          alt={agent.name}
          className="w-20 h-20 rounded-2xl object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white">{agent.name}</h3>
          <p className="text-sm text-amber-600 dark:text-amber-400">{agent.title}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{agent.company}</p>
          <div className="flex items-center gap-1 mt-1">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {agent.rating}
            </span>
            <span className="text-xs text-gray-400">
              ({agent.reviewCount} reviews)
            </span>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
        {agent.bio}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {agent.specialties.map((s) => (
          <span
            key={s}
            className="px-2 py-0.5 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-xs rounded-md"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <a
          href={`tel:${agent.phone}`}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
        >
          <Phone className="w-4 h-4" /> Call
        </a>
        <a
          href={`mailto:${agent.email}`}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-sm font-medium transition-colors"
        >
          <Mail className="w-4 h-4" /> Email
        </a>
      </div>
    </motion.div>
  )
}

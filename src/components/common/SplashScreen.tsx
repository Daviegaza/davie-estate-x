import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '@/store'

export function SplashScreen() {
  const splashDone = useUIStore((s) => s.splashDone)
  const setSplashDone = useUIStore((s) => s.setSplashDone)
  const [visible, setVisible] = useState(!splashDone)

  useEffect(() => {
    if (!splashDone) {
      const timer = setTimeout(() => {
        setVisible(false)
        setTimeout(() => setSplashDone(), 500)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [splashDone, setSplashDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-3">
              DAVIE<span className="text-amber-400">.</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl font-light tracking-[0.2em] uppercase">
              Estate X
            </p>
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ delay: 0.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

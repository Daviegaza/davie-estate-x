import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react'

interface Props {
  images: string[]
}

export function ImageCarousel({ images }: Props) {
  const [current, setCurrent] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)

  const next = () => setCurrent((c) => (c + 1) % images.length)
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length)

  return (
    <>
      <div className="relative rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
        <div className="aspect-[21/9] md:aspect-[21/9] relative">
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={images[current]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => setFullscreen(true)}
            />
          </AnimatePresence>

          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur hover:bg-white transition-colors shadow-lg"
              >
                <ChevronLeft className="w-5 h-5 text-gray-800 dark:text-white" />
              </button>
              <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur hover:bg-white transition-colors shadow-lg"
              >
                <ChevronRight className="w-5 h-5 text-gray-800 dark:text-white" />
              </button>
            </>
          )}

          <button
            onClick={() => setFullscreen(true)}
            className="absolute bottom-4 right-4 p-2.5 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur hover:bg-white transition-colors shadow-lg"
          >
            <Maximize2 className="w-4 h-4 text-gray-800 dark:text-white" />
          </button>

          <div className="absolute bottom-4 left-4 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current
                    ? 'bg-white w-6'
                    : 'bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 md:grid-cols-5 gap-2 p-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`aspect-[4/3] rounded-lg overflow-hidden ring-2 transition-all ${
                i === current
                  ? 'ring-amber-500'
                  : 'ring-transparent hover:ring-gray-300'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
          >
            <button
              onClick={() => setFullscreen(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <div className="absolute top-6 left-6 text-white/60 text-sm">
              {current + 1} / {images.length}
            </div>

            <AnimatePresence mode="wait">
              <motion.img
                key={current}
                src={images[current]}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="max-w-[90vw] max-h-[85vh] object-contain"
              />
            </AnimatePresence>

            {images.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button
                  onClick={next}
                  className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

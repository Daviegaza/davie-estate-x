import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Heart,
  Menu,
  X,
  Moon,
  Sun,
  User,
  ChevronDown,
  DollarSign,
  Euro,
} from 'lucide-react'
import { useUIStore } from '@/store'
import { useFavoritesStore } from '@/store'

export function Navbar() {
  const { theme, toggleTheme, currency, setCurrency } = useUIStore()
  const favorites = useFavoritesStore((s) => s.favorites)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const bgClass = scrolled || !isHome
    ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50'
    : 'bg-transparent'

  const textClass = scrolled || !isHome
    ? 'text-gray-900 dark:text-white'
    : 'text-white'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2">
            <span className={`text-2xl font-bold tracking-tight ${textClass}`}>
              DAVIE<span className="text-amber-500">.</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {[
              { to: '/listings', label: 'Listings' },
              { to: '/favorites', label: 'Favorites' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'bg-amber-500 text-white'
                    : `${textClass} hover:bg-gray-100 dark:hover:bg-gray-800`
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setCurrency(currency === 'USD' ? 'EUR' : currency === 'EUR' ? 'KES' : 'USD')}
                className={`p-2 rounded-xl transition-colors flex items-center gap-1 text-sm font-medium ${textClass} hover:bg-gray-100 dark:hover:bg-gray-800`}
              >
                {currency === 'USD' ? <DollarSign className="w-4 h-4" /> : currency === 'EUR' ? <Euro className="w-4 h-4" /> : 'KSh'}
                {currency}
              </button>
            </div>

            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl transition-colors ${textClass} hover:bg-gray-100 dark:hover:bg-gray-800`}
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <Link
              to="/favorites"
              className={`relative p-2 rounded-xl transition-colors ${textClass} hover:bg-gray-100 dark:hover:bg-gray-800`}
            >
              <Heart className="w-4 h-4" />
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>

            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className={`p-2 rounded-xl transition-colors flex items-center gap-1 ${textClass} hover:bg-gray-100 dark:hover:bg-gray-800`}
              >
                <User className="w-4 h-4" />
                <ChevronDown className="w-3 h-3" />
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 overflow-hidden"
                  >
                    {['My Account', 'My Viewings', 'Settings', 'Help'].map((item) => (
                      <button
                        key={item}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        {item}
                      </button>
                    ))}
                    <hr className="my-1 border-gray-100 dark:border-gray-700" />
                    <button className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden p-2 rounded-xl transition-colors ${textClass}`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden pb-4 border-t border-gray-200 dark:border-gray-700 pt-2"
            >
              {[
                { to: '/listings', label: 'Listings' },
                { to: '/favorites', label: 'Favorites' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium ${
                    location.pathname === link.to
                      ? 'bg-amber-500 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

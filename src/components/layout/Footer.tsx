import { Link } from 'react-router-dom'
import { Building2, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <Link to="/" className="text-2xl font-bold text-white tracking-tight inline-block mb-4">
              DAVIE<span className="text-amber-500">.</span>
            </Link>
            <p className="text-sm leading-relaxed">
              The world's finest properties, curated for the discerning few. Luxury real estate redefined.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              {['New York', 'London', 'Dubai', 'Paris', 'Tokyo', 'Nairobi'].map((c) => (
                <li key={c}>
                  <Link to="/listings" className="hover:text-amber-400 transition-colors">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {['About', 'Agents', 'Careers', 'Press', 'Contact'].map((c) => (
                <li key={c}>
                  <Link to="/" className="hover:text-amber-400 transition-colors">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-amber-500" />
                350 Park Avenue, New York
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500" />
                +1 (212) 555-0000
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500" />
                hello@davieestates.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs">&copy; 2026 Davie Estate X. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((l) => (
              <Link key={l} to="/" className="hover:text-amber-400 transition-colors">
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

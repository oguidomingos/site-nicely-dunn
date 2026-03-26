import { useState } from 'react'
import { Menu, X, Phone, Hammer } from 'lucide-react'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-forest-950/95 backdrop-blur-sm border-b border-forest-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center">
              <Hammer className="w-5 h-5 text-forest-950" />
            </div>
            <div className="text-white">
              <span className="font-bold text-lg leading-tight block">Nicely Dunn</span>
              <span className="text-gold-400 text-xs tracking-wider uppercase">Handyman</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-gold-400 transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+16127416407"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-forest-950 font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              (612) 741-6407
            </a>
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-forest-900 border-t border-forest-800">
          <nav className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-slate-300 hover:text-gold-400 transition-colors py-2 text-base"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+16127416407"
              className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-forest-950 font-semibold px-5 py-3 rounded-lg transition-colors mt-2"
            >
              <Phone className="w-4 h-4" />
              (612) 741-6407
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'La Carte', href: '#dishes' },
  { label: 'Pourquoi Nous', href: '#pourquoi-nous' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Avis', href: '#avis' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy/90 backdrop-blur-md shadow-lg shadow-navy/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <a
            href="#accueil"
            onClick={(e) => { e.preventDefault(); handleClick('#accueil') }}
            className="flex items-center gap-2.5 text-white"
          >
            <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="100" height="100" rx="20" fill="#c9a84c"/>
              <text x="50" y="68" fontFamily="Playfair Display, Georgia, serif" fontSize="48" fontWeight="bold" fill="#0a1628" textAnchor="middle">M</text>
            </svg>
            <span className="font-heading text-lg tracking-wider hidden sm:block">M'CUISINE</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {links.slice(0, -1).map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleClick(link.href) }}
                className="text-sm text-white/70 hover:text-gold tracking-wide transition-colors duration-300 uppercase text-[11px] font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={(e) => { e.preventDefault(); handleClick('#reservation') }}
              className="px-5 py-2.5 bg-gold text-navy text-xs uppercase tracking-[0.2em] font-semibold rounded-lg hover:bg-gold-light transition-colors duration-300"
            >
              Réserver
            </a>
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white/80 hover:text-gold transition-colors"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy/95 backdrop-blur-md border-t border-white/5 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleClick(link.href) }}
                  className="block text-white/70 hover:text-gold text-sm uppercase tracking-wider py-2 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#reservation"
                onClick={(e) => { e.preventDefault(); handleClick('#reservation') }}
                className="block text-center px-5 py-3 bg-gold text-navy text-xs uppercase tracking-[0.2em] font-semibold rounded-lg mt-4"
              >
                Réserver
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

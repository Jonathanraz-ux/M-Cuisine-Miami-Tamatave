import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Star, Award, Clock, ChevronDown } from 'lucide-react'
import MagneticButton from './MagneticButton'

const trustElements = [
  { icon: Star, label: '4.9 / 5.0', sub: 'Note des clients' },
  { icon: Award, label: 'Top 3', sub: 'Restaurants Toamasina' },
  { icon: Clock, label: 'Ouvert 7j/7', sub: '11:00 – 23:00' },
]

export default function Hero() {
  const containerRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const scrolled = window.scrollY
      const rate = scrolled * 0.4
      containerRef.current.style.transform = `translateY(${rate}px)`
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const textVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  }

  const childVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
  }

  return (
    <section id="accueil" className="relative h-screen min-h-[700px] overflow-hidden">
      <div ref={containerRef} className="absolute inset-0 scale-110">
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&q=80"
          alt="Plateau de fruits de mer premium"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/40 to-transparent" />
      </div>

      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-navy/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-navy to-transparent" />
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center pt-20">
        <motion.div
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          <motion.div variants={childVariants} className="mb-6">
            <span className="inline-block px-5 py-2 border border-gold/40 text-gold text-xs uppercase tracking-[0.3em] font-medium bg-navy/30 backdrop-blur-sm rounded-full">
              M'Cuisine Miami · Toamasina
            </span>
          </motion.div>

          <motion.h1
            variants={childVariants}
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white leading-[1.1] font-bold mb-8 tracking-tight"
          >
            La Meilleure Expérience
            <br />
            <span className="text-gold italic">Fruit de Mer à Toamasina</span>
          </motion.h1>

          <motion.p
            variants={childVariants}
            className="text-white/80 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          >
            Fruits de mer frais, cuisine d'exception et moments inoubliables face à l'océan Indien
          </motion.p>

          <motion.div
            variants={childVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <MagneticButton
              variant="primary"
              className="text-base px-10 py-5 tracking-[0.25em]"
              onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Réserver Votre Table
            </MagneticButton>
            <MagneticButton
              variant="outline"
              className="text-base px-10 py-5 tracking-[0.25em]"
              onClick={() => document.getElementById('dishes')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Voir La Carte
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-white/40"
          >
            <ChevronDown size={28} />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center gap-6 sm:gap-10"
      >
        {trustElements.map((el, i) => (
          <div key={i} className="flex items-center gap-3 text-white">
            <el.icon size={18} className="text-gold shrink-0" />
            <div className="text-left">
              <p className="text-sm font-semibold">{el.label}</p>
              <p className="text-xs text-white/50">{el.sub}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

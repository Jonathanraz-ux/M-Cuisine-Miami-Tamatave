import { motion } from 'framer-motion'
import { CalendarDays, Clock, Users, ChevronRight } from 'lucide-react'
import MagneticButton from './MagneticButton'
import ScrollReveal from './ScrollReveal'

export default function ReservationCTA() {
  return (
    <section id="reservation" className="relative py-24 sm:py-28 px-6 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&q=80"
          alt="Dîner gastronomique"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/95" />
      </div>

      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-turquoise rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <ScrollReveal>
          <span className="text-gold text-xs uppercase tracking-[0.35em] font-medium mb-6 inline-block">
            Places Limitées
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white font-bold leading-[1.1] mb-6">
            Réservez Votre Table
            <br />
            <span className="text-gold italic">Avant que Ce Soir ne Soit Complet</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-white/60 text-lg sm:text-xl max-w-2xl mx-auto mb-10 font-light">
            Nos tables face à l'océan sont très prisées. Réservez votre expérience dès maintenant — nous avons hâte de vous accueillir.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { icon: CalendarDays, label: 'Choisir une Date' },
              { icon: Clock, label: 'Sélectionner l\'Heure' },
              { icon: Users, label: 'Nombre de Convives' },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="flex items-center gap-3 px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 hover:bg-white/10 hover:border-gold/30 transition-all duration-300"
              >
                <item.icon size={18} className="text-gold" />
                <span className="text-sm font-medium">{item.label}</span>
                <ChevronRight size={14} className="text-white/30" />
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <MagneticButton
            variant="primary"
            className="text-base px-12 py-5 tracking-[0.25em] shadow-2xl shadow-gold/20"
            onClick={() => window.location.href = 'tel:+261340000000'}
          >
            <CalendarDays size={18} />
            Réserver Votre Expérience
          </MagneticButton>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <p className="mt-6 text-white/30 text-xs">
            Pas besoin de carte bancaire · Annulation gratuite jusqu'à 4 heures avant
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const dishes = [
  {
    name: 'Plateau Royal de Fruits de Mer',
    description: 'Homard, crevettes, huîtres, crabe et la pêche du jour — grillés et servis avec un beurre blanc aux agrumes',
    price: 'Ar 185 000',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80',
    tags: ['Signature', 'Très Populaire'],
  },
  {
    name: 'Homard Thermidor Grillé',
    description: 'Homard de Madagascar entier grillé, nappé d\'une sauce thermidor crémeuse et de Gruyère fondue',
    price: 'Ar 250 000',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=800&q=80',
    tags: ['Spécialité du Chef'],
  },
  {
    name: 'Thon Rouge Saisi Niçoise',
    description: 'Thon jaune pêché à la ligne, saisi saignant, avec haricots verts, olives, œuf et vinaigrette aux anchois',
    price: 'Ar 95 000',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80',
    tags: ['Léger & Frais'],
  },
]

export default function SignatureDishes() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section id="dishes" className="py-24 sm:py-28 px-6 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-turquoise rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="text-gold text-xs uppercase tracking-[0.35em] font-medium">Créations Signature</span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white mt-4 mb-6 font-bold">
              Nos Plats <span className="text-gold italic">Signature</span>
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto font-light">
              Chaque assiette est un chef-d'œuvre — préparée avec passion, précision et les meilleurs ingrédients que Madagascar a à offrir
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {dishes.map((dish, index) => (
            <ScrollReveal key={index} delay={index * 0.15}>
              <div
                className="group relative h-[580px] rounded-2xl overflow-hidden cursor-pointer shadow-xl"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <motion.div
                  className="absolute inset-0"
                  animate={{ scale: hoveredIndex === index ? 1.08 : 1 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />

                <div className="absolute top-4 left-4 flex gap-2">
                  {dish.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gold/90 text-navy text-[10px] uppercase tracking-[0.15em] font-semibold rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-navy/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Star size={12} className="text-gold fill-gold" />
                  <span className="text-white text-xs font-medium">{dish.rating}</span>
                </div>

                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-6 sm:p-8"
                  animate={{ y: hoveredIndex === index ? -8 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-heading text-2xl sm:text-3xl text-white font-bold mb-3">{dish.name}</h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-4 line-clamp-2">
                    {dish.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold font-heading text-xl font-semibold">{dish.price}</span>
                    <span className="text-white/40 text-xs uppercase tracking-[0.2em] group-hover:text-gold transition-colors">
                      Commander →
                    </span>
                  </div>
                </motion.div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

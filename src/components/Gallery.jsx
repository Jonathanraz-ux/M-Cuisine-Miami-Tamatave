import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const images = [
  {
    src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
    alt: 'Plat gastronomique fruit de mer',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    alt: 'Intérieur du restaurant vue océan',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    alt: 'Plateau de fruits de mer grillés',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
    alt: 'Ambiance du restaurant',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80',
    alt: 'Présentation fruit de mer premium',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
    alt: 'Coucher de soleil vue océan',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600&q=80',
    alt: 'Homard frais',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80',
    alt: 'Entrée fruit de mer',
    span: '',
  },
]

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <section id="galerie" className="py-24 sm:py-28 px-6 bg-navy">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="text-gold text-xs uppercase tracking-[0.35em] font-medium">Notre Galerie</span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white mt-4 mb-6 font-bold">
              Un Voyage <span className="text-gold italic">Visuel</span>
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto font-light">
              Plongez dans l'univers de M'Cuisine — où chaque assiette est un art et chaque moment est mémorable
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((img, index) => (
            <ScrollReveal key={index} delay={index * 0.05} direction="up">
              <motion.div
                className={`relative overflow-hidden rounded-2xl cursor-pointer group ${img.span} ${index === 0 || index === 3 || index === 6 ? 'min-h-[300px] sm:min-h-[400px]' : 'min-h-[200px] sm:min-h-[280px]'}`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedImage(img)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/40 transition-all duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-white text-sm uppercase tracking-[0.2em] font-medium">Voir</span>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-navy/95 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
              onClick={() => setSelectedImage(null)}
            >
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <X size={32} />
              </motion.button>
              <motion.img
                key={selectedImage.src}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-[90vh] object-contain rounded-2xl"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

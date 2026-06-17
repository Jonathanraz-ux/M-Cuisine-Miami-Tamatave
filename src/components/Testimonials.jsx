import { Star, Quote } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const testimonials = [
  {
    name: 'Sophie R.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    role: 'Cliente Régulière',
    rating: 5,
    text: '« Les meilleurs fruits de mer que j\'ai goûtés à Madagascar. Le homard thermidor était une perfection, et la vue du coucher de soleil depuis notre table était à couper le souffle. »',
  },
  {
    name: 'Jean-Marc L.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    role: 'Voyageur d\'Affaires',
    rating: 5,
    text: '« M\'Cuisine m\'a transporté sur la Côte d\'Azur. Service impeccable, carte des vins exceptionnelle et le plateau de fruits de mer grillés est un incontournable. »',
  },
  {
    name: 'Amélie & Thomas',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&q=80',
    role: 'Dîner d\'Anniversaire',
    rating: 5,
    text: '« Nous avons choisi M\'Cuisine pour notre anniversaire et ce fut magique. Une table face à l\'océan, une cuisine raffinée et un dessert spécial préparé pour nous. Soirée inoubliable. »',
  },
]

export default function Testimonials() {
  return (
    <section id="avis" className="py-24 sm:py-28 px-6 bg-warm-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 opacity-[0.03]">
        <div className="w-full h-full bg-turquoise rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="text-gold text-xs uppercase tracking-[0.35em] font-medium">Témoignages</span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-navy mt-4 mb-6 font-bold">
              Ce Que Disent <span className="text-gold italic">Nos Convives</span>
            </h2>
            <div className="w-20 h-0.5 bg-gold mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 0.15}>
              <div className="relative p-8 rounded-2xl bg-white border border-gray-100 hover:border-gold/20 transition-all duration-500 h-full flex flex-col">
                <Quote size={32} className="text-gold/20 mb-4" />
                <p className="text-charcoal/70 leading-relaxed text-sm flex-1 mb-6 italic">
                  {testimonial.text}
                </p>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < testimonial.rating ? 'text-gold fill-gold' : 'text-gray-200'}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-heading text-navy font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-charcoal/40 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

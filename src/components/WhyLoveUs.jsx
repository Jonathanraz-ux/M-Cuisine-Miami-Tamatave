import { Fish, Waves, Users, Heart, Star, Utensils } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const reasons = [
  {
    icon: Fish,
    title: 'Fruits de Mer Frais Chaque Jour',
    description: 'Issus directement des pêcheurs locaux chaque matin — si ce n\'est pas frais, ce n\'est pas à la carte.',
    color: 'text-turquoise',
    bgColor: 'bg-turquoise/10',
  },
  {
    icon: Waves,
    title: 'Ambiance Front de Mer',
    description: 'Dînez avec une vue imprenable sur l\'océan Indien. Les couchers de soleil y sont inoubliables.',
    color: 'text-sky-400',
    bgColor: 'bg-sky-400/10',
  },
  {
    icon: Star,
    title: 'Service Professionnel',
    description: 'Notre équipe formée anticipe vos moindres désirs — chaleureuse, attentive et discrètement professionnelle.',
    color: 'text-gold',
    bgColor: 'bg-gold/10',
  },
  {
    icon: Users,
    title: 'Ambiance Familiale',
    description: 'Un espace accueillant pour toutes les générations. Menu enfant, chaises hautes et atmosphère détendue.',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-400/10',
  },
  {
    icon: Heart,
    title: 'Cadre Romantique',
    description: 'Tables aux chandelles, brise océane et bruit des vagues — le cadre idéal pour les moments spéciaux.',
    color: 'text-rose-400',
    bgColor: 'bg-rose-400/10',
  },
  {
    icon: Utensils,
    title: 'Ingrédients Premium',
    description: 'La vanille légendaire de Madagascar, des épices exotiques et des produits d\'importation sélectionnés.',
    color: 'text-amber-400',
    bgColor: 'bg-amber-400/10',
  },
]

export default function WhyLoveUs() {
  return (
    <section id="pourquoi-nous" className="py-24 sm:py-28 px-6 bg-warm-white relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="text-gold text-xs uppercase tracking-[0.35em] font-medium">Pourquoi Choisir M'Cuisine</span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-navy mt-4 mb-6 font-bold">
              Pourquoi Nos Clients <span className="text-gold italic">Nous Aiment</span>
            </h2>
            <div className="w-20 h-0.5 bg-gold mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
          {reasons.map((reason, index) => (
            <ScrollReveal key={index} delay={index * 0.08}>
              <div className="group p-7 rounded-2xl bg-white border border-gray-100 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 transition-all duration-500">
                <div className={`w-14 h-14 ${reason.bgColor} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500`}>
                  <reason.icon size={24} className={reason.color} />
                </div>
                <h3 className="font-heading text-xl text-navy font-bold mb-3">{reason.title}</h3>
                <p className="text-charcoal/60 leading-relaxed text-sm">{reason.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

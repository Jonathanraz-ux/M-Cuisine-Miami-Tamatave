import ScrollReveal from './ScrollReveal'

const storyItems = [
  {
    title: 'La Pêche du Jour, Chaque Jour',
    subtitle: 'De l\'Océan à l\'Assiette',
    description:
      'Chaque matin, nos pêcheurs rapportent les prises les plus fraîches des eaux chaudes de l\'océan Indien. Homards succulents, crevettes dodues et poissons pêchés à la ligne — nous sélectionnons uniquement le meilleur pour nos convives.',
    image: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80',
    reverse: false,
  },
  {
    title: 'Grillé à la Perfection',
    subtitle: 'L\'Art du Feu de Bois',
    description:
      'Nos chefs grillent les fruits de mer et les coupes de viande premium en véritables maîtres du feu. Chaque plat est rehaussé d\'une touche de la légendaire vanille de Madagascar et d\'épices exotiques.',
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&q=80',
    reverse: true,
  },
  {
    title: 'Dîner au Coucher du Soleil',
    subtitle: 'Une Atmosphère Incomparable',
    description:
      'Nichée sur la magnifique côte de Miami Toamasina, notre restaurant allie élégance côtière et chaleureuse hospitalité malgache. Chaque table raconte une histoire de la mer.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    reverse: false,
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-28 px-6 bg-warm-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-turquoise rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-gold text-xs uppercase tracking-[0.35em] font-medium">Notre Histoire</span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-navy mt-4 mb-6 font-bold">
              Un Goût de l'<span className="text-gold italic">Océan Indien</span>
            </h2>
            <div className="w-20 h-0.5 bg-gold mx-auto" />
          </div>
        </ScrollReveal>

        <div className="space-y-20 sm:space-y-28">
          {storyItems.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col ${item.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-10 lg:gap-20`}
            >
              <ScrollReveal direction={item.reverse ? 'right' : 'left'} className="w-full lg:w-1/2">
                <div className="relative group cursor-pointer">
                  <div className="overflow-hidden rounded-2xl shadow-lg">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-[380px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                </div>
              </ScrollReveal>

              <ScrollReveal direction={item.reverse ? 'left' : 'right'} delay={0.15} className="w-full lg:w-1/2">
                <div className="max-w-lg">
                  <p className="text-gold text-xs uppercase tracking-[0.3em] font-medium mb-3">{item.subtitle}</p>
                  <h3 className="font-heading text-3xl sm:text-4xl text-navy font-bold mb-6 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-charcoal/70 leading-relaxed text-lg font-light">
                    {item.description}
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <div className="w-12 h-px bg-gold" />
                    <span className="text-gold text-sm uppercase tracking-[0.2em] font-medium">En Savoir Plus</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

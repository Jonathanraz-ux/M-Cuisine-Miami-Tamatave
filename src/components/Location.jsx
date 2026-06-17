import { MapPin, Phone, Clock, Navigation } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import MagneticButton from './MagneticButton'

export default function Location() {
  return (
    <section id="contact" className="py-24 sm:py-28 px-6 bg-warm-white relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="text-gold text-xs uppercase tracking-[0.35em] font-medium">Nous Trouver</span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-navy mt-4 mb-6 font-bold">
              Visitez <span className="text-gold italic">M'Cuisine</span>
            </h2>
            <div className="w-20 h-0.5 bg-gold mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <ScrollReveal direction="left">
            <div className="space-y-5">
              <div className="flex items-start gap-4 p-5 rounded-xl bg-white border border-gray-100 hover:border-gold/20 transition-all duration-300">
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-heading text-navy font-semibold text-lg mb-1">Adresse</h4>
                  <p className="text-charcoal/60 leading-relaxed">
                    Miami Toamasina<br />
                    Boulevard du 26 Juin 1966<br />
                    Toamasina 501, Madagascar
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl bg-white border border-gray-100 hover:border-gold/20 transition-all duration-300">
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center shrink-0">
                  <Clock size={20} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-heading text-navy font-semibold text-lg mb-1">Horaires d'Ouverture</h4>
                  <div className="text-charcoal/60 leading-relaxed space-y-1">
                    <p>Lundi – Dimanche : <span className="text-navy font-medium">11:00 – 23:00</span></p>
                    <p>Vendredi & Samedi : <span className="text-navy font-medium">11:00 – 00:00</span></p>
                    <p className="text-gold text-xs mt-2">Ouvert tous les jours, y compris les jours fériés</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl bg-white border border-gray-100 hover:border-gold/20 transition-all duration-300">
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-heading text-navy font-semibold text-lg mb-1">Contact</h4>
                  <p className="text-charcoal/60 leading-relaxed">
                    <a href="tel:+261340000000" className="hover:text-gold transition-colors">+261 34 00 000 00</a>
                    <br />
                    <a href="mailto:reservations@mcuisine-miami.com" className="hover:text-gold transition-colors">reservations@mcuisine-miami.com</a>
                  </p>
                </div>
              </div>

              <MagneticButton variant="dark" className="w-full mt-4">
                <Navigation size={16} />
                Obtenir l'Itinéraire
              </MagneticButton>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="rounded-2xl overflow-hidden shadow-xl h-[400px] lg:h-[500px] border border-gray-100">
              <iframe
                title="M'Cuisine Miami Localisation"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15800.123456789!2d49.3958!3d-18.1445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMThiwrAwOCc0MC4yIlMgNDnCsDIzJzQ0LjkiRQ!5e0!3m2!1sen!2smg!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

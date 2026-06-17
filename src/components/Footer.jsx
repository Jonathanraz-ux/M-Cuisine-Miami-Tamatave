import { MapPin, Phone, Mail } from 'lucide-react'

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)

const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
)

const socialLinks = [
  { icon: InstagramIcon, href: '#', label: 'Instagram' },
  { icon: FacebookIcon, href: '#', label: 'Facebook' },
  { icon: YoutubeIcon, href: '#', label: 'YouTube' },
]

const quickLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'La Carte', href: '#dishes' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16 sm:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <svg width="36" height="36" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="100" height="100" rx="20" fill="#c9a84c"/>
                <text x="50" y="68" fontFamily="Playfair Display, Georgia, serif" fontSize="48" fontWeight="bold" fill="#0a1628" textAnchor="middle">M</text>
              </svg>
              <span className="font-heading text-white text-lg tracking-wider">M'CUISINE</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              La meilleure expérience fruit de mer à Toamasina. Ingrédients frais, cuisine d'exception, moments inoubliables.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/40 transition-all duration-300"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-white text-lg font-semibold mb-6">Liens Rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-white/40 hover:text-gold text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-white text-lg font-semibold mb-6">Horaires d'Ouverture</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-white/40">
                <span>Lun – Jeu</span>
                <span className="text-white/60">11:00 – 23:00</span>
              </div>
              <div className="flex justify-between text-white/40">
                <span>Ven – Sam</span>
                <span className="text-white/60">11:00 – 00:00</span>
              </div>
              <div className="flex justify-between text-white/40">
                <span>Dimanche</span>
                <span className="text-white/60">11:00 – 23:00</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-white text-lg font-semibold mb-6">Contact</h4>
            <div className="space-y-4 text-sm">
              <a href="https://maps.google.com" className="flex items-start gap-3 text-white/40 hover:text-gold transition-colors">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>Miami Toamasina, Boulevard du 26 Juin 1966, Toamasina 501</span>
              </a>
              <a href="tel:+261340000000" className="flex items-center gap-3 text-white/40 hover:text-gold transition-colors">
                <Phone size={14} className="shrink-0" />
                <span>+261 34 00 000 00</span>
              </a>
              <a href="mailto:reservations@mcuisine-miami.com" className="flex items-center gap-3 text-white/40 hover:text-gold transition-colors">
                <Mail size={14} className="shrink-0" />
                <span>reservations@mcuisine-miami.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} M'Cuisine Miami Toamasina. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-xs text-white/20">
            <a href="#" className="hover:text-gold transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-gold transition-colors">Conditions d'Utilisation</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

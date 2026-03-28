import { Droplets, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { Link } from "wouter";
import { useLang } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  const navLinks = [
    { name: t.nav.about, href: "/about" },
    { name: t.nav.products, href: "/products" },
    { name: t.nav.delivery, href: "/delivery" },
    { name: t.nav.contacts, href: "/contacts" },
  ];

  return (
    <footer className="bg-[#0A1628] text-white/80 pt-16 pb-8 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-lg">
                <Droplets size={18} strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-xl tracking-widest text-white">КОДОР</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs text-white/60">{t.footer.tagline}</p>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5 uppercase tracking-wider text-xs">{t.footer.nav}</h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/60 hover:text-white transition-colors">{l.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5 uppercase tracking-wider text-xs">{t.footer.contacts}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin size={16} className="text-secondary shrink-0 mt-0.5" />
                <span>{t.contacts.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-secondary shrink-0" />
                <a href={`tel:${t.contacts.phone}`} className="text-white/60 hover:text-white transition-colors">{t.contacts.phone}</a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-secondary shrink-0" />
                <a href={`mailto:${t.contacts.email}`} className="text-white/60 hover:text-white transition-colors">{t.contacts.email}</a>
              </li>
            </ul>
          </div>

          {/* Quality */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5 uppercase tracking-wider text-xs">{t.footer.quality}</h4>
            <p className="text-sm text-white/60 mb-4 leading-relaxed">{t.footer.qualityText}</p>
            <img
              src={`${import.meta.env.BASE_URL}images/quality-seal.png`}
              alt="Сертификат качества"
              className="h-14 w-auto opacity-70 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {year} Кодор. {t.footer.copy}</p>
          <div className="flex gap-5 flex-wrap justify-center">
            <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-white transition-colors">{t.footer.oferta}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Droplets, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white/80 pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <a href="#hero" className="flex items-center gap-2 group inline-flex">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-lg">
                <Droplets size={20} strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-2xl tracking-widest text-white">
                КОДОР
              </span>
            </a>
            <p className="text-sm leading-relaxed max-w-xs">
              Природная минеральная вода из заповедных уголков Абхазии. Живая энергия гор в каждой капле для вашего здоровья и долголетия.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Links Col */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6 uppercase tracking-wider text-sm">Навигация</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="hover:text-white transition-colors text-sm">О компании</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors text-sm">Ассортимент</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors text-sm">Водный баланс</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors text-sm">Партнерам</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6 uppercase tracking-wider text-sm">Контакты</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={18} className="text-secondary shrink-0 mt-0.5" />
                <span>Республика Абхазия,<br />г. Сухум, ул. Горная 15</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone size={18} className="text-secondary shrink-0" />
                <a href="tel:+79409990000" className="hover:text-white transition-colors">+7 (940) 999-00-00</a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail size={18} className="text-secondary shrink-0" />
                <a href="mailto:info@kodor-water.com" className="hover:text-white transition-colors">info@kodor-water.com</a>
              </li>
            </ul>
          </div>

          {/* Quality Col */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6 uppercase tracking-wider text-sm">Качество</h4>
            <p className="text-sm mb-4">Наша вода проходит регулярные проверки и соответствует всем международным стандартам качества ISO.</p>
            <div className="flex gap-4">
               <img src={`${import.meta.env.BASE_URL}images/quality-seal.png`} alt="Сертификат качества" className="h-16 w-auto opacity-80 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Кодор. Все права защищены.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-white transition-colors">Договор оферты</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { motion } from "framer-motion";
import { Star, Award } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const avatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&h=80&fit=crop",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop",
];

export function Trust() {
  const { t } = useLang();

  return (
    <section className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-secondary font-semibold tracking-wider uppercase text-xs mb-2 block">{t.trust.badge}</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-3">{t.trust.title}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm">{t.trust.subtitle}</p>
        </div>

        {/* Certs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
          {t.trust.certs.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 border border-border/50 flex items-center gap-4 shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                <Award size={24} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">{cert.title}</h4>
                <p className="text-xs text-muted-foreground">{cert.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {t.trust.reviews.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-7 border border-border/50 hover:border-primary/30 transition-colors shadow-sm"
            >
              <div className="flex gap-0.5 mb-5 text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-foreground/80 leading-relaxed mb-6 italic text-sm">"{item.text}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={avatars[idx]}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-white shadow"
                />
                <div>
                  <h4 className="font-bold text-foreground text-sm">{item.name}</h4>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partners */}
        <div className="pt-10 border-t border-border/50">
          <p className="text-center text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-8">
            {t.trust.partnersTitle}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-50 hover:opacity-100 transition-opacity duration-500 grayscale hover:grayscale-0">
            {["Ritz Hotel", "Grand Cafe", "EcoMarket", "FitLife Gym"].map((p) => (
              <span key={p} className="font-display font-bold text-lg text-foreground">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

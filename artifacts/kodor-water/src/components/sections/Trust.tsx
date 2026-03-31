import { motion } from "framer-motion";
import { Star, Award } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const avatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop",
  "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=120&h=120&fit=crop",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&h=120&fit=crop",
];

export function Trust() {
  const { t } = useLang();

  return (
    <section className="py-24 bg-background relative border-t border-primary/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-3 block"
          >
            {t.trust.badge}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
          >
            {t.trust.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-foreground/40 max-w-2xl mx-auto text-lg font-medium"
          >
            {t.trust.subtitle}
          </motion.p>
        </div>

        {/* Certs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
          {t.trust.certs.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card border border-primary/5 rounded-[2rem] p-8 flex items-center gap-5 hover:border-primary/20 transition-all duration-500 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500 shadow-sm group-hover:shadow-md">
                <Award size={28} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground mb-1">{cert.title}</h4>
                <p className="text-xs text-foreground/40 font-medium uppercase tracking-wider">{cert.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {t.trust.reviews.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="glass-card border border-primary/5 rounded-[2.5rem] p-10 hover:border-primary/10 transition-all duration-500 flex flex-col justify-between shadow-sm hover:shadow-xl"
            >
              <div>
                <div className="flex gap-1 mb-8 text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" strokeWidth={0} />)}
                </div>
                <p className="text-foreground/70 leading-[1.8] mb-10 text-lg font-light italic">
                  "{item.text}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative group/avatar">
                  <div className="absolute inset-0 bg-primary blur-md opacity-0 group-hover/avatar:opacity-20 transition-opacity" />
                  <img
                    src={avatars[idx]}
                    alt={item.name}
                    className="relative w-14 h-14 rounded-2xl object-cover border border-primary/10"
                  />
                </div>
                <div>
                  <h4 className="font-display font-bold text-foreground text-base">{item.name}</h4>
                  <p className="text-xs text-foreground/40 font-bold uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partners */}
        <div className="pt-16 border-t border-primary/5">
          <p className="text-center text-[10px] font-bold text-foreground/30 uppercase tracking-[0.3em] mb-12">
            {t.trust.partnersTitle}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-10 sm:gap-20 opacity-40 hover:opacity-100 transition-all duration-700 grayscale hover:grayscale-0">
            {["Ritz Hotel", "Grand Cafe", "EcoMarket", "FitLife Gym"].map((p) => (
              <span key={p} className="font-display font-black text-2xl text-foreground tracking-tighter">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

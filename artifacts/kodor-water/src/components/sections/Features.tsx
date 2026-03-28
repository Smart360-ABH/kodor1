import { motion } from "framer-motion";
import { Droplets, MountainSnow, Leaf } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const icons = [Droplets, MountainSnow, Leaf];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Features() {
  const { t } = useLang();

  return (
    <section className="py-20 bg-background relative z-10 -mt-6 rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold tracking-wider uppercase text-xs mb-2 block">{t.features.label}</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">{t.features.title}</h2>
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {t.features.items.map((feature, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={index}
                variants={item}
                className="glass-card p-7 rounded-2xl hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group"
              >
                <div className="absolute -right-8 -top-8 w-28 h-28 bg-primary/5 rounded-full blur-2xl group-hover:bg-secondary/10 transition-colors" />
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-5 text-primary group-hover:scale-110 transition-transform">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-display font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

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
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function Features() {
  const { t } = useLang();

  return (
    <section className="py-24 bg-background relative z-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-3 block"
          >
            {t.features.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground"
          >
            {t.features.title}
          </motion.h2>
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {t.features.items.map((feature, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={index}
                variants={item}
                className="group relative p-8 rounded-[2rem] glass-card border border-primary/5 hover:border-primary/20 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute -right-8 -top-8 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-lg">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-foreground/50 text-sm leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

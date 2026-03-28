import { motion } from "framer-motion";
import { Droplets, MountainSnow, Leaf } from "lucide-react";

const features = [
  {
    icon: Droplets,
    title: "Идеальная минерализация",
    description: "Сбалансированный от природы состав, богатый магнием, кальцием и калием. Подходит для ежедневного употребления.",
  },
  {
    icon: MountainSnow,
    title: "Скважина 200 метров",
    description: "Добывается из глубокого артезианского источника, защищенного монолитными горными породами от внешних воздействий.",
  },
  {
    icon: Leaf,
    title: "Экология Гулрыпша",
    description: "Первозданная природа Абхазии передает воде свою чистоту и энергию, сохраняя её первоначальные свойства.",
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export function Features() {
  return (
    <section className="py-24 bg-background relative z-10 -mt-8 rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={item}
              className="glass-card p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group"
            >
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-secondary/10 transition-colors" />
              
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                <feature.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

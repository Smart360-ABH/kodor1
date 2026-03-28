import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Елена Смирнова",
    role: "Ресторатор",
    text: "Для нашего ресторана мы выбрали КОДОР, потому что качество воды влияет на вкус блюд и напитков. Клиенты в восторге от мягкости воды.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
  },
  {
    name: "Алексей Иванов",
    role: "Фитнес-тренер",
    text: "Мои клиенты пьют воду во время интенсивных тренировок. Отличный минеральный состав помогает восстанавливаться быстрее.",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop"
  },
  {
    name: "Мария Волкова",
    role: "Мама двоих детей",
    text: "Заказываем 19л бутыли домой. Вода кристально чистая, чайник без накипи, а дети пьют ее с удовольствием!",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop"
  }
];

export function Trust() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold text-foreground mb-4">Нам доверяют</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Качество нашей воды подтверждено не только сертификатами, но и отзывами сотен довольных клиентов.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-muted/30 rounded-3xl p-8 border border-border hover:border-primary/30 transition-colors"
            >
              <div className="flex gap-1 mb-6 text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-foreground/80 leading-relaxed mb-8 italic">
                "{item.text}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={item.avatar} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-foreground text-sm">{item.name}</h4>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partner Logos placeholder */}
        <div className="mt-20 pt-10 border-t border-border/50">
          <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-8">
            Наши партнеры
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Using text placeholders styled as logos for now */}
            <span className="font-display font-bold text-xl">Ritz Hotel</span>
            <span className="font-display font-bold text-xl">Grand Cafe</span>
            <span className="font-display font-bold text-xl">EcoMarket</span>
            <span className="font-display font-bold text-xl">FitLife Gym</span>
          </div>
        </div>
      </div>
    </section>
  );
}

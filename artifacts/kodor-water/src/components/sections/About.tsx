import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative blurry blob */}
      <div className="absolute top-1/2 -right-40 -translate-y-1/2 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex-1 space-y-8"
          >
            <div>
              <span className="text-secondary font-semibold tracking-wider uppercase text-sm mb-2 block">О происхождении</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight">
                Кодорское ущелье — <br />
                <span className="text-gradient">одно из самых чистых мест на планете</span>
              </h2>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              На высоте тысяч метров, вдали от цивилизации зарождается уникальная вода «Кодор». Проходя через многовековые скальные породы, она очищается и насыщается полезными минералами, обретая свой неповторимый мягкий вкус.
            </p>
            
            <ul className="space-y-4">
              {[
                "100% природная чистота без обратного осмоса",
                "Разливается непосредственно у источника",
                "Контроль качества на каждом этапе"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <CheckCircle2 size={14} strokeWidth={2.5} />
                  </div>
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Image / Decorative */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex-1 relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
              {/* landscape photography abstract styling */}
              <img 
                src={`${import.meta.env.BASE_URL}images/kodor-abstract.png`}
                alt="Абстрактная водная стихия" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-2xl">
                <p className="text-white font-medium text-lg leading-snug">
                  "Вода, сохранившая память гор и чистоту ледников."
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

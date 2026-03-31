import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import { useOrderDialog } from "@/context/OrderContext";
import { Button } from "@/components/ui/button";
import { Droplets, ArrowRight } from "lucide-react";

export function Calculator() {
  const { t } = useLang();
  const { openOrder } = useOrderDialog();
  const [weight, setWeight] = useState(70);
  const [activity, setActivity] = useState(0);

  const multipliers = [1.0, 1.2, 1.5];
  const norm = +(weight * 0.033 * multipliers[activity]).toFixed(1);
  const bottles = Math.ceil(norm / 0.5);

  return (
    <section id="calculator" className="py-24 bg-background relative border-t border-primary/5 transition-colors duration-500">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-3 block"
          >
            {t.calculator.badge}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
          >
            {t.calculator.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-foreground/40 max-w-lg mx-auto text-lg"
          >
            {t.calculator.subtitle}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-card rounded-[3rem] p-8 sm:p-12 border border-primary/5 shadow-xl relative overflow-hidden"
        >
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-sm font-bold text-foreground/60 tracking-wider uppercase">
                    {t.calculator.weightLabel}
                  </label>
                  <span className="text-3xl font-display font-bold text-primary">{weight} <span className="text-lg text-foreground/20">кг</span></span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={150}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full h-1.5 bg-primary/10 rounded-full appearance-none cursor-pointer accent-primary"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold text-foreground/60 tracking-wider uppercase">{t.calculator.activityLabel}</label>
                <div className="flex flex-wrap gap-3">
                  {t.calculator.activities.map((act, i) => (
                    <button
                      key={i}
                      onClick={() => setActivity(i)}
                      className={`px-8 py-4 rounded-2xl text-sm font-bold transition-all duration-300 ${activity === i
                        ? "bg-primary text-white shadow-[0_10px_20px_rgba(14,165,233,0.2)]"
                        : "bg-primary/5 text-foreground/40 hover:bg-primary/10 hover:text-primary"
                        }`}
                    >
                      {act}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-primary/[0.02] rounded-[2.5rem] p-10 border border-primary/5 flex flex-col items-center text-center shadow-inner">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 shadow-sm">
                <Droplets size={32} strokeWidth={1.5} />
              </div>
              <p className="text-foreground/40 font-bold uppercase tracking-widest text-xs mb-4">{t.calculator.resultLabel}</p>
              <div className="relative">
                <span className="text-8xl font-display font-black text-foreground leading-tight drop-shadow-sm">
                  {norm}
                </span>
                <span className="absolute -right-10 bottom-4 text-xl font-bold text-foreground/10 uppercase tracking-tighter">
                  Литров
                </span>
              </div>
              <p className="text-foreground/20 text-sm mt-4 font-medium italic">
                {bottles} бут. × 0.5л
              </p>

              <div className="w-full h-px bg-primary/5 my-8" />

              <Button
                onClick={() => openOrder()}
                className="w-full h-16 rounded-2xl bg-primary text-white hover:bg-secondary font-bold transition-all duration-500 group shadow-[0_20px_40px_rgba(14,165,233,0.2)]"
              >
                {t.calculator.orderBtn}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

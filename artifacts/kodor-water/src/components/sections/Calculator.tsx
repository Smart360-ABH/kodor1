import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import { useOrderDialog } from "@/context/OrderContext";
import { Button } from "@/components/ui/button";
import { Droplets } from "lucide-react";

export function Calculator() {
  const { t } = useLang();
  const { openOrder } = useOrderDialog();
  const [weight, setWeight] = useState(70);
  const [activity, setActivity] = useState(0);

  const multipliers = [1.0, 1.2, 1.5];
  const norm = +(weight * 0.033 * multipliers[activity]).toFixed(1);
  const bottles = Math.ceil(norm / 0.5);

  return (
    <section id="calculator" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold tracking-wider uppercase text-xs mb-2 block">{t.calculator.badge}</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-3">{t.calculator.title}</h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">{t.calculator.subtitle}</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-8">
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  {t.calculator.weightLabel}: <span className="text-primary">{weight} кг</span>
                </label>
                <input
                  type="range"
                  min={30}
                  max={150}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full h-2 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1.5">
                  <span>30 кг</span>
                  <span>150 кг</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground mb-3 block">{t.calculator.activityLabel}</label>
                <div className="flex flex-wrap gap-2">
                  {t.calculator.activities.map((act, i) => (
                    <button
                      key={i}
                      onClick={() => setActivity(i)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        activity === i
                          ? "bg-primary text-white shadow-md"
                          : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                      }`}
                    >
                      {act}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-center bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-7">
              <Droplets size={34} className="text-primary mx-auto mb-3" strokeWidth={1.5} />
              <p className="text-sm text-muted-foreground mb-2">{t.calculator.resultLabel}</p>
              <div className="text-6xl font-display font-bold text-primary mb-1">{norm}</div>
              <p className="text-muted-foreground text-sm mb-1">{t.calculator.resultUnit}</p>
              <p className="text-xs text-muted-foreground mb-5">≈ {bottles} бут. × 0.5л</p>
              <p className="text-xs text-secondary font-medium mb-5">{t.calculator.resultTip}</p>
              <Button onClick={() => openOrder()} className="w-full rounded-xl bg-primary text-white hover:bg-secondary">
                {t.calculator.orderBtn}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

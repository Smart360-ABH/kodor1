import { useState } from "react";
import { motion } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Droplet } from "lucide-react";

export function Calculator() {
  const [weight, setWeight] = useState<number>(70);
  const [activity, setActivity] = useState<number>(1.2);

  const calculateNorm = () => {
    return (weight * 0.033 * activity).toFixed(1);
  };

  return (
    <section id="calculator" className="py-24 relative bg-[#1C2B3A] overflow-hidden text-white">
      {/* background image for cinematic feel */}
      {/* nature lake landscape with dark overlay */}
      <img 
        src="https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=1920&q=80&fit=crop"
        alt="Mountain lake"
        className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-dark rounded-[2.5rem] p-8 md:p-12"
        >
          <div className="text-center mb-10">
            <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center text-secondary mx-auto mb-4">
              <Droplet size={24} fill="currentColor" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">
              Узнайте свою норму воды
            </h2>
            <p className="text-white/60">
              Ежедневное потребление чистой воды — залог здоровья и энергии.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-10">
              {/* Weight Slider */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-lg font-medium text-white/90">Ваш вес (кг)</Label>
                  <span className="text-2xl font-bold text-secondary">{weight} кг</span>
                </div>
                <Slider 
                  defaultValue={[70]} 
                  min={40} 
                  max={150} 
                  step={1}
                  onValueChange={(val) => setWeight(val[0])}
                  className="py-4"
                />
              </div>

              {/* Activity Level */}
              <div className="space-y-4">
                <Label className="text-lg font-medium text-white/90">Физическая активность</Label>
                <RadioGroup 
                  defaultValue="1.2" 
                  onValueChange={(val) => setActivity(parseFloat(val))}
                  className="grid grid-cols-1 gap-3"
                >
                  <div className="flex items-center space-x-3 bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                    <RadioGroupItem value="1.0" id="low" className="border-white text-secondary" />
                    <Label htmlFor="low" className="cursor-pointer flex-1 font-medium text-white/90">Низкая (сидячая работа)</Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                    <RadioGroupItem value="1.2" id="med" className="border-white text-secondary" />
                    <Label htmlFor="med" className="cursor-pointer flex-1 font-medium text-white/90">Средняя (тренировки 2-3 раза)</Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                    <RadioGroupItem value="1.5" id="high" className="border-white text-secondary" />
                    <Label htmlFor="high" className="cursor-pointer flex-1 font-medium text-white/90">Высокая (каждодневный спорт)</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            {/* Result Display */}
            <div className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/20 rounded-full blur-2xl" />
              <p className="text-white/80 font-medium text-lg mb-2">Ваша норма:</p>
              <div className="text-6xl md:text-7xl font-display font-bold text-white mb-2 drop-shadow-lg">
                {calculateNorm()}<span className="text-3xl ml-2 text-white/80">л</span>
              </div>
              <p className="text-white/90 font-medium mt-6 bg-black/20 py-2 px-4 rounded-full inline-block text-sm backdrop-blur-sm">
                ≈ {Math.round(parseFloat(calculateNorm()) / 0.25)} стаканов в день
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

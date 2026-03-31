import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { Info, Sparkles } from "lucide-react";

interface MineralPoint {
    id: string;
    x: number;
    y: number;
    key: "mg" | "ca" | "na" | "k" | "hco3";
}

const points: MineralPoint[] = [
    { id: "1", x: 45, y: 35, key: "mg" },
    { id: "2", x: 55, y: 45, key: "ca" },
    { id: "3", x: 40, y: 55, key: "na" },
    { id: "4", x: 60, y: 65, key: "k" },
    { id: "5", x: 50, y: 75, key: "hco3" },
];

export function WaterLabel() {
    const { t } = useLang();
    const [activePoint, setActivePoint] = useState<string | null>(null);

    return (
        <section className="py-24 bg-background overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-3 block"
                    >
                        {t.marketing.label.badge}
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
                    >
                        {t.marketing.label.title}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-foreground/40 max-w-2xl mx-auto text-lg"
                    >
                        {t.marketing.label.subtitle}
                    </motion.p>
                </div>

                <div className="relative flex justify-center items-center min-h-[600px]">
                    {/* Background Glow */}
                    <div className="absolute inset-0 flex justify-center items-center">
                        <div className="w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
                    </div>

                    <div className="relative w-full max-w-md aspect-[1/2] flex justify-center">
                        {/* The Bottle */}
                        <motion.img
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            src={`${import.meta.env.BASE_URL}images/bottle-15.png`}
                            className="h-full w-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-10"
                            alt="Kodor Bottle"
                        />

                        {/* Interactive Points */}
                        {points.map((point) => (
                            <div
                                key={point.id}
                                className="absolute z-20"
                                style={{ left: `${point.x}%`, top: `${point.y}%` }}
                            >
                                <div className="relative">
                                    <motion.button
                                        onMouseEnter={() => setActivePoint(point.id)}
                                        onMouseLeave={() => setActivePoint(null)}
                                        onClick={() => setActivePoint(activePoint === point.id ? null : point.id)}
                                        className="w-8 h-8 rounded-full bg-white/40 backdrop-blur-md border border-white/60 flex items-center justify-center text-primary shadow-lg hover:scale-125 transition-transform"
                                        animate={{
                                            boxShadow: activePoint === point.id
                                                ? "0 0 20px rgba(14, 165, 233, 0.4)"
                                                : "0 0 10px rgba(14, 165, 233, 0.1)"
                                        }}
                                    >
                                        <Sparkles size={14} className="animate-spin-slow" />
                                    </motion.button>

                                    <AnimatePresence>
                                        {activePoint === point.id && (
                                            <motion.div
                                                initial={{ opacity: 0, x: 20, scale: 0.9 }}
                                                animate={{ opacity: 1, x: 40, scale: 1 }}
                                                exit={{ opacity: 0, x: 20, scale: 0.9 }}
                                                className="absolute left-full top-1/2 -translate-y-1/2 ml-4 w-64 glass-card p-6 rounded-[1.5rem] border border-primary/10 shadow-2xl z-30 pointer-events-none"
                                            >
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                        <Info size={16} />
                                                    </div>
                                                    <span className="font-bold text-primary text-sm uppercase tracking-wider">
                                                        {t.marketing.label.minerals[point.key].name}
                                                    </span>
                                                </div>
                                                <div className="text-2xl font-display font-black text-foreground mb-2">
                                                    {t.marketing.label.minerals[point.key].value}
                                                </div>
                                                <p className="text-xs text-foreground/50 leading-relaxed font-medium">
                                                    {t.marketing.label.minerals[point.key].desc}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-20 left-10 w-24 h-24 bg-secondary/5 rounded-full blur-2xl" />
                    <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
                </div>
            </div>
        </section>
    );
}

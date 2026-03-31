import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrderDialog } from "@/context/OrderContext";
import { useLang } from "@/context/LanguageContext";
import { Link } from "wouter";

export function Hero() {
  const { openOrder } = useOrderDialog();
  const { t } = useLang();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-background select-none"
    >
      {/* Scenic static background in site style */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(14,165,233,0.16),transparent_45%),radial-gradient(circle_at_84%_24%,rgba(16,185,129,0.14),transparent_40%),radial-gradient(circle_at_50%_90%,rgba(59,130,246,0.12),transparent_48%),linear-gradient(180deg,#f8fcff_0%,#eef8ff_52%,#f7fbff_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.58)_0%,rgba(255,255,255,0.2)_35%,rgba(255,255,255,0.62)_100%)]" />
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-[110px]" />
        <div className="absolute top-28 right-0 h-80 w-80 rounded-full bg-secondary/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-blue/10 blur-[110px]" />
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-accent-green/5 rounded-full blur-[100px]" />

        {/* Large Side Text */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 rotate-90 origin-right pointer-events-none">
          <span className="text-[15rem] font-display font-black text-primary/[0.03] whitespace-nowrap leading-none tracking-tighter">
            KODOR PURE WATER
          </span>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* Left Content (Asymmetric 7/12) */}
          <motion.div
            style={{ opacity }}
            className="lg:col-span-1 border-l border-white/10 h-32 hidden lg:block"
          />
          <motion.div
            style={{ opacity }}
            className="lg:col-span-6 space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass border-white/10 text-accent-cyan text-xs font-bold tracking-[0.2em] uppercase"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
              </span>
              {t.hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-foreground leading-[0.9] tracking-tighter"
            >
              {t.hero.title1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent-blue to-secondary">
                {t.hero.title2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-foreground/60 max-w-lg leading-relaxed font-light"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-5 pt-4"
            >
              <Button
                onClick={() => openOrder()}
                className="w-full sm:w-auto h-16 px-10 rounded-2xl bg-primary text-white hover:bg-secondary transition-all duration-500 font-bold shadow-[0_20px_40px_rgba(14,165,233,0.2)] group"
              >
                {t.hero.cta1}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Button>
              <Link href="/about" className="w-full sm:w-auto text-foreground/50 hover:text-primary transition-colors font-medium flex items-center justify-center gap-2 group">
                {t.hero.cta2}
                <div className="w-8 h-px bg-primary/20 group-hover:w-12 transition-all duration-500" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Visual (Asymmetric 5/12) */}
          <div className="lg:col-span-5 relative h-[500px] lg:h-[700px] flex items-center justify-center">
            {/* Bottle 19L (Large Back) */}
            <motion.div
              style={{ y: y3 }}
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: [0, -2, 0] }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="absolute z-10 w-[60%] lg:w-[80%] rounded-[2.25rem] bg-white/30 border border-white/60 backdrop-blur-md p-3 shadow-[0_30px_80px_rgba(14,165,233,0.15)]"
            >
              <motion.img
                src={`${import.meta.env.BASE_URL}images/bottle-19.png`}
                alt="19L Bottle"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-full rounded-[1.8rem] grayscale-[0.08] hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>

            {/* Bottle 5L (Middle) */}
            <motion.div
              style={{ y: y1 }}
              initial={{ opacity: 0, x: 50, y: 50 }}
              animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute z-20 w-[45%] lg:w-[50%] right-[-10%] top-[40%] rounded-[2rem] bg-white/35 border border-white/65 backdrop-blur-md p-2.5 shadow-[0_24px_60px_rgba(56,189,248,0.18)]"
            >
              <motion.img
                src={`${import.meta.env.BASE_URL}images/bottle-5.png`}
                alt="5L Bottle"
                animate={{ rotate: [0, 1.2, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="w-full rounded-[1.6rem] contrast-[1.1]"
              />
            </motion.div>

            {/* Bottle 0.5L (Front) */}
            <motion.div
              style={{ y: y2 }}
              initial={{ opacity: 0, x: -50, scale: 0.5 }}
              animate={{ opacity: 1, x: 0, scale: [1, 1.04, 1] }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute z-30 w-[25%] lg:w-[30%] left-0 bottom-[10%] rounded-[1.75rem] bg-white/45 border border-white/70 backdrop-blur-md p-2 shadow-[0_20px_50px_rgba(16,185,129,0.2)]"
            >
              <motion.img
                src={`${import.meta.env.BASE_URL}images/bottle-05.png`}
                alt="0.5L Bottle"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-full rounded-[1.35rem] brightness-110"
              />
            </motion.div>

            {/* Glowing Ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/20 rounded-full pointer-events-none slide-in-from-bottom-10 animate-in duration-1000" />
          </div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-12 right-12 flex flex-col items-center gap-12"
      >
        <div className="h-24 w-px bg-gradient-to-b from-white/20 to-transparent relative">
          <motion.div
            animate={{ top: ["0%", "80%", "0%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_10px_#00D2FF]"
          />
        </div>
      </motion.div>
    </section>
  );
}

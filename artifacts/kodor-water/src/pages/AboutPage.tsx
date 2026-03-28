import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLang } from "@/context/LanguageContext";
import { CheckCircle2, Droplets, MountainSnow, Leaf, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrderDialog } from "@/context/OrderContext";

export default function AboutPage() {
  const { t } = useLang();
  const { openOrder } = useOrderDialog();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0D4F5C] via-[#113144] to-[#0A1628] text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="animate-bubble"
              style={{
                width: `${Math.random() * 30 + 8}px`,
                height: `${Math.random() * 30 + 8}px`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 8 + 8}s`,
                animationDelay: `${Math.random() * 5}s`,
                bottom: "-5%",
              }}
            />
          ))}
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white/80 text-xs font-medium tracking-wider uppercase mb-5 inline-block">
            {t.about.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-5 leading-tight">
            {t.about.title}<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-blue-200">
              {t.about.titleHighlight}
            </span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">{t.about.text}</p>
        </div>
      </section>

      <main className="flex-grow">
        {/* Story */}
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="absolute top-1/2 -right-40 -translate-y-1/2 w-80 h-80 bg-secondary/8 rounded-full blur-[100px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="flex-1 space-y-6"
              >
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground leading-tight">
                  {t.about.title}<br />
                  <span className="text-gradient">{t.about.titleHighlight}</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">{t.about.text}</p>
                <p className="text-muted-foreground leading-relaxed">
                  Кодорское ущелье расположено в восточной части Абхазии. Здесь, вдали от промышленных зон и загрязнений, на глубине 200 метров залегают чистейшие артезианские воды. Горные породы выступают природным фильтром, обогащая воду ценными минералами.
                </p>
                <ul className="space-y-3">
                  {t.about.facts.map((fact, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <CheckCircle2 size={14} strokeWidth={2.5} />
                      </div>
                      <span className="text-foreground font-medium text-sm">{fact}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.93 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="flex-1 w-full"
              >
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-square max-w-lg mx-auto">
                  <img
                    src={`${import.meta.env.BASE_URL}images/kodor-abstract.png`}
                    alt="Кодорское ущелье"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 glass p-5 rounded-xl">
                    <p className="text-white font-medium text-sm leading-snug">"{t.about.quote}"</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features deep dive */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-secondary font-semibold tracking-wider uppercase text-xs mb-2 block">{t.features.label}</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">{t.features.title}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { Icon: Droplets, ...t.features.items[0] },
                { Icon: MountainSnow, ...t.features.items[1] },
                { Icon: Leaf, ...t.features.items[2] },
              ].map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-7 border border-border/50 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-5 text-primary">
                    <f.Icon size={22} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-display font-bold text-foreground mb-2">{f.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certs */}
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-secondary font-semibold tracking-wider uppercase text-xs mb-2 block">{t.trust.badge}</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">{t.trust.title}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {t.trust.certs.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-muted/30 rounded-2xl p-6 border border-border/50 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Award size={22} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-foreground">{cert.title}</h4>
                    <p className="text-xs text-muted-foreground">{cert.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-br from-primary to-[#0A1628] text-white text-center">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-3xl font-display font-bold mb-4">{t.hero.cta1}</h2>
            <p className="text-white/70 mb-8">{t.hero.subtitle}</p>
            <Button onClick={() => openOrder()} size="lg" className="rounded-full bg-white text-primary hover:bg-blue-50 px-10 text-base">
              {t.nav.order}
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

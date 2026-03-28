import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function About() {
  const { t } = useLang();

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 -right-40 -translate-y-1/2 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-80px" }}
            className="flex-1 space-y-6"
          >
            <div>
              <span className="text-secondary font-semibold tracking-wider uppercase text-xs mb-2 block">{t.about.badge}</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-foreground leading-tight">
                {t.about.title}<br />
                <span className="text-gradient">{t.about.titleHighlight}</span>
              </h2>
            </div>
            <p className="text-base text-muted-foreground leading-relaxed">{t.about.text}</p>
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
            <div>
              <Button asChild variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white">
                <Link href="/about">{t.about.readMore}</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-80px" }}
            className="flex-1 w-full"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-square max-w-lg mx-auto">
              <img
                src={`${import.meta.env.BASE_URL}images/kodor-abstract.png`}
                alt="Абстрактная водная стихия"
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
  );
}

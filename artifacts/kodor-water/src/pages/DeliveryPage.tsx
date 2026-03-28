import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLang } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Clock, MessageCircle, Send, Truck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DeliveryPage() {
  const { t } = useLang();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    toast({ title: t.order.successTitle, description: t.order.successText });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#0D4F5C] via-[#113144] to-[#0A1628] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/10 text-white/80 text-xs font-medium tracking-wider uppercase mb-5 inline-block">
            {t.delivery.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4">{t.delivery.title}</h1>
          <p className="text-white/70">{t.delivery.subtitle}</p>
        </div>
      </section>

      <main className="flex-grow">
        {/* Zones */}
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-10 text-center">{t.delivery.howTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
              {t.delivery.zones.map((zone, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="bg-muted/30 rounded-2xl p-5 border border-border/50 flex items-center gap-4"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${zone.free ? "bg-green-100 text-green-600" : "bg-orange-100 text-orange-600"}`}>
                    <Truck size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-foreground truncate">{zone.city}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${zone.free ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                        {zone.free ? t.delivery.freeLabel : t.delivery.paidLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                      <Clock size={12} />
                      <span>{zone.time}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Steps */}
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-10 text-center">{t.delivery.howTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.delivery.steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  viewport={{ once: true }}
                  className="relative bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-6 border border-primary/10"
                >
                  <div className="text-4xl font-display font-bold text-primary/20 mb-3">{step.num}</div>
                  <h3 className="text-lg font-display font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                  {i < t.delivery.steps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/20" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Order Form */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-border/40">
              {/* Left */}
              <div className="lg:w-2/5 bg-gradient-to-br from-primary to-[#0A1628] p-8 sm:p-10 text-white">
                <h2 className="text-2xl font-display font-bold mb-4">{t.delivery.formTitle}</h2>
                <p className="text-white/70 text-sm mb-8">{t.delivery.subtitle}</p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white/80">Бесплатная доставка 19л от 5 бутылей</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white/80">Ежедневная доставка по Абхазии</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white/80">Перезвоним в течение 30 минут</span>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/10">
                  <p className="text-xs text-white/50 mb-3">{t.delivery.orContact}</p>
                  <div className="flex gap-3">
                    <a href="https://wa.me/79409990000" target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-500 hover:bg-green-600 transition-colors text-sm font-semibold">
                      <MessageCircle size={15} />
                      {t.delivery.whatsapp}
                    </a>
                    <a href="https://t.me/kodorwater" target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 transition-colors text-sm font-semibold">
                      <Send size={15} />
                      {t.delivery.telegram}
                    </a>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:w-3/5 p-8 sm:p-10">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-sm">{t.delivery.namePlaceholder}</Label>
                      <Input required placeholder={t.delivery.namePlaceholder} className="bg-muted/50 border-transparent focus:bg-white h-11 rounded-xl" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm">{t.delivery.phonePlaceholder}</Label>
                      <Input required placeholder={t.delivery.phonePlaceholder} className="bg-muted/50 border-transparent focus:bg-white h-11 rounded-xl" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm">{t.delivery.addressPlaceholder}</Label>
                    <Input required placeholder={t.delivery.addressPlaceholder} className="bg-muted/50 border-transparent focus:bg-white h-11 rounded-xl" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm">{t.delivery.messagePlaceholder}</Label>
                    <Textarea placeholder={t.delivery.messagePlaceholder} className="bg-muted/50 border-transparent focus:bg-white min-h-[100px] rounded-xl resize-none" />
                  </div>
                  <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl bg-primary hover:bg-secondary font-semibold shadow-lg shadow-primary/20">
                    {loading ? "..." : t.delivery.submitBtn}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

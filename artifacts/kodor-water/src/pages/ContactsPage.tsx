import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLang } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ContactsPage() {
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

  const contactItems = [
    { Icon: MapPin, label: t.contacts.address, href: null },
    { Icon: Phone, label: t.contacts.phone, href: `tel:${t.contacts.phone}` },
    { Icon: Mail, label: t.contacts.email, href: `mailto:${t.contacts.email}` },
    { Icon: Clock, label: t.contacts.workHours, href: null },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#0D4F5C] via-[#113144] to-[#0A1628] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/10 text-white/80 text-xs font-medium tracking-wider uppercase mb-5 inline-block">
            {t.contacts.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4">{t.contacts.title}</h1>
          <p className="text-white/70">{t.contacts.subtitle}</p>
        </div>
      </section>

      <main className="flex-grow">
        {/* Contact Info + Form */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
              {/* Info */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-6">{t.contacts.title}</h2>
                  <div className="space-y-4">
                    {contactItems.map(({ Icon, label, href }, i) => (
                      <div key={i} className="flex items-start gap-4 p-4 bg-muted/30 rounded-xl border border-border/40">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                          <Icon size={18} strokeWidth={1.5} />
                        </div>
                        {href ? (
                          <a href={href} className="text-sm text-foreground hover:text-primary transition-colors leading-relaxed mt-0.5">{label}</a>
                        ) : (
                          <span className="text-sm text-foreground leading-relaxed mt-0.5">{label}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Messenger buttons */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-4">{t.delivery.orContact}</p>
                  <div className="flex gap-3">
                    <a href="https://wa.me/79409990000" target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500 hover:bg-green-600 transition-colors text-sm font-semibold text-white">
                      <MessageCircle size={16} />
                      {t.delivery.whatsapp}
                    </a>
                    <a href="https://t.me/kodorwater" target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition-colors text-sm font-semibold text-white">
                      <Send size={16} />
                      {t.delivery.telegram}
                    </a>
                  </div>
                </div>

                {/* Distributor */}
                <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-6 border border-primary/10">
                  <h3 className="font-display font-bold text-foreground mb-2">{t.contacts.distributorTitle}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t.contacts.distributorText}</p>
                </div>
              </motion.div>

              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-6">{t.contacts.formTitle}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-sm">{t.contacts.namePlaceholder}</Label>
                      <Input required placeholder={t.contacts.namePlaceholder} className="bg-muted/50 border-transparent focus:bg-white h-11 rounded-xl" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm">Email</Label>
                      <Input required type="email" placeholder={t.contacts.emailPlaceholder} className="bg-muted/50 border-transparent focus:bg-white h-11 rounded-xl" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm">{t.contacts.messagePlaceholder}</Label>
                    <Textarea required placeholder={t.contacts.messagePlaceholder} className="bg-muted/50 border-transparent focus:bg-white min-h-[150px] rounded-xl resize-none" />
                  </div>
                  <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl bg-primary hover:bg-secondary font-semibold shadow-lg shadow-primary/20">
                    {loading ? "..." : t.contacts.submitBtn}
                  </Button>
                </form>

                {/* Map placeholder */}
                <div className="mt-6 rounded-2xl overflow-hidden border border-border/40 h-52 bg-muted/30 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={32} className="text-primary/40 mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">{t.contacts.mapTitle}</p>
                    <a
                      href="https://maps.google.com/?q=Сухум,Абхазия"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline mt-1 block"
                    >
                      Google Maps →
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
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
    <section id="contact" className="py-20 bg-muted/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-border/40">
          {/* Info */}
          <div className="lg:w-2/5 bg-gradient-to-br from-primary to-[#0A1628] p-8 sm:p-12 text-white flex flex-col justify-between">
            <div>
              <span className="text-white/60 font-semibold tracking-wider uppercase text-xs mb-2 block">{t.contacts.badge}</span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">{t.contacts.distributorTitle}</h2>
              <p className="text-white/75 leading-relaxed mb-8 text-sm">{t.contacts.distributorText}</p>
            </div>
            <div className="space-y-3">
              <div className="p-4 glass-dark rounded-xl flex items-center gap-3">
                <Phone size={16} className="text-secondary flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-white/50 uppercase tracking-wider">{t.footer.contacts}</p>
                  <p className="font-medium text-sm">{t.contacts.phone}</p>
                </div>
              </div>
              <div className="p-4 glass-dark rounded-xl flex items-center gap-3">
                <Mail size={16} className="text-secondary flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-white/50 uppercase tracking-wider">Email</p>
                  <p className="font-medium text-sm">{t.contacts.email}</p>
                </div>
              </div>
              <div className="p-4 glass-dark rounded-xl flex items-center gap-3">
                <MapPin size={16} className="text-secondary flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-white/50 uppercase tracking-wider">{t.contacts.badge}</p>
                  <p className="font-medium text-xs leading-snug">{t.contacts.address}</p>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <a
                  href="https://wa.me/79409990000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-500 hover:bg-green-600 transition-colors text-sm font-semibold"
                >
                  <MessageCircle size={16} />
                  {t.delivery.whatsapp}
                </a>
                <a
                  href="https://t.me/kodorwater"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 transition-colors text-sm font-semibold"
                >
                  <Send size={16} />
                  {t.delivery.telegram}
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-3/5 p-8 sm:p-12">
            <h3 className="text-xl font-display font-bold text-foreground mb-6">{t.contacts.formTitle}</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                <Textarea required placeholder={t.contacts.messagePlaceholder} className="bg-muted/50 border-transparent focus:bg-white min-h-[120px] rounded-xl resize-none" />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl text-base font-semibold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
              >
                {loading ? "..." : t.contacts.submitBtn}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

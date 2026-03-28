import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLang } from "@/context/LanguageContext";
import { useOrderDialog } from "@/context/OrderContext";
import { Button } from "@/components/ui/button";
import { ShoppingBag, CheckCircle2 } from "lucide-react";

export default function ProductsPage() {
  const { t } = useLang();
  const { openOrder } = useOrderDialog();

  const perks = [
    "100% природный состав",
    "Без консервантов и добавок",
    "Строгий контроль качества",
    "Экологичная упаковка",
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#0D4F5C] via-[#113144] to-[#0A1628] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/10 text-white/80 text-xs font-medium tracking-wider uppercase mb-5 inline-block">
            {t.catalog.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4">{t.catalog.title}</h1>
          <p className="text-white/70">{t.catalog.subtitle}</p>
        </div>
      </section>

      <main className="flex-grow">
        {/* Products Grid */}
        <section className="py-20 bg-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.catalog.products.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-5 shadow-md shadow-black/5 hover:shadow-xl transition-all duration-300 group border border-border/50 flex flex-col"
                >
                  <div className="relative h-60 mb-5 rounded-xl bg-gradient-to-b from-muted/50 to-muted/10 overflow-hidden flex items-center justify-center p-3">
                    <img
                      src={`${import.meta.env.BASE_URL}${product.image}`}
                      alt={product.name}
                      className="max-h-full w-auto object-contain group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur px-2.5 py-0.5 rounded-full text-xs font-bold text-primary shadow">
                      {product.volume}
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-base font-bold font-display text-foreground">{product.name}</h3>
                    <p className="text-xs font-medium text-secondary mb-1.5">{product.packaging}</p>
                    <p className="text-muted-foreground text-xs flex-1 mb-4 leading-relaxed">{product.description}</p>
                    <Button
                      onClick={() => openOrder(`${product.name} (${product.volume})`)}
                      className="w-full rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors text-sm"
                    >
                      <ShoppingBag size={15} className="mr-2" />
                      {t.catalog.orderBtn}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Kodor */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl font-display font-bold text-foreground mb-10">{t.features.title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {perks.map((perk, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-muted/30 rounded-xl border border-border/40 text-left">
                  <CheckCircle2 size={18} className="text-primary flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bulk CTA */}
        <section className="py-16 bg-gradient-to-br from-primary to-[#0A1628] text-white text-center">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">{t.contacts.distributorTitle}</h2>
            <p className="text-white/70 mb-8 text-sm">{t.contacts.distributorText}</p>
            <Button onClick={() => openOrder()} size="lg" className="rounded-full bg-white text-primary hover:bg-blue-50 px-10">
              {t.nav.order}
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

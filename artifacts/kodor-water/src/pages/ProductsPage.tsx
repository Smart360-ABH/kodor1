import { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { useLang } from "@/context/LanguageContext";
import { useOrderDialog } from "@/context/OrderContext";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { ProductFlipCard } from "@/components/sections/ProductFlipCard";

export default function ProductsPage() {
  const { t, lang } = useLang();
  const { openOrder } = useOrderDialog();
  const [flippedId, setFlippedId] = useState<string | null>(null);

  const perks = [
    "100% природный состав",
    "Без консервантов и добавок",
    "Строгий контроль качества",
    "Экологичная упаковка",
  ];

  const hints =
    lang === "ru"
      ? {
          front: "Нажмите на карточку — характеристики с обратной стороны",
          tech: "Техническая информация",
          back: "Назад",
          volume: "Объём",
          packaging: "Упаковка",
          price: "Стоимость",
          deliveryPrefix: "Доставка: ",
        }
      : {
          front: "Акарточка аҿы иақәӡа — иҭагыла",
          tech: "Атехникатә дыррақәа",
          back: "Ахьҭра",
          volume: "Ашәага",
          packaging: "Аупаковка",
          price: "Ахә",
          deliveryPrefix: "Аиасра: ",
        };

  return (
    <div className="flex flex-col min-h-screen">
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
        <section className="py-20 bg-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.catalog.products.map((product, idx) => (
                <ProductFlipCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  variant="page"
                  animationIndex={idx}
                  className=""
                  isFlipped={flippedId === product.id}
                  onFlip={() => setFlippedId(product.id)}
                  onUnflip={() => setFlippedId(null)}
                  onOrder={() => openOrder(`${product.name} (${product.volume})`)}
                  orderBtnLabel={t.catalog.orderBtn}
                  hintFront={hints.front}
                  hintTech={hints.tech}
                  hintBack={hints.back}
                  hintVolume={hints.volume}
                  hintPackaging={hints.packaging}
                  hintPrice={hints.price}
                  hintDeliveryPrefix={hints.deliveryPrefix}
                />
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
            <Button onClick={() => openOrder()} size="lg" className="rounded-full bg-white text-primary hover:bg-blue-50 px-10" data-clickable>
              {t.nav.order}
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

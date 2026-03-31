import { useState } from "react";
import { motion } from "framer-motion";
import { useOrderDialog } from "@/context/OrderContext";
import { useLang } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { ProductFlipCard } from "@/components/sections/ProductFlipCard";

interface CatalogProps {
  limit?: number;
  showViewAll?: boolean;
}

export function Catalog({ limit, showViewAll = true }: CatalogProps) {
  const { openOrder } = useOrderDialog();
  const { t, lang } = useLang();
  const [flippedId, setFlippedId] = useState<string | null>(null);

  const products = limit ? t.catalog.products.slice(0, limit) : t.catalog.products;

  const getGridClasses = (volume: string) => {
    if (volume.includes("19")) return "md:col-span-2 md:row-span-2 min-h-[500px] md:min-h-0";
    if (volume.includes("5")) return "md:col-span-2 min-h-[420px] md:min-h-0";
    return "min-h-[420px] md:min-h-0";
  };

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
    <section id="catalog" className="py-24 bg-background overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-3 block"
            >
              {t.catalog.badge}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold text-foreground mb-4 leading-none"
            >
              {t.catalog.title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-foreground/60 text-lg"
            >
              {t.catalog.subtitle}
            </motion.p>
          </div>
          {showViewAll && (
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
              <Button asChild variant="link" className="text-primary hover:text-secondary group p-0 text-lg font-bold">
                <Link href="/products" className="flex items-center gap-2 transition-colors" data-clickable>
                  {t.catalog.viewAll}
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-fr">
          {products.map((product, idx) => (
            <ProductFlipCard
              key={product.id}
              product={product}
              lang={lang}
              variant="catalog"
              className={getGridClasses(product.volume)}
              animationIndex={idx}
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
  );
}

import { motion } from "framer-motion";
import { useOrderDialog } from "@/context/OrderContext";
import { useLang } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface CatalogProps {
  limit?: number;
  showViewAll?: boolean;
}

export function Catalog({ limit, showViewAll = true }: CatalogProps) {
  const { openOrder } = useOrderDialog();
  const { t } = useLang();

  const products = limit ? t.catalog.products.slice(0, limit) : t.catalog.products;

  return (
    <section id="catalog" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-secondary font-semibold tracking-wider uppercase text-xs mb-2 block">{t.catalog.badge}</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-foreground mb-4">{t.catalog.title}</h2>
          <p className="text-muted-foreground">{t.catalog.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white rounded-2xl p-5 shadow-md shadow-black/5 hover:shadow-xl transition-all duration-300 group border border-border/50 flex flex-col"
            >
              <div className="relative h-52 mb-5 rounded-xl bg-gradient-to-b from-muted/50 to-muted/10 overflow-hidden flex items-center justify-center p-3">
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

        {showViewAll && (
          <div className="text-center mt-10">
            <Button asChild variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white gap-2">
              <Link href="/products">
                {t.catalog.viewAll}
                <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

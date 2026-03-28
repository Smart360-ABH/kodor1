import { motion } from "framer-motion";
import { useOrderDialog } from "@/context/OrderContext";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";

const products = [
  {
    id: "05l",
    name: "КОДОР Премиум",
    volume: "0.5 л",
    packaging: "Стекло",
    image: "images/bottle-05.png",
    description: "Идеальный формат для ресторанов и деловых встреч."
  },
  {
    id: "15l",
    name: "КОДОР Актив",
    volume: "1.5 л",
    packaging: "ПЭТ",
    image: "images/bottle-15.png",
    description: "Удобный объем для ежедневного поддержания баланса."
  },
  {
    id: "5l",
    name: "КОДОР Семья",
    volume: "5 л",
    packaging: "ПЭТ",
    image: "images/bottle-5.png",
    description: "Оптимально для домашнего использования и приготовления еды."
  },
  {
    id: "19l",
    name: "КОДОР Офис",
    volume: "19 л",
    packaging: "Поликарбонат",
    image: "images/bottle-19.png",
    description: "Формат для кулеров в дом и офис. Бесплатная доставка."
  }
];

export function Catalog() {
  const { openOrder } = useOrderDialog();

  return (
    <section id="catalog" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-secondary font-semibold tracking-wider uppercase text-sm mb-2 block">Ассортимент</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Формат для любых задач
          </h2>
          <p className="text-muted-foreground text-lg">
            Мы предлагаем воду в разных объемах, чтобы горная свежесть была с вами повсюду.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white rounded-3xl p-6 shadow-lg shadow-black/5 hover:shadow-xl transition-all duration-300 group border border-border/50 flex flex-col"
            >
              <div className="relative h-64 mb-6 rounded-2xl bg-gradient-to-b from-muted/50 to-muted/10 overflow-hidden flex items-center justify-center p-4">
                <img 
                  src={`${import.meta.env.BASE_URL}${product.image}`}
                  alt={product.name}
                  className="max-h-full w-auto object-contain group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-primary">
                  {product.volume}
                </div>
              </div>
              
              <div className="flex-1 flex flex-col">
                <h3 className="text-xl font-bold font-display text-foreground">{product.name}</h3>
                <p className="text-sm font-medium text-secondary mb-2">{product.packaging}</p>
                <p className="text-muted-foreground text-sm flex-1 mb-6">
                  {product.description}
                </p>
                
                <Button 
                  onClick={() => openOrder(`${product.name} (${product.volume})`)}
                  className="w-full rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors group-hover:shadow-md"
                >
                  <ShoppingBag size={18} className="mr-2" />
                  Заказать
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

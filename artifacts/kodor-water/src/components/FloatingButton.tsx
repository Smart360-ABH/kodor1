import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useOrderDialog } from "@/context/OrderContext";

export function FloatingButton() {
  const [isVisible, setIsVisible] = useState(false);
  const { openOrder } = useOrderDialog();

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past hero section (approx 500px)
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 50 }}
          onClick={() => openOrder()}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-tr from-primary to-secondary text-white p-4 rounded-full shadow-[0_8px_30px_rgba(26,140,161,0.4)] hover:shadow-[0_8px_40px_rgba(26,140,161,0.6)] transition-all hover:-translate-y-1 group flex items-center gap-3 pr-6"
        >
          <ShoppingCart size={24} />
          <span className="font-semibold hidden sm:block">Заказать</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

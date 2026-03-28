import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useOrderDialog } from "@/context/OrderContext";
import { useLang } from "@/context/LanguageContext";

export function FloatingButton() {
  const [isVisible, setIsVisible] = useState(false);
  const { openOrder } = useOrderDialog();
  const { t } = useLang();

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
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
          className="fixed bottom-5 right-5 z-40 bg-gradient-to-tr from-primary to-secondary text-white px-5 py-3 rounded-full shadow-[0_8px_30px_rgba(26,140,161,0.4)] hover:shadow-[0_8px_40px_rgba(26,140,161,0.6)] transition-all hover:-translate-y-1 flex items-center gap-2.5"
        >
          <ShoppingCart size={20} />
          <span className="font-semibold text-sm hidden sm:block">{t.floating}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Droplets, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrderDialog } from "@/context/OrderContext";
import { useLang } from "@/context/LanguageContext";
import { useLocation, Link } from "wouter";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openOrder } = useOrderDialog();
  const { t, lang, setLang } = useLang();
  const [location] = useLocation();

  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: t.nav.home, href: "/" },
    { name: t.nav.about, href: "/about" },
    { name: t.nav.products, href: "/products" },
    { name: t.nav.delivery, href: "/delivery" },
    { name: t.nav.contacts, href: "/contacts" },
  ];

  const transparent = isHome && !isScrolled && !isMobileMenuOpen;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        transparent ? "bg-transparent py-5" : "glass py-3 shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Droplets size={18} strokeWidth={2.5} />
            </div>
            <span className={`font-display font-bold text-xl tracking-widest ${transparent ? "text-white" : "text-foreground"}`}>
              КОДОР
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const active = location === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative group ${
                    transparent
                      ? active ? "text-white" : "text-white/80 hover:text-white"
                      : active ? "text-primary" : "text-foreground/70 hover:text-primary"
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-secondary transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
                </Link>
              );
            })}
          </nav>

          {/* Right Side: Lang + CTA */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === "ru" ? "ab" : "ru")}
              className={`flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-full border transition-all duration-200 ${
                transparent
                  ? "border-white/30 text-white/90 hover:bg-white/10"
                  : "border-border text-foreground/70 hover:border-primary hover:text-primary"
              }`}
              title="Сменить язык / Абылкааит абызшәа"
            >
              <Globe size={14} />
              {lang === "ru" ? "АБ" : "РУ"}
            </button>

            <Button
              onClick={() => openOrder()}
              className="bg-primary hover:bg-secondary text-primary-foreground rounded-full px-5 py-5 text-sm font-semibold shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              {t.nav.order}
            </Button>
          </div>

          {/* Mobile: lang + burger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setLang(lang === "ru" ? "ab" : "ru")}
              className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border transition-colors ${
                transparent
                  ? "border-white/30 text-white/90"
                  : "border-border text-foreground/70"
              }`}
            >
              {lang === "ru" ? "АБ" : "РУ"}
            </button>
            <button
              className="p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Меню"
            >
              {isMobileMenuOpen ? (
                <X className={transparent ? "text-white" : "text-foreground"} size={22} />
              ) : (
                <Menu className={transparent ? "text-white" : "text-foreground"} size={22} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-background border-t border-border shadow-xl overflow-hidden"
          >
            <div className="flex flex-col px-4 pt-4 pb-6 gap-1">
              {navLinks.map((link) => {
                const active = location === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-base font-medium py-3 px-3 rounded-xl transition-colors ${
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/80 hover:bg-muted"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Button
                onClick={() => {
                  openOrder();
                  setIsMobileMenuOpen(false);
                }}
                className="mt-3 w-full rounded-xl bg-primary text-white py-6 text-base"
              >
                {t.nav.order}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

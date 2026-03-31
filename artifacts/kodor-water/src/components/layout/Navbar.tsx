import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Info,
  Droplets,
  Truck,
  Phone,
  Globe,
  Plus,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrderDialog } from "@/context/OrderContext";
import { useLang } from "@/context/LanguageContext";
import { useLocation, Link } from "wouter";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function Navbar() {
  const { openOrder } = useOrderDialog();
  const { t, lang, setLang } = useLang();
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 120 && currentY > lastScrollY.current) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: "/", icon: Home },
    { name: t.nav.about, href: "/about", icon: Info },
    { name: t.nav.products, href: "/products", icon: Droplets },
    { name: t.nav.delivery, href: "/delivery", icon: Truck },
    { name: t.nav.contacts, href: "/contacts", icon: Phone },
  ];

  return (
    <>
      {/* Top Interactive Panel */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: isHidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 h-20 z-50 border-b border-white/20 glass-light backdrop-blur-xl shadow-[0_8px_30px_rgba(14,165,233,0.08)]"
      >
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary via-accent-cyan to-secondary flex items-center justify-center text-white shadow-[0_10px_25px_rgba(14,165,233,0.3)] group-hover:rotate-12 transition-transform duration-500">
              <Droplets size={22} strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-foreground">КОДОР</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-2">
            <TooltipProvider delayDuration={0}>
              {navLinks.map((link) => {
                const active = location === link.href;
                const Icon = link.icon;
                return (
                  <Tooltip key={link.href}>
                    <TooltipTrigger asChild>
                      <Link
                        href={link.href}
                        className={`relative h-11 px-4 rounded-xl inline-flex items-center gap-2 transition-all duration-300 ${active
                          ? "bg-primary text-white shadow-[0_10px_25px_rgba(14,165,233,0.35)]"
                          : "text-foreground/60 hover:text-primary hover:bg-primary/5"
                          }`}
                      >
                        <Icon size={17} strokeWidth={active ? 2.4 : 2} />
                        <span className="text-sm font-semibold">{link.name}</span>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom" className="bg-primary border-none text-white font-medium">
                      {link.name}
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </TooltipProvider>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "ru" ? "ab" : "ru")}
              className="w-10 h-10 rounded-xl border border-black/5 flex items-center justify-center text-[10px] font-bold text-foreground/50 hover:text-primary hover:border-primary/30 transition-all active:scale-95"
            >
              {lang === "ru" ? "АБ" : "РУ"}
            </button>
            <Button
              onClick={() => openOrder()}
              className="hidden md:inline-flex h-11 rounded-xl bg-secondary hover:bg-accent-green text-white px-5 font-semibold"
            >
              {t.nav.order}
            </Button>
            <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="lg:hidden text-foreground">
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl flex flex-col p-8 pt-24"
          >
            <div className="flex justify-between items-center mb-12">
              <Droplets className="text-primary" size={32} />
              <button onClick={() => setIsMobileOpen(false)} className="p-2 bg-muted rounded-full">
                <X size={24} />
              </button>
            </div>

            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = location === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={`flex items-center gap-4 p-4 rounded-2xl text-lg font-medium transition-all ${active ? "bg-primary text-white" : "text-foreground/70 hover:bg-primary/5"
                      }`}
                  >
                    <Icon size={24} />
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto">
              <Button
                onClick={() => {
                  openOrder();
                  setIsMobileOpen(false);
                }}
                className="w-full py-8 rounded-2xl text-xl bg-accent-orange text-white"
              >
                {t.nav.order}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

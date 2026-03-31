import { type KeyboardEvent, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import type { Lang } from "@/i18n/translations";
import { getProductCardDetails } from "@/lib/productCardDetails";

export interface ProductFlipCardProduct {
  id: string;
  name: string;
  volume: string;
  packaging: string;
  image: string;
  description: string;
}

interface ProductFlipCardProps {
  product: ProductFlipCardProduct;
  lang: Lang;
  isFlipped: boolean;
  onFlip: () => void;
  onUnflip: () => void;
  onOrder: () => void;
  orderBtnLabel: string;
  hintFront: string;
  hintTech: string;
  hintBack: string;
  hintVolume: string;
  hintPackaging: string;
  hintPrice: string;
  hintDeliveryPrefix: string;
  className?: string;
  animationIndex?: number;
  /** визуальный вариант: главная (bento) или страница ассортимента */
  variant?: "catalog" | "page";
}

export function ProductFlipCard({
  product,
  lang,
  isFlipped,
  onFlip,
  onUnflip,
  onOrder,
  orderBtnLabel,
  hintFront,
  hintTech,
  hintBack,
  hintVolume,
  hintPackaging,
  hintPrice,
  hintDeliveryPrefix,
  className = "",
  animationIndex = 0,
  variant = "catalog",
}: ProductFlipCardProps) {
  const isLarge = product.volume.includes("19");
  const details = getProductCardDetails(lang, product.id);

  const handleCardFrontClick = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    onFlip();
  };

  const handleCardBackClick = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    onUnflip();
  };

  const isPage = variant === "page";
  const frontRounded = isPage ? "rounded-2xl" : "rounded-[2.5rem]";
  const backRounded = isPage ? "rounded-2xl" : "rounded-[2.5rem]";
  const padding = isPage ? "p-6" : "p-8";
  const titleLarge = isPage
    ? isLarge
      ? "text-2xl md:text-4xl"
      : "text-lg md:text-xl"
    : isLarge
      ? "text-3xl md:text-5xl"
      : "text-xl md:text-2xl";
  const titleBack = isPage
    ? isLarge
      ? "text-xl md:text-2xl"
      : "text-lg"
    : isLarge
      ? "text-2xl md:text-3xl"
      : "text-xl";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: animationIndex * 0.1 }}
      viewport={{ once: true, margin: "-100px" }}
      className={`relative [perspective:1800px] ${className}`}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? -180 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`relative h-full w-full [transform-style:preserve-3d] ${isPage ? "min-h-[420px]" : "min-h-[400px]"}`}
      >
        <div
          role="button"
          tabIndex={0}
          onClick={handleCardFrontClick}
          onKeyDown={(e: KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onFlip();
            }
          }}
          className={`group absolute inset-0 overflow-hidden ${frontRounded} ${
            isPage
              ? "bg-white border border-border/50 shadow-md shadow-black/5 hover:shadow-xl"
              : "glass border border-primary/5"
          } ${padding} flex flex-col justify-between transition-all duration-500 hover:border-primary/20 hover:shadow-[0_30px_60px_rgba(0,0,0,0.05)] [backface-visibility:hidden] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
            isFlipped ? "pointer-events-none" : ""
          }`}
        >
          {!isPage && (
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-700" />
          )}

          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <span className="text-foreground/30 font-bold text-sm tracking-widest uppercase">{product.volume}</span>
              <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                <ShoppingBag size={18} />
              </div>
            </div>
            <h3 className={`font-display font-bold text-foreground mb-2 leading-tight ${titleLarge}`}>{product.name}</h3>
            <p className="text-foreground/40 text-sm font-medium mb-4">{product.packaging}</p>
          </div>

          <div
            className={`relative flex-1 flex items-center justify-center min-h-[120px] ${isLarge && !isPage ? "md:min-h-[240px]" : isLarge && isPage ? "min-h-[200px]" : ""} my-2`}
          >
            <motion.img
              src={`${import.meta.env.BASE_URL}${product.image}`}
              alt={product.name}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`h-full max-h-[280px] w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.12)] pointer-events-none ${isPage ? "max-h-[220px]" : ""}`}
            />
          </div>

          <div className="relative z-10 flex flex-col gap-4">
            {isLarge && (
              <p className="text-foreground/50 text-sm max-w-xs line-clamp-3">{product.description}</p>
            )}
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-primary/70 font-semibold leading-snug">{hintFront}</p>
            <Button
              type="button"
              data-clickable
              onClick={(e) => {
                e.stopPropagation();
                onOrder();
              }}
              className={`rounded-2xl font-bold transition-all duration-300 ${
                isLarge
                  ? "bg-primary text-white hover:bg-secondary h-14 text-lg shadow-lg"
                  : "bg-primary/5 text-primary hover:bg-primary hover:text-white h-12 text-sm"
              }`}
            >
              {orderBtnLabel}
            </Button>
          </div>
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={handleCardBackClick}
          onKeyDown={(e: KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onUnflip();
            }
          }}
          className={`absolute inset-0 overflow-hidden ${backRounded} border border-primary/10 bg-white/85 backdrop-blur-xl ${padding} flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden] shadow-[0_26px_60px_rgba(14,165,233,0.12)] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
            !isFlipped ? "pointer-events-none" : ""
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <span className="text-xs uppercase tracking-[0.2em] text-foreground/45">{hintTech}</span>
              <button
                type="button"
                data-clickable
                onClick={(e) => {
                  e.stopPropagation();
                  onUnflip();
                }}
                className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary bg-primary/10 hover:bg-primary hover:text-white transition-colors"
              >
                {hintBack}
              </button>
            </div>
            <h3 className={`font-display font-bold text-foreground mb-2 leading-tight ${titleBack}`}>{product.name}</h3>
            <p className="text-sm text-foreground/55 mb-4 line-clamp-3">{product.description}</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="rounded-xl border border-primary/10 bg-white/70 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-foreground/40">{hintVolume}</p>
                <p className="text-sm font-semibold text-foreground">{product.volume}</p>
              </div>
              <div className="rounded-xl border border-primary/10 bg-white/70 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-foreground/40">{hintPackaging}</p>
                <p className="text-sm font-semibold text-foreground">{product.packaging}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-primary/10 bg-white/70 px-4 py-3 mb-4">
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="text-xs uppercase tracking-widest text-foreground/40">{hintPrice}</span>
                <span className="text-base font-bold text-primary">{details.price}</span>
              </div>
              <p className="text-xs text-foreground/60">
                <span className="font-semibold text-foreground/70">{hintDeliveryPrefix}</span>
                {details.delivery}
              </p>
            </div>
            <ul className="space-y-2 mb-2">
              {details.specs.map((spec) => (
                <li key={spec} className="text-sm text-foreground/75 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>
          <Button
            type="button"
            data-clickable
            onClick={(e) => {
              e.stopPropagation();
              onOrder();
            }}
            className="rounded-2xl font-bold bg-primary text-white hover:bg-secondary h-12 md:h-14"
          >
            {orderBtnLabel}
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

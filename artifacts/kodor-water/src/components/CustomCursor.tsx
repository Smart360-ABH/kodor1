import { useEffect, useId, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

const CLICKABLE_SELECTOR =
  'button, a[href], [role="button"], [data-clickable], input:not([type="hidden"]), label, select, textarea, summary';

function isInteractiveTarget(el: Element | null) {
  return !!el?.closest(CLICKABLE_SELECTOR);
}

export function CustomCursor() {
  const [isInteractive, setIsInteractive] = useState(false);
  const gradId = useId().replace(/:/g, "");
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 320 };
  const scrollX = useSpring(cursorX, springConfig);
  const scrollY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const el = document.elementFromPoint(e.clientX, e.clientY);
      setIsInteractive(isInteractiveTarget(el));
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [cursorX, cursorY]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const applyCursor = () => {
      if (!mq.matches) {
        document.documentElement.style.cursor = "";
        return;
      }
      document.documentElement.style.cursor = isInteractive ? "none" : "";
    };
    applyCursor();
    mq.addEventListener("change", applyCursor);
    return () => {
      mq.removeEventListener("change", applyCursor);
      document.documentElement.style.cursor = "";
    };
  }, [isInteractive]);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[100] hidden lg:flex items-center justify-center w-8 h-10"
      style={{
        translateX: scrollX,
        translateY: scrollY,
        left: -16,
        top: -20,
      }}
      initial={false}
      animate={{
        opacity: isInteractive ? 0.55 : 0,
        scale: isInteractive ? 1 : 0.85,
      }}
      transition={{ type: "spring", stiffness: 400, damping: 32 }}
    >
      <svg
        viewBox="0 0 32 44"
        className="w-8 h-10"
        style={{ filter: "drop-shadow(0 2px 6px rgba(14, 165, 233, 0.2))" }}
        aria-hidden
      >
        <defs>
          <linearGradient id={`drop-${gradId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(125, 211, 252)" stopOpacity="0.5" />
            <stop offset="45%" stopColor="rgb(14, 165, 233)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="rgb(6, 182, 212)" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#drop-${gradId})`}
          d="M16 2c0 0-12 16-12 26 0 6.6 5.4 12 12 12s12-5.4 12-12c0-10-12-26-12-26z"
        />
        <ellipse cx="16" cy="18" rx="5" ry="7" fill="white" opacity="0.22" />
        <ellipse cx="13" cy="15" rx="2" ry="2.5" fill="white" opacity="0.35" />
      </svg>
    </motion.div>
  );
}

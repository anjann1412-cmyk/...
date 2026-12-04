import type { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.12,
} as const;

export const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

/* Instant tactile zoom-in on hover and touch/tap (0ms delay even on staggered items) */
export const BUTTON_INTERACTION = {
  whileHover: {
    scale: 1.06,
    y: -2,
    transition: { duration: 0.18, delay: 0, ease: REVEAL_EASE },
  },
  whileTap: {
    scale: 1.09,
    y: -1,
    transition: { duration: 0.12, delay: 0, ease: REVEAL_EASE },
  },
} as const;

/* Instant subtle lift + touch zoom for glowing content cards (never inherits scroll stagger delay) */
export const CARD_INTERACTION = {
  whileHover: {
    y: -5,
    scale: 1.02,
    transition: { duration: 0.2, delay: 0, ease: REVEAL_EASE },
  },
  whileTap: {
    scale: 1.03,
    y: -2,
    transition: { duration: 0.12, delay: 0, ease: REVEAL_EASE },
  },
} as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 32,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: 0.8,
        delay,
        ease: REVEAL_EASE,
      }}
      className={className}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="h-[3px] w-full bg-[#1D4ED8] shadow-[0_0_12px_rgba(29,78,216,0.65)]"
    />
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

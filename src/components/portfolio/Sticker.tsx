import type { CSSProperties, ReactNode, RefObject } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { stickerColors, type StickerColor } from './stickerColors';

type StickerProps = {
  children: ReactNode;
  color?: StickerColor;
  rotate?: number;
  delay?: number;
  constraints: RefObject<HTMLElement>;
  className?: string;
  style?: CSSProperties;
};

/** A die-cut sticker you can pick up and throw around inside `constraints`. */
export function Sticker({ children, color = 'paper', rotate = 0, delay = 0, constraints, className, style }: StickerProps) {
  return (
    <motion.div
      drag
      dragConstraints={constraints}
      dragElastic={0.2}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
      initial={{ scale: 0, rotate: rotate - 25 }}
      animate={{ scale: 1, rotate }}
      transition={{ type: 'spring', stiffness: 260, damping: 16, delay }}
      whileHover={{ scale: 1.08, rotate: rotate * -0.5 }}
      whileDrag={{ scale: 1.15, rotate: 0, zIndex: 40, cursor: 'grabbing' }}
      className={cn(
        'z-20 w-fit cursor-grab touch-none select-none whitespace-nowrap rounded-full border-2 border-foreground px-4 py-1.5 font-display text-sm font-bold shadow-[3px_3px_0_hsl(var(--foreground))]',
        stickerColors[color],
        className,
      )}
      style={style}
    >
      {children}
    </motion.div>
  );
}

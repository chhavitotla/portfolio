import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { InView } from '@/components/motion-primitives/in-view';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Pop up into place the first time the block scrolls into view. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <InView
      once
      viewOptions={{ once: true, margin: '0px 0px -80px 0px' }}
      variants={{
        hidden: { opacity: 0, y: 32, scale: 0.97 },
        visible: { opacity: 1, y: 0, scale: 1 },
      }}
      transition={{ type: 'spring', stiffness: 140, damping: 20, delay }}
    >
      <div className={className}>{children}</div>
    </InView>
  );
}

/**
 * Handwritten one-liners that swap every few seconds. Click to skip to the next.
 * Each note picks its own random delay and only ticks while on screen, so sections never change in sync.
 */
function RotatingNote({ lines }: { lines: string[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [i, setI] = useState(0);
  const next = () => setI((n) => (n + 1) % lines.length);

  useEffect(() => {
    if (reduce || !inView || lines.length < 2) return;
    const id = setTimeout(() => setI((n) => (n + 1) % lines.length), 4000 + Math.random() * 3500);
    return () => clearTimeout(id);
  }, [i, inView, reduce, lines.length]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={next}
      title="Another one"
      className="relative min-h-[4rem] w-full max-w-xs -rotate-1 text-left font-hand text-2xl leading-tight text-tomato"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={i}
          className="block"
          initial={{ opacity: 0, y: 8, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
        >
          ({lines[i]})
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

type SectionProps = {
  index: string;
  title: ReactNode;
  notes?: string[];
  children: ReactNode;
};

/** Every section shares one frame: heading pinned in the left column, content on the right. */
export function Section({ index, title, notes, children }: SectionProps) {
  return (
    <div className="container py-12 md:py-16">
      <div className="grid gap-10 border-t-2 border-dashed border-foreground/20 pt-10 lg:grid-cols-12 lg:gap-12 lg:pt-14">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal className="flex flex-col items-start gap-4">
              <span className="rounded-full border-2 border-foreground bg-sun px-3 py-0.5 font-mono text-xs font-medium">
                {index}
              </span>
              <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight md:text-5xl">{title}</h2>
              {notes && <RotatingNote lines={notes} />}
            </Reveal>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </div>
  );
}

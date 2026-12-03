import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatedBackground } from '@/components/motion-primitives/animated-background';
import { profile } from '@/data/portfolio';

const navItems = [
  { id: 'ask', label: 'Ask' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'toolbox', label: 'Toolbox' },
  { id: 'contact', label: 'Contact' },
];

type PortfolioNavProps = {
  activeSection: string;
};

export function PortfolioNav({ activeSection }: PortfolioNavProps) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-tomato"
        style={{ scaleX: progress }}
      />

      <header className="fixed inset-x-0 top-0 z-50">
        <div className="container flex h-16 items-center justify-between md:h-20">
          <a href="#intro" className="group flex items-center gap-2 font-mono text-sm" aria-label="Back to top">
            <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-foreground bg-sun font-display font-extrabold shadow-[2px_2px_0_hsl(var(--foreground))] transition-transform group-hover:-rotate-12">
              CT
            </span>
          </a>

          <nav className="hidden rounded-full border-2 border-foreground bg-card p-1 shadow-[3px_3px_0_hsl(var(--foreground))] md:block">
            <ul className="flex">
              <AnimatedBackground
                className="rounded-full bg-sun"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                enableHover
              >
                {navItems.map((item) => (
                  <li key={item.id} data-id={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`relative block px-4 py-1.5 text-sm transition-colors ${
                        activeSection === item.id ? 'font-semibold text-foreground' : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {activeSection === item.id && (
                        <span className="absolute left-1.5 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-tomato" />
                      )}
                      {item.label}
                    </a>
                  </li>
                ))}
              </AnimatedBackground>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1 rounded-full border-2 border-foreground bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-[3px_3px_0_hsl(var(--foreground))] transition-transform hover:-translate-y-0.5 md:inline-flex"
            >
              Resume <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border-2 border-foreground bg-card shadow-[2px_2px_0_hsl(var(--foreground))] md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-background/95 px-6 pb-16 backdrop-blur md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ul className="space-y-2">
              {[...navItems, { id: 'intro', label: 'Top' }].map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b-2 border-foreground py-3 font-display text-4xl font-extrabold tracking-tight"
                  >
                    <span className="font-mono text-xs text-tomato">0{i + 1}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-1 font-mono text-sm text-accent underline">
              Resume <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

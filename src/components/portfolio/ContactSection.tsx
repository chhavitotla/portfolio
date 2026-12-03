import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Send } from 'lucide-react';
import { Magnetic } from '@/components/motion-primitives/magnetic';
import { profile } from '@/data/portfolio';
import { Reveal } from './Reveal';

function PaperPlane() {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden>
      <path d="M4 30 L60 6 L44 56 L30 38 Z" className="fill-card stroke-foreground" strokeWidth="3" strokeLinejoin="round" />
      <path d="M60 6 L30 38 L28 54 L36 44" className="fill-sun stroke-foreground" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [flying, setFlying] = useState(false);

  const sendPlane = () => {
    if (flying) return;
    setFlying(true);
    setTimeout(() => {
      window.location.href = `mailto:${profile.email}`;
      setFlying(false);
    }, 900);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className="container py-16 md:py-28">
      <Reveal className="paper relative overflow-hidden bg-accent px-6 py-14 text-accent-foreground md:px-14 md:py-20">
        <span className="rounded-full border-2 border-foreground bg-sun px-3 py-0.5 font-mono text-xs font-medium text-foreground">
          06 · say hi
        </span>

        <h2 className="mt-6 font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.03em]">
          Got an idea?
          <br />
          Let's build it.
        </h2>

        <p className="mt-6 max-w-md -rotate-1 font-hand text-3xl text-sun">(I reply faster than my agents do)</p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic intensity={0.3} range={140}>
            <button
              onClick={sendPlane}
              className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-6 py-3.5 font-display text-lg font-bold text-foreground shadow-[4px_4px_0_hsl(var(--foreground))] transition-transform hover:-translate-y-0.5"
            >
              <Send className="h-5 w-5" /> Send a paper plane
            </button>
          </Magnetic>
          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full border-2 border-accent-foreground/70 px-5 py-3.5 font-mono text-sm transition-colors hover:bg-accent-foreground hover:text-accent"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied!' : profile.email}
          </button>
        </div>

        <AnimatePresence>
          {flying && (
            <motion.div
              className="pointer-events-none absolute bottom-16 left-10"
              initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              animate={{ x: [0, 260, 900], y: [0, -120, -420], rotate: [0, -12, -24], opacity: [1, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: 'easeIn' }}
            >
              <PaperPlane />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          aria-hidden
          className="pointer-events-none absolute right-24 top-24 hidden md:block"
          animate={{ y: [0, -10, 0], rotate: [8, 4, 8] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="scale-[2.4]">
            <PaperPlane />
          </div>
        </motion.div>
      </Reveal>
    </div>
  );
}

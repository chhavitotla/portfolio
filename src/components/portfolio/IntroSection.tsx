import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Clock, GraduationCap, MapPin } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { Sticker } from './Sticker';
import type { StickerColor } from './stickerColors';

function useLocalTime(timeZone: string) {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(new Date());
  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 15_000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);

  return time;
}

const stickers: { label: string; color: StickerColor; rotate: number; style: CSSProperties; desktopOnly?: boolean }[] = [
  { label: 'LangGraph', color: 'cobalt', rotate: -8, style: { top: '5%', left: '4%' } },
  { label: 'Python', color: 'sun', rotate: 6, style: { top: '6%', right: '5%' } },
  { label: 'multi-agent', color: 'lime', rotate: -4, style: { top: '42%', left: '2%' } },
  { label: 'React', color: 'cobalt', rotate: 4, style: { top: '38%', right: '3%' } },
  { label: 'Gemini', color: 'pink', rotate: -12, style: { bottom: '20%', left: '7%' } },
  { label: 'MySQL', color: 'cobalt', rotate: 8, style: { bottom: '17%', right: '9%' } },
  { label: 'FastAPI', color: 'paper', rotate: 10, style: { bottom: '5%', left: '28%' }, desktopOnly: true },
  { label: 'Redis', color: 'paper', rotate: -6, style: { bottom: '4%', right: '30%' }, desktopOnly: true },
  { label: 'Kafka', color: 'sun', rotate: 7, style: { top: '23%', left: '3%' } },
  { label: 'Spring Boot', color: 'lime', rotate: -5, style: { top: '21%', right: '2%' } },
  { label: 'Go', color: 'paper', rotate: 12, style: { top: '60%', left: '5%' } },
  { label: 'Backend', color: 'tomato', rotate: -9, style: { top: '57%', right: '4%' } },
];

const links = [
  { label: 'Resume', href: profile.resume },
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
];

const pop = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { type: 'spring' as const, stiffness: 120, damping: 18, delay },
});

export function IntroSection() {
  const deskRef = useRef<HTMLDivElement>(null);
  const time = useLocalTime(profile.timezone);

  return (
    <div className="container grid items-center gap-12 pb-12 pt-28 md:pt-36 lg:min-h-[100svh] lg:gap-10 lg:pt-24 lg:grid-cols-12 lg:pb-16">
      <div className="lg:col-span-7 xl:col-span-6">
        <motion.p {...pop(0.1)} className="-rotate-3 font-hand text-3xl text-tomato md:text-4xl">
          hey there, I'm
        </motion.p>

        <motion.h1
          {...pop(0.2)}
          className="mt-1 font-display text-[clamp(4rem,10vw,8.5rem)] font-extrabold leading-[0.85] tracking-[-0.04em]"
        >
          Chhavi
          <br />
          Totla<span className="text-tomato">.</span>
        </motion.h1>

        <motion.p {...pop(0.35)} className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
          Engineering undergraduate at SVNIT Surat, passionate about building intelligent
          products with <span className="squiggle font-semibold">AI</span>, full-stack development,{' '}
          <span className="squiggle font-semibold">backend and scalable system architecture</span>.
        </motion.p>

        <motion.ul {...pop(0.45)} className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
          <li className="inline-flex items-center gap-1.5 rounded-full border border-foreground/30 bg-card px-3 py-1">
            <GraduationCap className="h-3.5 w-3.5" /> {profile.role}
          </li>
          <li className="inline-flex items-center gap-1.5 rounded-full border border-foreground/30 bg-card px-3 py-1">
            <MapPin className="h-3.5 w-3.5" /> {profile.location}
          </li>
          <li className="inline-flex items-center gap-1.5 rounded-full border border-foreground/30 bg-card px-3 py-1">
            <Clock className="h-3.5 w-3.5" /> {time} IST
          </li>
        </motion.ul>

        <motion.div {...pop(0.55)} className="mt-8 flex flex-wrap items-center gap-2.5">
          <a
            href="#ask"
            className="paper paper-hover inline-flex items-center gap-2 bg-accent px-4 py-2.5 font-display font-bold text-accent-foreground"
          >
            Ask my agent <ArrowDown className="h-4 w-4" />
          </a>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="paper paper-hover inline-flex items-center gap-1 px-3.5 py-2.5 font-display font-semibold"
            >
              {link.label} <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* The desk: everything playful lives inside this one frame */}
      <motion.div {...pop(0.3)} className="lg:col-span-5 xl:col-span-6">
        <div
          ref={deskRef}
          className="paper relative h-[26rem] overflow-hidden bg-secondary/60 md:h-[31rem]"
          style={{
            backgroundImage: 'radial-gradient(hsl(var(--foreground) / 0.12) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          <motion.figure
            drag
            dragConstraints={deskRef}
            dragElastic={0.2}
            initial={{ opacity: 0, rotate: 18, y: 40 }}
            animate={{ opacity: 1, rotate: 4, y: 0 }}
            transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.5 }}
            whileHover={{ rotate: 1, scale: 1.03 }}
            whileDrag={{ rotate: -3, scale: 1.08, zIndex: 40, cursor: 'grabbing' }}
            className="absolute left-[calc(50%-7rem)] top-[14%] z-10 w-56 cursor-grab touch-none select-none border-2 border-foreground bg-card p-2.5 pb-1.5 shadow-[5px_5px_0_hsl(var(--foreground))] md:left-[calc(50%-9.5rem)] md:w-[19rem] md:p-3.5"
          >
            <img
              src={profile.photo}
              alt={profile.photoAlt}
              draggable={false}
              className="aspect-square w-full border border-foreground/20 object-cover"
            />
            <figcaption className="mt-1.5 text-center font-hand text-xl leading-none md:text-2xl">me, mid-debug</figcaption>
          </motion.figure>

          {stickers.map((s, i) => (
            <Sticker
              key={s.label}
              color={s.color}
              rotate={s.rotate}
              delay={0.7 + i * 0.07}
              constraints={deskRef}
              className={`absolute ${s.desktopOnly ? 'hidden md:block' : ''}`}
              style={s.style}
            >
              {s.label}
            </Sticker>
          ))}
        </div>
        <p className="mt-3 flex items-center justify-between font-mono text-xs text-muted-foreground">
          <span>my desk</span>
          <span className="font-hand text-xl text-tomato">psst, drag anything</span>
        </p>
      </motion.div>
    </div>
  );
}

import { useRef } from 'react';
import { Bot, Code2, Database, Globe, Layers, Server, Wrench, type LucideIcon } from 'lucide-react';
import { expertise, skills } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { Reveal, Section } from './Reveal';
import { Sticker } from './Sticker';
import { stickerColors, type StickerColor } from './stickerColors';

// Rotating one-liners under the section heading
const headerNotes = [
  "go on, rummage around",
  "sorted by vibes, not proficiency",
  "C++ is mostly here for the DSA rounds",
  "Stack Overflow is not listed, out of respect",
  "yes, the stickers are draggable, no, they don't save",
  "Git is listed, my commit history is not",
  "Docker: because 'works on my machine' needed a container",
  "SQL and I are on speaking terms, mostly",
];

const groupStyle: { color: StickerColor; icon: LucideIcon }[] = [
  { color: 'sun', icon: Code2 },
  { color: 'cobalt', icon: Layers },
  { color: 'lime', icon: Database },
  { color: 'pink', icon: Wrench },
];

const expertiseStyle: { color: StickerColor; icon: LucideIcon }[] = [
  { color: 'cobalt', icon: Bot },
  { color: 'tomato', icon: Globe },
  { color: 'lime', icon: Server },
];

// Deterministic "messy" rotation so each pile looks tipped out, not gridded
const tilt = (i: number) => ((i * 37) % 13) - 6;

/** One labelled compartment of the drawer; its stickers can be dragged around inside it. */
function Compartment({ group, items, index }: { group: string; items: string[]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { color, icon: Icon } = groupStyle[index % groupStyle.length];

  return (
    <div ref={ref} className="relative flex min-h-[10rem] flex-col rounded-xl border-2 border-dashed border-foreground/25 bg-card/70 p-4 md:p-5">
      <p className="mb-4 inline-flex items-center gap-2 font-display text-lg font-extrabold">
        <span className={cn('grid h-8 w-8 place-items-center rounded-lg border-2 border-foreground', stickerColors[color])}>
          <Icon className="h-4 w-4" />
        </span>
        {group}
      </p>
      <div className="flex flex-wrap gap-x-2.5 gap-y-3">
        {items.map((item, i) => (
          <Sticker key={item} color={color} rotate={tilt(i + index)} delay={i * 0.04} constraints={ref}>
            {item}
          </Sticker>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <Section index="04 · toolbox" title="My sticker drawer." notes={headerNotes}>
      <Reveal className="paper bg-secondary/50 p-4 md:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((g, i) => (
            <Compartment key={g.group} group={g.group} items={g.items} index={i} />
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-8">
        <p className="mb-4 font-display text-xl font-extrabold">Additional expertise</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {expertise.map((e, i) => {
            const { color, icon: Icon } = expertiseStyle[i % expertiseStyle.length];
            return (
              <div key={e.title} className="paper paper-hover p-5">
                <span className={cn('grid h-10 w-10 place-items-center rounded-full border-2 border-foreground', stickerColors[color])}>
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-semibold">{e.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{e.body}</p>
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}

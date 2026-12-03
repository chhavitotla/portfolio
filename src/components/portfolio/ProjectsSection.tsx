import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github, Play, RotateCw } from 'lucide-react';
import { profile, projects, type Project } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { PipelineDiagram } from './PipelineDiagram';
import { Reveal, Section } from './Reveal';
import { stickerColors, type StickerColor } from './stickerColors';

// Rotating one-liners under the section heading
const headerNotes = [
  "click a card to flip it over",
  "all of these work on my machine",
  "each one started as 'this will take a weekend'",
  "commit messages not included, for your safety",
  "every one of these has a TODO I'll never fix",
  "more agents than a spy movie",
  "README files written with great optimism",
  "some of them even have tests",
];

const bands: StickerColor[] = ['cobalt', 'lime', 'tomato', 'sun', 'pink', 'paper'];

const stop = (e: MouseEvent) => e.stopPropagation();

function FlipButton({ onClick, label, tabIndex }: { onClick: () => void; label: string; tabIndex: number }) {
  return (
    <button
      tabIndex={tabIndex}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground"
    >
      <RotateCw className="h-3.5 w-3.5" /> {label}
    </button>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const flip = () => setFlipped((f) => !f);
  const band = bands[index % bands.length];

  return (
    <Reveal delay={(index % 2) * 0.08}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="h-[30rem] cursor-pointer [perspective:1400px]"
        onClick={flip}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 110, damping: 16 }}
          className="relative h-full [transform-style:preserve-3d]"
        >
          {/* Front */}
          <article
            className={cn('paper backface-hidden absolute inset-0 flex flex-col overflow-hidden', flipped && 'pointer-events-none')}
            aria-hidden={flipped}
          >
            <div className={cn('flex h-28 items-start justify-between border-b-2 border-foreground p-5', stickerColors[band])}>
              <span className="font-display text-5xl font-extrabold leading-none">{String(index + 1).padStart(2, '0')}</span>
              {project.pipeline && (
                <span className="rotate-3 rounded-full border-2 border-foreground bg-card px-2 py-0.5 font-mono text-[10px] text-foreground">
                  multi-agent
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-3xl font-extrabold tracking-tight">{project.title}</h3>
              <p className="mt-1 font-hand text-2xl leading-tight text-muted-foreground">{project.subtitle}</p>
              <p className="mt-3 line-clamp-4 text-sm leading-relaxed">{project.description}</p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {project.stack.slice(0, 5).map((t) => (
                  <span key={t} className="rounded-full border border-foreground/30 px-2 py-0.5 font-mono text-[10px]">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex justify-end">
                <FlipButton onClick={flip} label="flip for the inside" tabIndex={flipped ? -1 : 0} />
              </div>
            </div>
          </article>

          {/* Back */}
          <article
            className={cn(
              'paper backface-hidden absolute inset-0 flex flex-col p-5 [transform:rotateY(180deg)]',
              !flipped && 'pointer-events-none',
            )}
            aria-hidden={!flipped}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-xl font-extrabold">{project.title}</h3>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {project.pipeline ? 'architecture + highlights' : 'highlights'}
              </span>
            </div>

            {/* Scrolls inside the card, so long highlight lists never spill out; clicks here don't flip */}
            <div
              className="mt-4 min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain pr-1"
              onClick={stop}
              tabIndex={flipped ? 0 : -1}
              aria-label={`${project.title} details`}
            >
              {project.pipeline && (
                <div className="rounded-xl border-2 border-dashed border-foreground/25 bg-background/60 p-3">
                  <PipelineDiagram pipeline={project.pipeline} />
                </div>
              )}
              <ul className="space-y-2 text-sm">
                {project.highlights.map((h) => {
                  const [title, ...rest] = h.split(':');
                  return (
                    <li key={title}>
                      <span className="font-semibold">{title}</span>
                      <span className="text-muted-foreground">: {rest.join(':').trim()}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                  <span key={t} className="rounded-full border border-foreground/30 px-2 py-0.5 font-mono text-[10px]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={stop}
                  tabIndex={flipped ? 0 : -1}
                  className="inline-flex items-center gap-1 rounded-full border-2 border-foreground bg-card px-3 py-1 text-xs font-semibold hover:bg-sun"
                >
                  <Github className="h-3.5 w-3.5" /> Source
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    onClick={stop}
                    tabIndex={flipped ? 0 : -1}
                    className="inline-flex items-center gap-1 rounded-full border-2 border-foreground bg-card px-3 py-1 text-xs font-semibold hover:bg-sun"
                  >
                    <Play className="h-3.5 w-3.5" /> Demo
                  </a>
                )}
              </div>
              <FlipButton onClick={flip} label="back" tabIndex={flipped ? 0 : -1} />
            </div>
          </article>
        </motion.div>
      </motion.div>
    </Reveal>
  );
}

export function ProjectsSection() {
  return (
    <Section index="03 · work" title="Things I've built." notes={headerNotes}>
      <div className="grid gap-8 sm:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>

      <Reveal className="mt-10">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="paper paper-hover inline-flex items-center gap-2 px-5 py-3 font-display font-bold"
        >
          <Github className="h-4 w-4" /> More on GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      </Reveal>
    </Section>
  );
}

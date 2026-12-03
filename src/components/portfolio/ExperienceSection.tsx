import { motion } from 'motion/react';
import { ArrowUpRight, Award, CalendarDays, MapPin } from 'lucide-react';
import { experience } from '@/data/portfolio';
import { Reveal, Section } from './Reveal';

// Rotating one-liners under the section heading
const headerNotes = [
  "real teams, real deadlines",
  "where I learned prod is not localhost",
  "my code reviewers have seen things",
  "three internships, zero production outages I'll admit to",
  "where 'quick fix' meant three days",
  "I now say 'let's take this offline' unironically",
  "certificates attached, because trust issues",
];

// Widths of the redaction bars on a role whose details aren't written yet
const redactions = [92, 74, 86, 58];

/** Stand-in for a current role: blacked-out lines and a stamp until there's something to share. */
function Classified({ teaser }: { teaser?: string }) {
  return (
    <div className="relative mt-6 overflow-hidden rounded-xl border-2 border-dashed border-foreground/25 bg-background/60 p-5 md:p-6">
      <div className="space-y-3 pr-24" aria-hidden>
        {redactions.map((w, i) => (
          <motion.div
            key={i}
            className="h-3.5 origin-left rounded-sm bg-foreground/85"
            style={{ width: `${w}%` }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
          />
        ))}
      </div>
      <motion.span
        className="absolute right-4 top-4 rounded-md border-[3px] border-tomato px-2 py-0.5 font-display text-base font-extrabold uppercase tracking-widest text-tomato md:text-lg"
        initial={{ opacity: 0, scale: 1.8, rotate: -20 }}
        whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.8 }}
      >
        Classified
      </motion.span>
      <p className="mt-5 font-hand text-2xl leading-tight">
        {teaser ?? "Currently shipping. Details unlock once I've built something I'm allowed to talk about."}
      </p>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <Section index="02 · experience" title="Where I've shipped." notes={headerNotes}>
      <div className="space-y-12">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.1}>
            <article className="paper tape relative p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {job.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground bg-lime px-2.5 py-1 font-mono text-xs font-semibold uppercase">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tomato opacity-75 motion-reduce:animate-none" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-tomato" />
                      </span>
                      now
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground bg-sun px-3 py-1 font-mono text-sm font-semibold shadow-[2px_2px_0_hsl(var(--foreground))]">
                    <CalendarDays className="h-4 w-4" />
                    {job.period}
                  </span>
                </div>
                {job.location && (
                  <span className="inline-flex items-center gap-1 font-mono text-sm font-medium">
                    <MapPin className="h-4 w-4" />
                    {job.location}
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight">{job.company}</h3>
              <p className="-rotate-1 font-hand text-3xl text-accent">{job.role}</p>

              {job.points.length > 0 ? (
                <ul className="mt-6 grid gap-5 md:grid-cols-2">
                  {job.points.map((point) => (
                    <li key={point.title} className="flex gap-3">
                      <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-foreground bg-lime" />
                      <div>
                        <p className="font-semibold">{point.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <Classified teaser={job.teaser} />
              )}

              {(job.stack.length > 0 || job.certificate) && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-foreground/20 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {job.stack.map((s) => (
                      <span key={s} className="rounded-full border border-foreground/30 px-2 py-0.5 font-mono text-[11px]">
                        {s}
                      </span>
                    ))}
                  </div>
                  {job.certificate && (
                    <a
                      href={job.certificate}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-foreground bg-sun px-3 py-1 text-xs font-semibold shadow-[2px_2px_0_hsl(var(--foreground))] transition-transform hover:-translate-y-0.5"
                    >
                      <Award className="h-3.5 w-3.5" /> View certificate <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

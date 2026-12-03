import { ArrowUpRight, Trophy, Users } from 'lucide-react';
import { achievements, leadership } from '@/data/portfolio';
import { Reveal, Section } from './Reveal';

// Rotating one-liners under the section heading
const headerNotes = [
  "yes, I also mentor students",
  "proof I occasionally leave my desk",
  "community is the original stakeholder management",
  "rank 12, but who's counting. me. I'm counting",
  "I write about code and first principles",
  "mentoring taught me to explain bugs clearly",
];

export function AchievementsSection() {
  return (
    <Section index="05 · extras" title="Off the keyboard." notes={headerNotes}>
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal className="paper h-full p-6 md:p-8">
          <p className="mb-2 inline-flex items-center gap-2 font-display text-xl font-extrabold">
            <Trophy className="h-5 w-5" /> Wins
          </p>
          <ul className="divide-y-2 divide-dashed divide-foreground/15">
            {achievements.map((a) => (
              <li key={a.title} className="py-4">
                {a.link ? (
                  <a href={a.link} target="_blank" rel="noreferrer" className="group block">
                    <span className="inline-flex items-center gap-1 font-semibold group-hover:text-accent">
                      {a.title} <ArrowUpRight className="h-4 w-4" />
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">{a.body}</span>
                  </a>
                ) : (
                  <>
                    <p className="font-semibold">{a.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
                  </>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="paper h-full bg-pink/40 p-6 md:p-8" delay={0.1}>
          <p className="mb-2 inline-flex items-center gap-2 font-display text-xl font-extrabold">
            <Users className="h-5 w-5" /> Clubs @ SVNIT Surat
          </p>
          <ul className="divide-y-2 divide-dashed divide-foreground/15">
            {leadership.map((l) => (
              <li key={l.org} className="py-4">
                <p className="font-semibold">
                  {l.role} <span className="font-hand text-xl font-normal text-muted-foreground">· {l.org}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{l.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { achievements, experience, profile, projects, skills } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { Section } from './Reveal';
import { stickerColors, type StickerColor } from './stickerColors';

// Rotating one-liners under the section heading
const headerNotes = [
  "it's scripted, but it routes like the real thing",
  "no API keys were harmed in the making of this agent",
  "faster than reading a resume, dumber than ChatGPT",
  "ask it something weird, I dare you",
  "zero hallucinations, mostly because it has zero imagination",
  "runs entirely in your browser, so the cloud bill is me",
  "it won't take your job. it can barely take a question",
  "powered by regex and confidence",
];

type AgentId = 'projects' | 'experience' | 'skills' | 'contact';

const agents: { id: AgentId; label: string; color: StickerColor }[] = [
  { id: 'projects', label: 'projects', color: 'lime' },
  { id: 'experience', label: 'experience', color: 'sun' },
  { id: 'skills', label: 'skills', color: 'pink' },
  { id: 'contact', label: 'contact', color: 'tomato' },
];

type Link = { label: string; href: string };
type Reply = { agent: AgentId | null; text: string; links?: Link[] };
type Message = { id: number; from: 'user' | 'agent'; agent?: AgentId | null; text: string; links?: Link[]; typed?: boolean };

const projectKey = (title: string) => title.toLowerCase().split(/[^a-z]/)[0];
// Lowercase only a leading capital word, so acronyms like EDA or SQL survive mid-sentence
const lowerFirst = (s: string) => (/^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);

const workLink: Link = { label: 'See her projects', href: '#work' };

// Off-topic questions people actually type, checked before the real routes
const banter: { match: RegExp; reply: Reply }[] = [
  {
    match: /^(hi|hey|hello|yo|sup|hola|namaste)( there)?[!. ]*$/,
    reply: { agent: null, text: "Hey! Chhavi is busy debugging something, so you got me. Ask me what she's built, I never get tired of it." },
  },
  {
    match: /\b(are you|r u|you are|you an?)\b.*\b(real|human|chatgpt|gpt|gemini|ai|llm|bot|robot)\b/,
    reply: {
      agent: null,
      text: "I'm a few if-statements wearing a trench coat. The agents in her projects are the real deal though.",
      links: [workLink],
    },
  },
  {
    match: /(who|what).*(made|built|created|wrote) (you|this)/,
    reply: { agent: null, text: 'Chhavi did, at 2am, with too much chai. Explains a lot, honestly.' },
  },
  {
    match: /(\bjoke|funny|make me laugh)/,
    reply: {
      agent: null,
      text: 'Why did the LangGraph node break up with the router? It kept getting mixed signals. I will see myself out.',
    },
  },
  {
    match: /\b(salary|ctc|package|stipend|pay him|how much (does|will|should) he)\b/,
    reply: {
      agent: 'contact',
      text: "Salary talks are handled by the contact-agent. By contact-agent I mean her inbox. It's very responsive.",
      links: [{ label: 'Email him', href: `mailto:${profile.email}` }],
    },
  },
  {
    match: /(stupid|dumb|useless|trash|sucks|bad bot|worst)/,
    reply: {
      agent: null,
      text: "Rude. I'm telling Chhavi. For the record, her real agents are a lot smarter than me.",
      links: [workLink],
    },
  },
  {
    match: /(girlfriend|\bsingle\b|\bdate\b|marry|crush|\blove\b)/,
    reply: { agent: null, text: "She's in a committed relationship with her terminal. Next question." },
  },
  {
    match: /\b(weather|temperature|rain(ing|y)?)\b/,
    reply: { agent: null, text: "No idea. I live in a browser tab and I don't get a window seat." },
  },
  {
    match: /(meaning of life|^42$)/,
    reply: { agent: null, text: '42. Next question.' },
  },
  {
    match: /^(thanks|thank you|thx|ty|cool|nice|great|ok|okay)[!. ]*$/,
    reply: { agent: null, text: 'Anytime. Tell your recruiter friends.' },
  },
];

const fallbacks: Reply[] = [
  { agent: null, text: 'Bold question. Wrong agent. I know exactly four things: her projects, her experience, her stack and her email. Pick one.' },
  { agent: null, text: 'I sent that through the router and it came back with a shrug. Try projects, experience, skills or contact.' },
  { agent: null, text: 'My entire training data is one portfolio. That question was not in it.' },
  { agent: null, text: "I could make something up, but then I'd be a real LLM. Ask me what she's built instead.", links: [workLink] },
  { agent: null, text: "That's above my pay grade, and my pay grade is zero. Try asking where she's worked." },
  { agent: null, text: "Fascinating. Anyway, have you heard about ChefMate? Ask me about it, I'm very proud of it." },
  { agent: null, text: "Chhavi gave me a pile of regex and a dream. Neither covers that one. Try 'what's her stack?'" },
];

let lastFallback = -1;
function randomFallback(): Reply {
  let i = Math.floor(Math.random() * fallbacks.length);
  if (i === lastFallback) i = (i + 1) % fallbacks.length;
  lastFallback = i;
  return fallbacks[i];
}

/** Keyword router: a tiny, honest stand-in for the LLM routers in my real projects. */
function route(question: string): Reply {
  const q = question.toLowerCase();

  const joke = banter.find((b) => b.match.test(q));
  if (joke) return joke.reply;

  // Ignore spaces and punctuation so "arth saathi" or "cv-align" still find the project
  const squashed = q.replace(/[^a-z]/g, '');
  const project = projects.find((p) => squashed.includes(projectKey(p.title)));
  if (project) {
    const points = project.highlights.slice(0, 3).map((h) => h.split(':')[0]);
    return {
      agent: 'projects',
      text: `${project.title}: ${project.subtitle}. ${project.description} Highlights: ${points.join('; ')}. Built with ${project.stack.slice(0, 5).join(', ')}.`,
      links: [{ label: 'Source', href: project.github }, ...(project.demo ? [{ label: 'Demo video', href: project.demo }] : [])],
    };
  }

  // Whole words only: "research" must not match "reach", "talkative" must not match "talk"
  if (/\b(contact|e-?mail|mail|reach|hire|hiring|talk|linkedin|resume|cv|available|availability)\b/.test(q)) {
    return {
      agent: 'contact',
      text: `Easiest way is email: ${profile.email}. She's also on LinkedIn and GitHub, and her resume is one click away.`,
      links: [
        { label: 'Email', href: `mailto:${profile.email}` },
        { label: 'LinkedIn', href: profile.linkedin },
        { label: 'Resume', href: profile.resume },
      ],
    };
  }

  if (/(worked|experience|\bintern(s|ship|ships)?\b|\bjobs?\b|company|buyhatke|solnce|cheesecake|apna|career|currently|right now)/.test(q)) {
    const jobs = experience.map((e) =>
      e.points.length > 0
        ? `${e.role} at ${e.company} (${e.period}), ${lowerFirst(e.points[0].body.split(',')[0])}`
        : `Right now she's a ${e.role} at ${e.company} (${e.period}), working on backend and system architecture. Details are classified for now`,
    );
    return {
      agent: 'experience',
      text: `${experience.length} internships so far. ${jobs.join('. ')}. Certificates are below if you want receipts.`,
      links: experience.flatMap((e) => (e.certificate ? [{ label: `${e.company} certificate`, href: e.certificate }] : [])),
    };
  }

  if (/(achiev|award|\brank|contest|\bclubs?\b|\blead|extracurricular)/.test(q)) {
    return {
      agent: 'experience',
      text: `${achievements.map((a) => a.title).join('; ')}. Off-keyboard, she mentors students and contributes to developer communities.`,
    };
  }

  if (/(skill|stack|\btech|language|\btools?\b|framework|backend|\bapis?\b|python|react|database|good at|can (she|he) do|does (she|he) do)/.test(q)) {
    return {
      agent: 'skills',
      text: skills.map((g) => `${g.group}: ${g.items.join(', ')}`).join('. ') + '. Her sweet spot is LangGraph pipelines on a FastAPI backend.',
    };
  }

  if (/(project|built|build|made|work|portfolio|agent|\bai\b|llm)/.test(q)) {
    const top = projects.filter((p) => p.pipeline).map((p) => `${p.title} (${lowerFirst(p.subtitle)})`);
    return {
      agent: 'projects',
      text: `${projects.length} projects so far. The big ones: ${top.join('; ')}. Ask me about any of them by name.`,
      links: [{ label: 'See them all', href: '#work' }],
    };
  }

  return randomFallback();
}

const suggestions = ['What has she built?', 'Where has she worked?', "What's her stack?", 'Tell me about ChefMate', 'How do I reach her?'];

function TypedText({ text, onTick, onDone }: { text: string; onTick: () => void; onDone: () => void }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? text.length : 0);

  useEffect(() => {
    if (count >= text.length) {
      onDone();
      return;
    }
    const id = setTimeout(() => {
      setCount((c) => Math.min(c + 3, text.length));
      onTick();
    }, 14);
    return () => clearTimeout(id);
  }, [count, text.length, onTick, onDone]);

  return (
    <>
      {text.slice(0, count)}
      {count < text.length && <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse bg-foreground" />}
    </>
  );
}

type Phase = 'idle' | 'routing' | 'answering';

function Node({ label, active, color, dim }: { label: string; active: boolean; color?: StickerColor; dim?: boolean }) {
  return (
    <motion.span
      animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
      transition={{ duration: 0.5, repeat: active ? Infinity : 0, repeatDelay: 0.2 }}
      className={cn(
        'rounded-full border-2 border-foreground px-3 py-1 font-mono text-[11px] transition-all duration-300',
        active && color ? stickerColors[color] : 'bg-card',
        active && 'shadow-[2px_2px_0_hsl(var(--foreground))]',
        dim && 'opacity-40',
      )}
    >
      {label}
    </motion.span>
  );
}

function Wire({ live, className }: { live: boolean; className?: string }) {
  return (
    <svg width="28" height="2" className={cn('shrink-0 overflow-visible', className)} aria-hidden>
      <line x1="0" y1="1" x2="28" y2="1" className="stroke-foreground/30" strokeWidth="2" />
      {live && <line x1="0" y1="1" x2="28" y2="1" className="flow-line stroke-accent" strokeWidth="2" />}
    </svg>
  );
}

export function AskAgentSection() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: 'agent', agent: null, text: "Hi! I'm Chhavi's portfolio agent. Ask me anything about her, or tap a question below.", typed: true },
  ]);
  const [input, setInput] = useState('');
  const [phase, setPhase] = useState<Phase>('idle');
  const [activeAgent, setActiveAgent] = useState<AgentId | null>(null);
  // Screen readers hear each reply once, when it finishes typing, not 3 characters at a time
  const [announcement, setAnnouncement] = useState('');
  const logRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const nextId = useRef(1);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const scrollLog = useRef(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }).current;

  useEffect(scrollLog, [messages, phase, scrollLog]);

  const ask = (question: string) => {
    const q = question.trim();
    if (!q || phase !== 'idle') return;
    const reply = route(q);

    setInput('');
    setActiveAgent(null);
    setMessages((m) => [...m, { id: nextId.current++, from: 'user', text: q }]);
    setPhase('routing');

    timers.current.push(
      window.setTimeout(() => {
        setActiveAgent(reply.agent);
        timers.current.push(
          window.setTimeout(() => {
            setPhase('answering');
            setMessages((m) => [...m, { id: nextId.current++, from: 'agent', ...reply }]);
          }, 650),
        );
      }, 800),
    );
  };

  const finishTyping = (id: number) => {
    setMessages((m) => m.map((msg) => (msg.id === id ? { ...msg, typed: true } : msg)));
    setAnnouncement(messages.find((msg) => msg.id === id)?.text ?? '');
    setPhase('idle');
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const busy = phase !== 'idle';

  return (
    <Section
      index="01 · ask"
      title={
        <>
          Skip the CV.
          <br />
          <span className="text-accent">Ask my agent.</span>
        </>
      }
      notes={headerNotes}
    >
      <div className="paper overflow-hidden">
        {/* Live routing graph */}
        <div className="flex flex-wrap items-center justify-center gap-x-1 gap-y-2 border-b-2 border-foreground bg-secondary/60 px-4 py-4 md:px-6">
          <Node label="you" active={phase === 'routing' && !activeAgent} color="paper" />
          <Wire live={busy} />
          <Node label="router" active={phase === 'routing'} color="cobalt" />
          <Wire live={busy && !!activeAgent} className="hidden sm:block" />
          <div className="flex flex-wrap justify-center gap-1.5">
            {agents.map((a) => (
              <Node
                key={a.id}
                label={a.label}
                color={a.color}
                active={activeAgent === a.id}
                dim={busy && !!activeAgent && activeAgent !== a.id}
              />
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
        <div ref={logRef} className="h-[22rem] space-y-4 overflow-y-auto p-4 md:p-6">
          <AnimatePresence initial={false}>
            {messages.map((msg) => {
              const agent = agents.find((a) => a.id === msg.agent);
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={cn('flex flex-col', msg.from === 'user' ? 'items-end' : 'items-start')}
                >
                  {msg.from === 'agent' && (
                    <span className="mb-1 font-mono text-[11px] text-muted-foreground">
                      {agent ? `${agent.label}-agent` : 'router'}
                    </span>
                  )}
                  <div
                    className={cn(
                      'max-w-[85%] rounded-2xl border-2 border-foreground px-4 py-2.5 text-[15px] leading-relaxed',
                      msg.from === 'user' ? 'rounded-br-sm bg-accent text-accent-foreground' : 'rounded-bl-sm bg-card',
                    )}
                  >
                    {msg.typed ? msg.text : <TypedText text={msg.text} onTick={scrollLog} onDone={() => finishTyping(msg.id)} />}
                  </div>
                  {msg.typed && msg.links && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {msg.links.map((l) => (
                        <a
                          key={l.label}
                          href={l.href}
                          target={l.href.startsWith('#') ? undefined : '_blank'}
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border-2 border-foreground bg-sun px-3 py-1 text-xs font-semibold transition-transform hover:-translate-y-0.5"
                        >
                          {l.label} <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
          {phase === 'routing' && (
            <p className="font-mono text-xs text-muted-foreground">
              {activeAgent ? `handing off to ${activeAgent}-agent...` : 'router is thinking...'}
            </p>
          )}
        </div>

        <div className="border-t-2 border-foreground p-4 md:p-5">
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => ask(s)}
                disabled={busy}
                className="rounded-full border border-foreground/40 bg-background px-3 py-1 text-sm transition-colors hover:border-foreground hover:bg-sun disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={200}
              placeholder="Try: is she good with backends?"
              aria-label="Ask the portfolio agent a question"
              className="min-w-0 flex-1 rounded-full border-2 border-foreground bg-background px-4 py-2.5 placeholder:text-muted-foreground focus:bg-card focus-visible:outline-offset-2"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-foreground bg-accent text-accent-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-40"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
    </Section>
  );
}

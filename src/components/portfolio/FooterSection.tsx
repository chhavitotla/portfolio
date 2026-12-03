import { profile } from '@/data/portfolio';

const links = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Resume', href: profile.resume },
];

export function FooterSection() {
  return (
    <footer className="container">
      <div className="flex flex-col gap-4 border-t-2 border-foreground py-8 md:flex-row md:items-center md:justify-between">
        <p className="font-hand text-2xl">
          © {new Date().getFullYear()} {profile.name}. Hand-built, no templates were harmed.
        </p>
        <ul className="flex gap-5 font-mono text-xs">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#intro" className="underline-offset-4 hover:underline">
              Top ↑
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

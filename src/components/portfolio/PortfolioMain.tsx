import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PortfolioNav } from './PortfolioNav';
import { IntroSection } from './IntroSection';
import { AskAgentSection } from './AskAgentSection';
import { ExperienceSection } from './ExperienceSection';
import { ProjectsSection } from './ProjectsSection';
import { SkillsSection } from './SkillsSection';
import { AchievementsSection } from './AchievementsSection';
import { ContactSection } from './ContactSection';
import { FooterSection } from './FooterSection';

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const observedIds = ['intro', 'ask', 'experience', 'work', 'toolbox', 'extras', 'contact'];

export function PortfolioMain() {
  const activeSection = useActiveSection(observedIds);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain min-h-screen">
        <PortfolioNav activeSection={activeSection} />

        <main>
          <section id="intro">
            <IntroSection />
          </section>
          <section id="ask" className="scroll-mt-16">
            <AskAgentSection />
          </section>
          <section id="experience" className="scroll-mt-16">
            <ExperienceSection />
          </section>
          <section id="work" className="scroll-mt-16">
            <ProjectsSection />
          </section>
          <section id="toolbox" className="scroll-mt-16">
            <SkillsSection />
          </section>
          <section id="extras" className="scroll-mt-16">
            <AchievementsSection />
          </section>
          <section id="contact" className="scroll-mt-16">
            <ContactSection />
          </section>
        </main>

        <FooterSection />
      </div>
    </MotionConfig>
  );
}

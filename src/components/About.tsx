import { PROFILE } from '../data/portfolio';
import { InfoIcon } from './Icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About Me"
            title="Grounded in electronics, focused on software quality"
            subtitle="A brief introduction to my background, mindset, and current focus."
          />
        </Reveal>

        <div className="about-grid">
          <Reveal delay={60}>
            <div className="card about-copy">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={130}>
            <aside className="card about-facts" aria-label="Profile snapshot">
              <div className="about-facts__header">
                <InfoIcon width="15" height="15" />
                <span>Snapshot</span>
              </div>

              {PROFILE.quickFacts.map((fact) => (
                <div key={fact.label} className="about-fact">
                  <span className="about-fact__label">{fact.label}</span>
                  <span className="about-fact__value">{fact.value}</span>
                </div>
              ))}
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

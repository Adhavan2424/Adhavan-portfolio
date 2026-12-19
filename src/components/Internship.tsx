import { INTERNSHIP } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Internship() {
  return (
    <section id="internship" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Internship"
            title="Embedded development & testing"
            subtitle="Practical industry exposure prior to transitioning into software Quality Engineering."
          />
        </Reveal>

        <Reveal delay={70}>
          <div className="timeline">
            <article className="timeline-item card role-card">
              <span className="timeline-dot" aria-hidden="true" />

              <div className="role-card__header">
                <div>
                  <h3 className="role-card__title">{INTERNSHIP.organization}</h3>
                  <p className="role-card__meta">
                    <span className="role-card__company">{INTERNSHIP.role}</span>
                  </p>
                </div>

                <span className="role-card__period">{INTERNSHIP.focus}</span>
              </div>

              <p className="role-card__summary">{INTERNSHIP.summary}</p>

              <ul className="role-card__list">
                {INTERNSHIP.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

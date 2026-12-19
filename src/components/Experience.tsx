import { EXPERIENCE } from '../data/portfolio';
import { LockIcon } from './Icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Experience"
            title="Professional experience"
            subtitle="My current role in Quality Engineering, described accurately without disclosing confidential project details."
          />
        </Reveal>

        <Reveal delay={70}>
          <div className="timeline">
            <article className="timeline-item card role-card">
              <span className="timeline-dot" aria-hidden="true" />

              <div className="role-card__header">
                <div>
                  <h3 className="role-card__title">{EXPERIENCE.role}</h3>
                  <p className="role-card__meta">
                    <span className="role-card__company">{EXPERIENCE.company}</span>
                    <span aria-hidden="true">·</span>
                    <span>{EXPERIENCE.domain}</span>
                  </p>
                </div>

                <span className="role-card__period">{EXPERIENCE.period}</span>
              </div>

              <p className="role-card__summary">{EXPERIENCE.summary}</p>

              <ul className="role-card__list">
                {EXPERIENCE.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className="role-card__note">
                <LockIcon width="14" height="14" />
                <span>{EXPERIENCE.note}</span>
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

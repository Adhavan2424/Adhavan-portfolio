import { ACHIEVEMENT } from '../data/portfolio';
import { AwardIcon } from './Icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Achievements"
            title="Recognition"
            subtitle="A milestone I am grateful to have earned early in my career."
          />
        </Reveal>

        <Reveal delay={70}>
          <article className="achievement-card">
            <div className="achievement-card__icon" aria-hidden="true">
              <AwardIcon />
            </div>

            <div>
              <div className="achievement-card__badges">
                <span className="tag tag-accent">{ACHIEVEMENT.period}</span>
                <span className="tag tag-blue">{ACHIEVEMENT.category}</span>
              </div>

              <h3 className="achievement-card__title">{ACHIEVEMENT.title}</h3>
              <p className="achievement-card__org">{ACHIEVEMENT.organization}</p>
              <p className="achievement-card__desc">{ACHIEVEMENT.description}</p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

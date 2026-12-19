import { EDUCATION } from '../data/portfolio';
import { MapPinIcon } from './Icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Education"
            title="Academic foundation"
            subtitle="Postgraduate studies in Electronics that built my analytical and hardware-software perspective."
          />
        </Reveal>

        <Reveal delay={70}>
          <article className="card education-card">
            <div className="education-card__main">
              <div className="education-card__badges">
                <span className="tag tag-accent">{EDUCATION.period}</span>
                <span className="tag tag-blue">Postgraduate</span>
              </div>

              <h3 className="education-card__degree">{EDUCATION.degree}</h3>
              <p className="education-card__institution">{EDUCATION.institution}</p>
              <p className="education-card__location">
                <MapPinIcon />
                <span>{EDUCATION.location}</span>
              </p>
              <p className="education-card__desc">{EDUCATION.description}</p>
            </div>

            <div className="cgpa-box" aria-label={`CGPA ${EDUCATION.cgpa}`}>
              <span className="cgpa-box__label">CGPA</span>
              <span className="cgpa-box__value">{EDUCATION.cgpa}</span>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

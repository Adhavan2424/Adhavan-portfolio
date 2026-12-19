import { SKILL_GROUPS } from '../data/portfolio';
import { CodeIcon, LayersIcon, ShieldCheckIcon, SparklesIcon } from './Icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

function getGroupIcon(id: string) {
  switch (id) {
    case 'testing':
      return <ShieldCheckIcon />;
    case 'tools':
      return <LayersIcon />;
    case 'foundations':
      return <CodeIcon />;
    case 'learning':
    default:
      return <SparklesIcon />;
  }
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Technical Skills"
            title="Skills & areas of exploration"
            subtitle="Core manual and automation testing capabilities, tools, foundational programming, and areas I am currently learning as interests."
          />
        </Reveal>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 70}>
              <article
                className={`card skill-card ${
                  group.isLearning ? 'skill-card--learning' : ''
                }`}
              >
                <div className="skill-card__top">
                  <div>
                    <h3 className="skill-card__title">{group.title}</h3>
                    <p className="skill-card__subtitle">{group.subtitle}</p>
                  </div>
                  <div className="skill-card__icon" aria-hidden="true">
                    {getGroupIcon(group.id)}
                  </div>
                </div>

                <div className="skill-list">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className={`skill-pill ${
                        group.isLearning ? 'skill-pill--learning' : ''
                      }`}
                    >
                      <span>{item.name}</span>
                      {item.tag && <span className="skill-pill__tag">{item.tag}</span>}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

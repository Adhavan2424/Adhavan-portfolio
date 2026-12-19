import { PROJECTS } from '../data/portfolio';
import { LinkPlaceholderIcon } from './Icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

function ProjectMotif({ motif }: { motif: 'gesture' | 'wireless' }) {
  if (motif === 'gesture') {
    return (
      <svg className="project-card__motif" viewBox="0 0 160 160" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="projGesture" x1="20" y1="20" x2="140" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
        <rect x="44" y="44" width="72" height="72" rx="16" stroke="url(#projGesture)" strokeWidth="1.5" strokeOpacity="0.65" />
        <circle cx="80" cy="80" r="20" stroke="url(#projGesture)" strokeWidth="1.5" />
        <circle cx="80" cy="80" r="7" fill="url(#projGesture)" fillOpacity="0.85" />
        <path d="M24 58V34a10 10 0 0 1 10-10h24" stroke="rgba(167,139,250,0.5)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M136 58V34a10 10 0 0 0-10-10h-24" stroke="rgba(96,165,250,0.5)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M24 102v24a10 10 0 0 0 10 10h24" stroke="rgba(96,165,250,0.5)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M136 102v24a10 10 0 0 1-10 10h-24" stroke="rgba(167,139,250,0.5)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg className="project-card__motif" viewBox="0 0 160 160" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="projWireless" x1="20" y1="20" x2="140" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="80" r="54" stroke="url(#projWireless)" strokeWidth="1.2" strokeOpacity="0.28" strokeDasharray="5 7" />
      <circle cx="80" cy="80" r="39" stroke="url(#projWireless)" strokeWidth="1.4" strokeOpacity="0.5" />
      <circle cx="80" cy="80" r="24" stroke="url(#projWireless)" strokeWidth="1.6" strokeOpacity="0.8" />
      <path d="M84 62 70 82h12l-6 18 16-22H80l4-16Z" fill="url(#projWireless)" fillOpacity="0.88" />
    </svg>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Projects"
            title="Academic & embedded projects"
            subtitle="Selected hardware and electronics projects completed during my academic journey. External links are intentionally left as placeholders until published."
          />
        </Reveal>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 90}>
              <article className="card project-card">
                <div
                  className={`project-card__media project-card__media--${project.motif}`}
                >
                  <span className="project-card__index">0{index + 1}</span>
                  <ProjectMotif motif={project.motif} />
                </div>

                <div className="project-card__body">
                  <p className="project-card__category">{project.category}</p>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__summary">{project.summary}</p>

                  <div className="project-card__tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="project-card__placeholder">
                    <LinkPlaceholderIcon />
                    <span>{project.linkNote}</span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

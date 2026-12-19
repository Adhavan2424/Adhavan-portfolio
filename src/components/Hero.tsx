import { PROFILE } from '../data/portfolio';
import {
  ArrowDownIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';

interface HeroProps {
  onOpenEmail: () => void;
}

export function Hero({ onOpenEmail }: HeroProps) {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <div className="hero__eyebrow">
              <span className="hero__pulse" aria-hidden="true" />
              <span>
                {PROFILE.company} · {PROFILE.focus}
              </span>
            </div>

            <h1 className="hero__title">{PROFILE.name}</h1>

            <p className="hero__role">
              <span>{PROFILE.role}</span>
              <span className="hero__role-sep" aria-hidden="true">
                /
              </span>
              <span className="hero__role-sub">{PROFILE.focus}</span>
            </p>

            <p className="hero__intro">{PROFILE.heroIntro}</p>

            <div className="hero__actions">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="btn btn-primary"
              >
                <DownloadIcon />
                <span>Download Resume</span>
              </a>

              <a href="#contact" className="btn btn-secondary">
                <MailIcon />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero__socials" aria-label="Social links">
              <span className="hero__social-label">Connect</span>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon />
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
                aria-label="GitHub profile"
              >
                <GitHubIcon />
              </a>
              <button
                type="button"
                onClick={onOpenEmail}
                className="icon-link"
                aria-label="Send email to adhavan0908@gmail.com"
              >
                <MailIcon />
              </button>
            </div>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <div className="hero-emblem">
              <svg
                className="hero-emblem__svg"
                viewBox="0 0 240 240"
                fill="none"
              >
                <defs>
                  <linearGradient id="ringGrad" x1="20" y1="20" x2="220" y2="220" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#6366f1" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.8" />
                  </linearGradient>
                </defs>

                <circle
                  cx="120"
                  cy="120"
                  r="98"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
                <g className="hero-emblem__ring-spin">
                  <circle
                    cx="120"
                    cy="120"
                    r="86"
                    stroke="url(#ringGrad)"
                    strokeWidth="1.4"
                    strokeDasharray="6 10"
                  />
                  <circle cx="120" cy="34" r="4" fill="#a78bfa" />
                  <circle cx="195" cy="162" r="3.5" fill="#60a5fa" />
                  <circle cx="45" cy="162" r="3" fill="#818cf8" />
                </g>
                <circle
                  cx="120"
                  cy="120"
                  r="64"
                  stroke="rgba(167,139,250,0.22)"
                  strokeWidth="1"
                />
                <path
                  d="M120 22v16M120 202v16M22 120h16M202 120h16"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>

              <div className="hero-emblem__center">
                <span className="hero-emblem__initials">{PROFILE.initials}</span>
                <span className="hero-emblem__caption">Quality · Systems</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll-cue" aria-label="Scroll to About section">
        <span>Scroll</span>
        <ArrowDownIcon />
      </a>
    </section>
  );
}

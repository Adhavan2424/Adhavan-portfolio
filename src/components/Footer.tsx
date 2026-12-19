import { PROFILE } from '../data/portfolio';
import { ArrowUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

interface FooterProps {
  onOpenEmail: () => void;
}

export function Footer({ onOpenEmail }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__copy">
            © {currentYear} {PROFILE.name}. All rights reserved.
          </p>
          <p className="footer__sub">
            {PROFILE.role} · {PROFILE.focus} · {PROFILE.company}
          </p>
        </div>

        <div className="footer__right">
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-link"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-link"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <button
            type="button"
            onClick={onOpenEmail}
            className="icon-link"
            aria-label="Email"
          >
            <MailIcon />
          </button>
          <a href="#home" className="back-to-top" aria-label="Back to top">
            <ArrowUpIcon />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

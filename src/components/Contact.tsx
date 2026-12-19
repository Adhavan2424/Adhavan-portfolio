import { useState } from 'react';
import { PROFILE } from '../data/portfolio';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface ContactProps {
  onOpenEmail: () => void;
}

export function Contact({ onOpenEmail }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.contact.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="08"
            eyebrow="Contact"
            title="Let’s connect"
            subtitle="Feel free to reach out on LinkedIn, explore my GitHub, or send an email."
          />
        </Reveal>

        <div className="contact-layout">
          <Reveal delay={60}>
            <div className="card contact-intro">
              <h3 className="contact-intro__title">Always glad to connect and learn</h3>
              <p className="contact-intro__text">
                Whether you want to talk about quality engineering, manual testing
                practices, embedded electronics, or simply say hello, I would be
                happy to hear from you.
              </p>

              <div className="contact-intro__actions">
                <button
                  type="button"
                  onClick={onOpenEmail}
                  className="btn btn-primary"
                >
                  <MailIcon />
                  <span>Send an Email</span>
                </button>

                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="btn btn-secondary"
                >
                  <DownloadIcon />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={130}>
            <div className="contact-cards">
              <div className="card contact-card">
                <button
                  type="button"
                  onClick={onOpenEmail}
                  className="contact-card__link contact-card__link--btn"
                >
                  <span className="contact-card__icon" aria-hidden="true">
                    <MailIcon />
                  </span>
                  <span className="contact-card__text">
                    <span className="contact-card__label">Email</span>
                    <span className="contact-card__value">
                      {PROFILE.contact.email}
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`copy-btn ${copied ? 'copy-btn--copied' : ''}`}
                  aria-label="Copy email address"
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="card contact-card"
              >
                <span className="contact-card__link">
                  <span
                    className="contact-card__icon contact-card__icon--blue"
                    aria-hidden="true"
                  >
                    <LinkedInIcon />
                  </span>
                  <span className="contact-card__text">
                    <span className="contact-card__label">LinkedIn</span>
                    <span className="contact-card__value">
                      {PROFILE.contact.linkedinHandle}
                    </span>
                  </span>
                </span>
                <ArrowUpRightIcon className="contact-card__arrow" />
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="card contact-card"
              >
                <span className="contact-card__link">
                  <span className="contact-card__icon" aria-hidden="true">
                    <GitHubIcon />
                  </span>
                  <span className="contact-card__text">
                    <span className="contact-card__label">GitHub</span>
                    <span className="contact-card__value">
                      {PROFILE.contact.githubHandle}
                    </span>
                  </span>
                </span>
                <ArrowUpRightIcon className="contact-card__arrow" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

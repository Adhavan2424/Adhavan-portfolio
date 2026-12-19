import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  MailIcon,
} from './Icons';

interface EmailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EmailModal({ isOpen, onClose }: EmailModalProps) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedSubject = subject.trim();
  const trimmedMessage = message.trim();

  const mailtoParams = new URLSearchParams();
  if (trimmedSubject) mailtoParams.set('subject', trimmedSubject);
  if (trimmedMessage) mailtoParams.set('body', trimmedMessage);
  const mailtoQuery = mailtoParams.toString();
  const mailtoHref = `mailto:${PROFILE.contact.email}${mailtoQuery ? `?${mailtoQuery}` : ''}`;

  const gmailParams = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: PROFILE.contact.email,
  });
  if (trimmedSubject) gmailParams.set('su', trimmedSubject);
  if (trimmedMessage) gmailParams.set('body', trimmedMessage);
  const gmailHref = `https://mail.google.com/mail/?${gmailParams.toString()}`;

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleCopyEmail = async () => {
    await copyText(PROFILE.contact.email);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyDraft = async () => {
    const parts = [`To: ${PROFILE.contact.email}`];
    if (trimmedSubject) parts.push(`Subject: ${trimmedSubject}`);
    if (trimmedMessage) parts.push('', trimmedMessage);
    await copyText(parts.join('\n'));
    setCopiedDraft(true);
    window.setTimeout(() => setCopiedDraft(false), 2200);
  };

  return (
    <div
      className="email-modal-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="email-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="email-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="email-modal__header">
          <div className="email-modal__title-group">
            <span className="email-modal__badge" aria-hidden="true">
              <MailIcon />
            </span>
            <div>
              <h2 id="email-modal-title" className="email-modal__title">
                Send an Email
              </h2>
              <p className="email-modal__subtitle">
                Choose Gmail in your browser, your default mail app, or copy the address.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="email-modal__close"
            aria-label="Close email dialog"
            onClick={onClose}
          >
            <CloseIcon width="18" height="18" />
          </button>
        </div>

        <div className="email-modal__address">
          <span className="email-modal__address-value">
            {PROFILE.contact.email}
          </span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`copy-btn ${copiedEmail ? 'copy-btn--copied' : ''}`}
          >
            {copiedEmail ? <CheckIcon /> : <CopyIcon />}
            <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="email-modal__fields">
          <label className="email-modal__field">
            <span className="email-modal__label">Subject (optional)</span>
            <input
              type="text"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="Hello Adhavan"
              className="email-modal__input"
            />
          </label>

          <label className="email-modal__field">
            <span className="email-modal__label">Message (optional)</span>
            <textarea
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write your message here — it will pre-fill Gmail or your mail app."
              className="email-modal__input email-modal__textarea"
            />
          </label>
        </div>

        <div className="email-modal__actions">
          <a
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>Open in Gmail</span>
            <ArrowUpRightIcon />
          </a>

          <a href={mailtoHref} className="btn btn-secondary">
            <MailIcon />
            <span>Default Mail App</span>
          </a>

          {(trimmedSubject || trimmedMessage) && (
            <button
              type="button"
              onClick={handleCopyDraft}
              className={`btn btn-secondary ${copiedDraft ? 'email-modal__draft-copied' : ''}`}
            >
              {copiedDraft ? <CheckIcon /> : <CopyIcon />}
              <span>{copiedDraft ? 'Draft Copied' : 'Copy Draft'}</span>
            </button>
          )}
        </div>

        <p className="email-modal__hint">
          Tip: If your device does not have a default mail client configured,
          use <strong>Open in Gmail</strong> or <strong>Copy</strong> above.
        </p>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { CloseIcon, DownloadIcon, MenuIcon } from './Icons';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1060) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled || menuOpen ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#home" className="navbar__brand" onClick={closeMenu}>
            <span className="navbar__monogram" aria-hidden="true">
              {PROFILE.initials}
            </span>
            <span className="navbar__brand-text">{PROFILE.name}</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`navbar__link ${
                      activeSection === item.id ? 'navbar__link--active' : ''
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="btn btn-secondary btn-sm"
            >
              <DownloadIcon />
              <span>Resume</span>
            </a>

            <button
              type="button"
              className="navbar__toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <CloseIcon width="20" height="20" /> : <MenuIcon width="20" height="20" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu-backdrop ${menuOpen ? 'mobile-menu-backdrop--open' : ''}`}
        aria-hidden="true"
        onClick={closeMenu}
      />

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-menu__list">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                tabIndex={menuOpen ? 0 : -1}
                className={`mobile-menu__link ${
                  activeSection === item.id ? 'mobile-menu__link--active' : ''
                }`}
                onClick={closeMenu}
              >
                <span>{item.label}</span>
                <span className="mobile-menu__index">0{idx + 1}</span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href={PROFILE.resumePath}
          download={PROFILE.resumeFilename}
          tabIndex={menuOpen ? 0 : -1}
          className="btn btn-primary mobile-menu__cta"
          onClick={closeMenu}
        >
          <DownloadIcon />
          <span>Download Resume</span>
        </a>
      </nav>
    </>
  );
}

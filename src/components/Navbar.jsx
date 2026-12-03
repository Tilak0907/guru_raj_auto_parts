import { useEffect, useState } from 'react';
import { Menu, X, Phone, MapPin, Zap, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/businessData';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      {/* Desktop Business Utility Bar */}
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <div className="utility-bar__items">
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="utility-bar__item"
            >
              <MapPin size={14} aria-hidden="true" />
              <span>{BUSINESS_INFO.fullAddress}</span>
            </a>
            <span className="utility-bar__divider" aria-hidden="true" />
            <span className="utility-bar__item utility-bar__corp">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{BUSINESS_INFO.corpNumber}</span>
            </span>
          </div>
          <div className="utility-bar__items">
            <span className="utility-bar__pulse">
              <span className="status-dot" aria-hidden="true" />
              Doorstep Mobile Service • Toronto &amp; GTA
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="navbar-wrap">
        <div className="container navbar">
          <a href="#top" className="brand" onClick={handleLinkClick}>
            <span className="brand__emblem" aria-hidden="true">
              <Zap size={20} strokeWidth={2.4} />
            </span>
            <span className="brand__text">
              <span className="brand__name">{BUSINESS_INFO.name}</span>
              <span className="brand__sub">Auto Electrical &amp; OEM Parts</span>
            </span>
          </a>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            <ul className="nav-desktop__list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="nav-desktop__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <a href={BUSINESS_INFO.phoneHref} className="nav-call-btn">
              <Phone size={15} aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a href="#contact" className="btn btn--primary nav-book-btn">
              Book Doorstep
            </a>

            <button
              type="button"
              className={`hamburger-btn ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      </header>

      {/* Mobile Drawer & Backdrop (rendered outside header so backdrop-filter does not trap fixed positioning) */}
      <div
        className={`mobile-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer__head">
          <div className="brand">
            <span className="brand__emblem" aria-hidden="true">
              <Zap size={18} strokeWidth={2.4} />
            </span>
            <span className="brand__text">
              <span className="brand__name">{BUSINESS_INFO.shortName}</span>
              <span className="brand__sub">{BUSINESS_INFO.corpNumber}</span>
            </span>
          </div>
          <button
            type="button"
            className="mobile-drawer__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="mobile-drawer__nav">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="mobile-drawer__link"
                  onClick={handleLinkClick}
                >
                  <span>{link.label}</span>
                  <span className="mobile-drawer__arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-drawer__footer">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="btn btn--primary mobile-drawer__cta"
            onClick={handleLinkClick}
          >
            <Phone size={18} aria-hidden="true" />
            Call {BUSINESS_INFO.phoneDisplay}
          </a>
          <a
            href="#contact"
            className="btn btn--secondary-dark mobile-drawer__cta"
            onClick={handleLinkClick}
          >
            Request Doorstep Service
          </a>

          <div className="mobile-drawer__meta">
            <p>
              <strong>Owner:</strong> {BUSINESS_INFO.owner}
            </p>
            <p>
              <strong>Address:</strong> {BUSINESS_INFO.fullAddress}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}


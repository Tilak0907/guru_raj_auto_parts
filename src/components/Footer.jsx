import { Zap, Phone, MapPin, CalendarCheck } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/businessData';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#top" className="brand">
              <span className="brand__emblem" aria-hidden="true">
                <Zap size={20} strokeWidth={2.4} />
              </span>
              <span className="brand__text">
                <span className="brand__name">{BUSINESS_INFO.name}</span>
                <span className="brand__sub">{BUSINESS_INFO.corpNumber}</span>
              </span>
            </a>
            <p className="footer-desc">
              Toronto’s mobile automotive electrical specialists and OEM-grade auto parts supplier.
              Led by {BUSINESS_INFO.owner}, delivering accurate diagnostics and doorstep repair
              across the GTA.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Toronto &amp; GTA Zones</h4>
            <ul className="footer-zones">
              {BUSINESS_INFO.serviceZones.map((zone) => (
                <li key={zone}>{zone}</li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Business Details</h4>
            <div className="footer-contact">
              <p>
                <strong>Owner:</strong> {BUSINESS_INFO.owner}
              </p>
              <p>
                <strong>Entity:</strong> {BUSINESS_INFO.corpNumber}
              </p>
              <a href={BUSINESS_INFO.phoneHref} className="footer-contact__link">
                <Phone size={14} aria-hidden="true" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-contact__link"
              >
                <MapPin size={14} aria-hidden="true" />
                {BUSINESS_INFO.fullAddress}
              </a>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>
            © {CURRENT_YEAR} {BUSINESS_INFO.name} ({BUSINESS_INFO.corpNumber}). All rights reserved.
          </span>
          <span>15 Terryhill Crescent, Toronto, ON M1S 3X2</span>
        </div>
      </footer>

      {/* Thumb-friendly Floating Mobile Action Dock */}
      <div className="mobile-sticky-bar" aria-label="Quick Mobile Actions">
        <a href={BUSINESS_INFO.phoneHref} className="mobile-sticky-bar__call">
          <span className="mobile-sticky-bar__icon" aria-hidden="true">
            <Phone size={15} />
          </span>
          <span>Call 647-962-9685</span>
        </a>
        <a href="#contact" className="mobile-sticky-bar__book">
          <CalendarCheck size={15} aria-hidden="true" />
          <span>Book Doorstep</span>
        </a>
      </div>
    </>
  );
}

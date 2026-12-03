import { Phone, ArrowRight, ShieldCheck, Truck, Cpu, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__glow hero__glow--amber" aria-hidden="true" />
      <div className="hero__glow hero__glow--cyan" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="section-eyebrow section-eyebrow--dark">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>{BUSINESS_INFO.corpNumber} • Toronto &amp; GTA</span>
          </div>

          <h1 className="hero__title">
            Precision Auto Electricals &amp;{' '}
            <span className="hero__title-accent">Doorstep Parts Supply</span>
          </h1>

          <p className="hero__lead">
            Led by <strong>{BUSINESS_INFO.owner}</strong>,{' '}
            <strong>{BUSINESS_INFO.name}</strong> brings dealer-grade electrical diagnostics,
            alternator &amp; starter repair, wiring restoration, and OEM-spec auto parts directly
            to your driveway, office, or roadside across Toronto.
          </p>

          <div className="hero__ctas">
            <a href="#contact" className="btn btn--primary">
              Request Doorstep Service
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href={BUSINESS_INFO.phoneHref} className="btn btn--secondary-dark">
              <Phone size={17} aria-hidden="true" />
              Call {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>

          <ul className="hero__highlights">
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Same-Day Mobile Dispatch</span>
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>OEM-Grade Electrical Parts</span>
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>All Makes &amp; Commercial Vans</span>
            </li>
          </ul>
        </div>

        <div className="hero__media">
          <div className="hero__image-frame">
            <img
              src="/images/hero-electrical.jpg"
              alt="Automotive electrical specialist inspecting engine bay wiring with a diagnostic tablet and multimeter"
              className="hero__image"
            />
            <div className="hero__image-overlay" aria-hidden="true" />

            <div className="hero-badge hero-badge--top">
              <Cpu size={18} className="hero-badge__icon-cyan" aria-hidden="true" />
              <div>
                <span className="hero-badge__label">Live ECU &amp; Circuit Testing</span>
                <span className="hero-badge__sub">Oscilloscope &amp; OBD-II Diagnostics</span>
              </div>
            </div>

            <div className="hero-badge hero-badge--bottom">
              <Truck size={18} className="hero-badge__icon-amber" aria-hidden="true" />
              <div>
                <span className="hero-badge__label">Mobile Van Dispatched From</span>
                <span className="hero-badge__sub">{BUSINESS_INFO.fullAddress}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Stats Strip */}
      <div className="container hero-metrics">
        <div className="hero-metric">
          <span className="hero-metric__value">45–60 min</span>
          <span className="hero-metric__label">Average Scarborough &amp; GTA Dispatch</span>
        </div>
        <div className="hero-metric">
          <span className="hero-metric__value">100%</span>
          <span className="hero-metric__label">Circuit-Verified Before Part Swap</span>
        </div>
        <div className="hero-metric">
          <span className="hero-metric__value">12–36 Mo</span>
          <span className="hero-metric__label">Parts &amp; Workmanship Warranty</span>
        </div>
        <div className="hero-metric">
          <span className="hero-metric__value">7 Days</span>
          <span className="hero-metric__label">Mobile &amp; On-Call Electrical Support</span>
        </div>
      </div>
    </section>
  );
}


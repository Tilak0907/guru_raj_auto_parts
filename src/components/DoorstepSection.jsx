import { Truck, MapPin, Phone, Clock } from 'lucide-react';
import { BUSINESS_INFO, DOORSTEP_STEPS } from '../data/businessData';
import './DoorstepSection.css';

export default function DoorstepSection() {
  return (
    <section id="doorstep" className="doorstep-section">
      <div className="container doorstep-grid">
        {/* Left Visual Column */}
        <div className="doorstep-media">
          <div className="doorstep-photo-wrap">
            <img
              src="/images/doorstep-service.jpg"
              alt="Mobile electrical technician repairing a sedan at a Toronto residential driveway next to the service van"
              className="doorstep-photo"
              loading="lazy"
            />
            <div className="doorstep-floating-card">
              <div className="doorstep-floating-card__head">
                <Clock size={16} aria-hidden="true" />
                <span>Zero Towing Needed</span>
              </div>
              <p>
                We bring diagnostics, alternators, starters, AGM batteries &amp; wiring tools
                straight to your driveway or workplace.
              </p>
            </div>
          </div>

          <div className="coverage-box">
            <div className="coverage-box__title">
              <MapPin size={16} aria-hidden="true" />
              <span>Doorstep Coverage Across Toronto &amp; GTA</span>
            </div>
            <div className="coverage-pills">
              {BUSINESS_INFO.serviceZones.map((zone) => (
                <span key={zone} className="coverage-pill">
                  {zone}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Workflow Column */}
        <div className="doorstep-content">
          <span className="section-eyebrow section-eyebrow--dark">
            <Truck size={14} aria-hidden="true" />
            Doorstep Mobile Working
          </span>
          <h2 className="section-title doorstep-title">
            Workshop-Grade Auto Electrical Repair Right at Your Doorstep
          </h2>
          <p className="section-subtitle doorstep-subtitle">
            Stranded with a dead battery, failing alternator, or electrical no-start? Skip the
            tow truck and multi-day shop queue. We service your vehicle on-site wherever it is
            parked.
          </p>

          <div className="doorstep-steps">
            {DOORSTEP_STEPS.map((item) => (
              <div key={item.step} className="doorstep-step">
                <span className="doorstep-step__num">{item.step}</span>
                <div>
                  <h3 className="doorstep-step__title">{item.title}</h3>
                  <p className="doorstep-step__desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="doorstep-actions">
            <a href="#contact" className="btn btn--primary">
              Schedule Doorstep Visit
            </a>
            <a href={BUSINESS_INFO.phoneHref} className="btn btn--secondary-dark">
              <Phone size={17} aria-hidden="true" />
              Dispatch Now: {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


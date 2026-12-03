import {
  Zap,
  Power,
  BatteryCharging,
  Cpu,
  Cable,
  Lightbulb,
  Check,
  AlertTriangle,
  ArrowUpRight,
} from 'lucide-react';
import { ELECTRICAL_SERVICES, SYMPTOM_QUICK_MATCH } from '../data/businessData';
import './ServicesSection.css';

const SERVICE_ICONS = {
  'alternator-charging': Zap,
  'starters-ignition': Power,
  'battery-parasitic': BatteryCharging,
  'ecu-diagnostics': Cpu,
  'wiring-harness': Cable,
  'lighting-sensors': Lightbulb,
};

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="services-header">
          <div>
            <span className="section-eyebrow section-eyebrow--light">
              <Zap size={14} aria-hidden="true" />
              Automotive Electrical Specialists
            </span>
            <h2 className="section-title services-title">
              Complete Vehicle Electricals &amp; Pinpoint Diagnostics
            </h2>
            <p className="section-subtitle services-subtitle">
              Modern vehicles run on complex networks of sensors, ECUs, and high-current charging
              circuits. We isolate the exact root fault first—saving you from expensive guesswork
              part swaps.
            </p>
          </div>
        </div>

        <div className="services-grid">
          {ELECTRICAL_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Zap;
            return (
              <article key={service.id} className="service-card">
                <div className="service-card__top">
                  <div className="service-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <span className="service-card__tag">{service.tag}</span>
                </div>

                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>

                <ul className="service-card__list">
                  {service.highlights.map((item) => (
                    <li key={item}>
                      <Check size={15} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="service-card__link"
                  onClick={() => onSelectService(service.title)}
                >
                  <span>Book this service</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>

        {/* Interactive Symptom Matcher */}
        <div className="symptom-panel">
          <div className="symptom-panel__intro">
            <div className="symptom-panel__badge">
              <AlertTriangle size={16} aria-hidden="true" />
              <span>Quick Electrical Symptom Checker</span>
            </div>
            <h3>Not sure what failed? Pick what your vehicle is doing:</h3>
            <p>
              Tap a symptom to pre-fill your doorstep inspection request with our recommended
              diagnostic check.
            </p>
          </div>

          <div className="symptom-panel__grid">
            {SYMPTOM_QUICK_MATCH.map((item) => (
              <a
                key={item.symptom}
                href="#contact"
                className="symptom-card"
                onClick={() =>
                  onSelectService(`${item.recommendedService} (${item.symptom})`)
                }
              >
                <span className="symptom-card__title">{item.symptom}</span>
                <span className="symptom-card__cause">{item.likelyCause}</span>
                <span className="symptom-card__action">
                  Check {item.recommendedService} →
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


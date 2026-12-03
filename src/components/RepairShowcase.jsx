import { Wrench, Gauge, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import './RepairShowcase.css';

const REPAIR_STANDARDS = [
  {
    icon: Gauge,
    title: 'Test-First Electrical Diagnostics',
    desc: 'We verify voltage drop, ground integrity, and oscilloscope signal waveforms before recommending any replacement part.',
  },
  {
    icon: Wrench,
    title: 'Factory-Spec Soldering & Weatherproofing',
    desc: 'Every harness splice uses adhesive-lined heat-shrink tubing and OEM-grade terminals built for Toronto road salt and winter slush.',
  },
  {
    icon: ShieldCheck,
    title: 'Direct Owner Accountability',
    desc: `Operated by ${BUSINESS_INFO.owner} under ${BUSINESS_INFO.corpNumber}—you get honest diagnostics and clear upfront quotes.`,
  },
];

export default function RepairShowcase() {
  return (
    <section id="in-action" className="repair-section">
      <div className="container">
        <div className="repair-top">
          <div className="repair-intro">
            <span className="section-eyebrow section-eyebrow--light">
              <Wrench size={14} aria-hidden="true" />
              Technicians in Action
            </span>
            <h2 className="section-title repair-title">
              Real Electrical Craftsmanship, Not Guesswork
            </h2>
            <p className="section-subtitle repair-subtitle">
              From complex under-hood wiring looms to two-person alternator and ECU bench checks,
              our technicians treat every vehicle’s electrical architecture with precision.
            </p>
          </div>
          <div className="repair-badge-card">
            <CheckCircle2 size={20} aria-hidden="true" />
            <div>
              <strong>Clean Workmanship Guarantee</strong>
              <span>Protective fender covers, proper torque specs &amp; post-repair OBD scan</span>
            </div>
          </div>
        </div>

        <div className="repair-gallery">
          <figure className="repair-feature-card repair-feature-card--large">
            <img
              src="/images/technicians-repairing.jpg"
              alt="Two automotive electrical technicians testing an open engine bay with a multimeter and diagnostic scanner"
              loading="lazy"
            />
            <figcaption className="repair-caption">
              <span className="repair-caption__tag">Dual-Tech Diagnostics</span>
              <h3>Under-Hood Alternator, Harness &amp; Live Scanner Inspection</h3>
              <p>
                Combining hands-on multimeter probing with bidirectional scanner telemetry to trace
                charging drops, intermittent relays, and sensor faults in minutes.
              </p>
            </figcaption>
          </figure>

          <figure className="repair-feature-card">
            <img
              src="/images/diagnostics-wiring.svg"
              alt="Automotive ECU control unit, weatherproof Deutsch connector, and wiring loom diagnostic illustration"
              loading="lazy"
            />
            <figcaption className="repair-caption">
              <span className="repair-caption__tag">Loom &amp; Fuse Box Work</span>
              <h3>ECU Connectors, Relays &amp; Sealed Wiring Repairs</h3>
              <p>
                Restoring corroded pins, melted headlight plugs, and rodent-damaged harnesses to
                factory reliability.
              </p>
            </figcaption>
          </figure>
        </div>

        <div className="repair-standards">
          {REPAIR_STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="repair-standard-card">
                <div className="repair-standard-card__icon" aria-hidden="true">
                  <Icon size={20} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

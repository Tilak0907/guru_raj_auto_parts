import { useState } from 'react';
import { PackageCheck, Shield, PhoneCall, ArrowRight } from 'lucide-react';
import { AUTO_PARTS_CATALOG, BUSINESS_INFO } from '../data/businessData';
import './AutoPartsSection.css';

const CATEGORIES = [
  'All Parts',
  'Charging & Starting',
  'Batteries & Power',
  'Ignition & Sensors',
  'Lighting & Wiring',
];

export default function AutoPartsSection({ onRequestPart }) {
  const [activeCategory, setActiveCategory] = useState('All Parts');

  const filteredParts =
    activeCategory === 'All Parts'
      ? AUTO_PARTS_CATALOG
      : AUTO_PARTS_CATALOG.filter((part) => part.category === activeCategory);

  return (
    <section id="auto-parts" className="parts-section">
      <div className="container">
        <div className="parts-header">
          <div>
            <span className="section-eyebrow section-eyebrow--dark">
              <PackageCheck size={14} aria-hidden="true" />
              Auto Parts &amp; OEM Electrical Supply
            </span>
            <h2 className="section-title parts-title">
              Stocked OEM-Grade Auto Electrical Parts
            </h2>
            <p className="section-subtitle parts-subtitle">
              No waiting days for backordered components. We supply and install tested alternators,
              starters, AGM batteries, ignition coils, sensors, and lighting modules for domestic,
              Asian, and European vehicles.
            </p>
          </div>

          <a href={BUSINESS_INFO.phoneHref} className="btn btn--secondary-dark parts-call-cta">
            <PhoneCall size={17} aria-hidden="true" />
            Check Part Stock: {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>

        {/* Category Filter Pills */}
        <div className="parts-filters" role="tablist" aria-label="Filter auto parts by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`parts-filter-btn ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Parts Grid */}
        <div className="parts-grid">
          {filteredParts.map((part) => (
            <article key={part.id} className="part-card">
              <div className="part-card__media">
                <img src={part.image} alt={part.name} loading="lazy" />
                <span className="part-card__code">{part.partCode}</span>
              </div>

              <div className="part-card__body">
                <span className="part-card__cat">{part.category}</span>
                <h3 className="part-card__name">{part.name}</h3>
                <p className="part-card__desc">{part.description}</p>

                <div className="part-card__specs">
                  <div>
                    <span className="part-spec-label">Fitment</span>
                    <span className="part-spec-value">{part.compatibility}</span>
                  </div>
                  <div className="part-warranty">
                    <Shield size={14} aria-hidden="true" />
                    <span>{part.warranty}</span>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="part-card__cta"
                  onClick={() => onRequestPart(`Part Inquiry: ${part.name} (${part.partCode})`)}
                >
                  <span>Order or Check Vehicle Fitment</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


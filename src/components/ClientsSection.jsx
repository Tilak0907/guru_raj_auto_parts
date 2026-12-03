import { Users, Star, Building2, Car, Truck, Wrench } from 'lucide-react';
import { CLIENT_SEGMENTS, CLIENT_TESTIMONIALS } from '../data/businessData';
import './ClientsSection.css';

const SEGMENT_ICONS = [Car, Truck, Building2, Wrench];

export default function ClientsSection() {
  return (
    <section id="clients" className="clients-section">
      <div className="container">
        <div className="clients-header">
          <div>
            <span className="section-eyebrow section-eyebrow--light">
              <Users size={14} aria-hidden="true" />
              Clients &amp; Fleet Partners
            </span>
            <h2 className="section-title clients-title">
              Trusted by Toronto Drivers, Fleets &amp; Local Garages
            </h2>
            <p className="section-subtitle clients-subtitle">
              Whether it is a family SUV in Scarborough, a delivery fleet van in Markham, or an
              independent auto shop needing complex CAN-bus diagnostics, our clients rely on fast
              answers and dependable parts.
            </p>
          </div>
        </div>

        {/* Client Segments */}
        <div className="segments-grid">
          {CLIENT_SEGMENTS.map((segment, index) => {
            const Icon = SEGMENT_ICONS[index % SEGMENT_ICONS.length];
            return (
              <div key={segment.title} className="segment-card">
                <div className="segment-card__icon" aria-hidden="true">
                  <Icon size={20} />
                </div>
                <h3>{segment.title}</h3>
                <p>{segment.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="testimonials-grid">
          {CLIENT_TESTIMONIALS.map((item) => (
            <article key={item.name} className="testimonial-card">
              <div className="testimonial-card__stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <p className="testimonial-card__quote">“{item.quote}”</p>
              <div className="testimonial-card__meta">
                <div>
                  <strong className="testimonial-card__name">{item.name}</strong>
                  <span className="testimonial-card__loc">{item.location}</span>
                </div>
                <div className="testimonial-card__vehicle">
                  <span>{item.vehicle}</span>
                  <small>{item.service}</small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


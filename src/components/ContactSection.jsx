import { useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Building,
  UserCheck,
  CheckCircle2,
  Send,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import './ContactSection.css';

export default function ContactSection({ serviceTopic, onServiceTopicChange }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicle: '',
    location: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedRequest, setSubmittedRequest] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'serviceNeeded') {
      onServiceTopicChange(value);
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!formData.vehicle.trim()) nextErrors.vehicle = 'Please include your vehicle year, make & model.';
    if (!formData.location.trim()) nextErrors.location = 'Please provide your Toronto/GTA street or postal code.';
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmittedRequest({
      ...formData,
      serviceNeeded: serviceTopic,
      createdAt: new Date().toLocaleTimeString(),
    });
  };

  const handleCopySummary = async () => {
    if (!submittedRequest) return;
    const summary = [
      `Raj Electrical & Auto Parts — Service Request`,
      `Name: ${submittedRequest.name}`,
      `Phone: ${submittedRequest.phone}`,
      `Vehicle: ${submittedRequest.vehicle}`,
      `Location: ${submittedRequest.location}`,
      `Service/Part: ${submittedRequest.serviceNeeded}`,
      submittedRequest.notes ? `Notes: ${submittedRequest.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        {/* Left Official Business Details Card */}
        <div className="contact-info">
          <span className="section-eyebrow section-eyebrow--dark">
            <Phone size={14} aria-hidden="true" />
            Direct Dispatch &amp; Parts Desk
          </span>
          <h2 className="section-title contact-title">
            Need Doorstep Repair or an Auto Electrical Part Today?
          </h2>
          <p className="section-subtitle contact-subtitle">
            Call directly for immediate mobile dispatch or send your vehicle details below to get
            part availability and an upfront quote.
          </p>

          <div className="business-card">
            <div className="business-card__item">
              <div className="business-card__icon" aria-hidden="true">
                <UserCheck size={19} />
              </div>
              <div>
                <span className="business-card__label">Business &amp; Principal</span>
                <strong className="business-card__value">{BUSINESS_INFO.name}</strong>
                <span className="business-card__sub">Owner: {BUSINESS_INFO.owner}</span>
              </div>
            </div>

            <div className="business-card__item">
              <div className="business-card__icon" aria-hidden="true">
                <Building size={19} />
              </div>
              <div>
                <span className="business-card__label">Registered Corporation</span>
                <strong className="business-card__value business-card__mono">
                  {BUSINESS_INFO.corpNumber}
                </strong>
                <span className="business-card__sub">Automotive Electrical Business</span>
              </div>
            </div>

            <div className="business-card__item">
              <div className="business-card__icon" aria-hidden="true">
                <Phone size={19} />
              </div>
              <div>
                <span className="business-card__label">Direct Phone / Mobile Dispatch</span>
                <a href={BUSINESS_INFO.phoneHref} className="business-card__phone">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <span className="business-card__sub">Tap to call directly ({BUSINESS_INFO.phoneRaw})</span>
              </div>
            </div>

            <div className="business-card__item">
              <div className="business-card__icon" aria-hidden="true">
                <MapPin size={19} />
              </div>
              <div>
                <span className="business-card__label">Base Location</span>
                <strong className="business-card__value">{BUSINESS_INFO.addressLine1}</strong>
                <span className="business-card__sub">{BUSINESS_INFO.addressLine2}</span>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="business-card__map-link"
                >
                  Open in Google Maps <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="business-card__item">
              <div className="business-card__icon" aria-hidden="true">
                <Clock size={19} />
              </div>
              <div>
                <span className="business-card__label">Service Hours</span>
                {BUSINESS_INFO.serviceHours.map((slot) => (
                  <span key={slot.days} className="business-card__hours">
                    <strong>{slot.days}:</strong> {slot.hours}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Frontend Quote & Dispatch Form */}
        <div className="contact-form-card">
          {submittedRequest ? (
            <div className="request-confirmation" role="status" aria-live="polite">
              <div className="request-confirmation__badge">
                <CheckCircle2 size={28} aria-hidden="true" />
              </div>
              <h3>Dispatch Summary Prepared</h3>
              <p>
                Because this site operates directly without external data storage, please tap below
                to call <strong>{BUSINESS_INFO.owner}</strong> directly or copy your vehicle summary
                to share over phone/text.
              </p>

              <dl className="request-summary-list">
                <div>
                  <dt>Customer</dt>
                  <dd>{submittedRequest.name} ({submittedRequest.phone})</dd>
                </div>
                <div>
                  <dt>Vehicle</dt>
                  <dd>{submittedRequest.vehicle}</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>{submittedRequest.location}</dd>
                </div>
                <div>
                  <dt>Service / Part</dt>
                  <dd>{submittedRequest.serviceNeeded}</dd>
                </div>
                {submittedRequest.notes && (
                  <div>
                    <dt>Notes</dt>
                    <dd>{submittedRequest.notes}</dd>
                  </div>
                )}
              </dl>

              <div className="request-confirmation__actions">
                <a href={BUSINESS_INFO.phoneHref} className="btn btn--primary">
                  <Phone size={17} aria-hidden="true" />
                  Call {BUSINESS_INFO.phoneDisplay} Now
                </a>
                <button
                  type="button"
                  className="btn btn--secondary-dark"
                  onClick={handleCopySummary}
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  {copied ? 'Copied Details' : 'Copy Request Summary'}
                </button>
              </div>

              <button
                type="button"
                className="request-reset-btn"
                onClick={() => setSubmittedRequest(null)}
              >
                Edit or submit another vehicle request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="dispatch-form" noValidate>
              <div className="dispatch-form__head">
                <h3>Request Doorstep Service or Part Quote</h3>
                <p>Fill out your vehicle &amp; location details for rapid turnaround.</p>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="req-name">Full Name *</label>
                  <input
                    id="req-name"
                    name="name"
                    type="text"
                    placeholder="e.g., Alex Fernando"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="req-phone">Phone Number *</label>
                  <input
                    id="req-phone"
                    name="phone"
                    type="tel"
                    placeholder="e.g., 416-555-0192"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="req-vehicle">Vehicle (Year / Make / Model) *</label>
                  <input
                    id="req-vehicle"
                    name="vehicle"
                    type="text"
                    placeholder="e.g., 2019 Honda CR-V EX"
                    value={formData.vehicle}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.vehicle)}
                  />
                  {errors.vehicle && <span className="field-error">{errors.vehicle}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="req-location">Doorstep Address / Postal Code *</label>
                  <input
                    id="req-location"
                    name="location"
                    type="text"
                    placeholder="e.g., Scarborough M1S or Markham"
                    value={formData.location}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.location)}
                  />
                  {errors.location && <span className="field-error">{errors.location}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="req-service">Service or Auto Part Needed</label>
                <input
                  id="req-service"
                  name="serviceNeeded"
                  type="text"
                  value={serviceTopic}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="req-notes">Electrical Symptoms / Part Notes (Optional)</label>
                <textarea
                  id="req-notes"
                  name="notes"
                  rows="3"
                  placeholder="Describe dashboard lights, no-crank clicks, battery drain, or part number..."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn--primary dispatch-submit-btn">
                <Send size={17} aria-hidden="true" />
                Prepare Doorstep Dispatch Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

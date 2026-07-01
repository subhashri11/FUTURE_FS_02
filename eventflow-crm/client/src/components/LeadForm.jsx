import { useState } from 'react';
import { EVENT_TYPES, LEAD_SOURCES, LEAD_STATUSES } from '../utils/constants';
import '../styles/LeadForm.css';

const emptyForm = {
  clientName: '',
  companyName: '',
  email: '',
  phone: '',
  eventType: 'Wedding',
  eventDate: '',
  venue: '',
  guestCount: '',
  budget: '',
  leadSource: 'Website',
  status: 'New',
  notes: '',
};

const toInputDate = (value) => {
  if (!value) return '';
  return new Date(value).toISOString().split('T')[0];
};

// Shared form used for both creating and editing a lead. The parent owns
// submission (create vs update) via onSubmit; this component only validates
// and shapes the payload.
const LeadForm = ({ initialValues, onSubmit, submitting, submitLabel = 'Save Lead' }) => {
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    ...initialValues,
    eventDate: toInputDate(initialValues?.eventDate),
    guestCount: initialValues?.guestCount ?? '',
    budget: initialValues?.budget ?? '',
  }));
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.clientName.trim()) newErrors.clientName = 'Client name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!form.eventDate) newErrors.eventDate = 'Event date is required';
    if (form.budget === '' || Number(form.budget) < 0) newErrors.budget = 'Enter a valid budget';
    if (form.guestCount !== '' && Number(form.guestCount) < 0) newErrors.guestCount = 'Guest count cannot be negative';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...form,
      guestCount: form.guestCount === '' ? 0 : Number(form.guestCount),
      budget: Number(form.budget),
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="lead-form">
      <div className="form-section">
        <h4>Client Information</h4>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="clientName">Client Name *</label>
            <input
              id="clientName" name="clientName" className={`form-control ${errors.clientName ? 'error' : ''}`}
              value={form.clientName} onChange={handleChange} placeholder="Jane Doe"
            />
            {errors.clientName && <span className="field-error">{errors.clientName}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="companyName">Company Name</label>
            <input
              id="companyName" name="companyName" className="form-control"
              value={form.companyName} onChange={handleChange} placeholder="Optional"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email" name="email" type="email" className={`form-control ${errors.email ? 'error' : ''}`}
              value={form.email} onChange={handleChange} placeholder="jane@example.com"
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              id="phone" name="phone" className={`form-control ${errors.phone ? 'error' : ''}`}
              value={form.phone} onChange={handleChange} placeholder="+1 555 010 2030"
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h4>Event Details</h4>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="eventType">Event Type *</label>
            <select id="eventType" name="eventType" className="form-control" value={form.eventType} onChange={handleChange}>
              {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="eventDate">Event Date *</label>
            <input
              id="eventDate" name="eventDate" type="date" className={`form-control ${errors.eventDate ? 'error' : ''}`}
              value={form.eventDate} onChange={handleChange}
            />
            {errors.eventDate && <span className="field-error">{errors.eventDate}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="venue">Venue</label>
            <input id="venue" name="venue" className="form-control" value={form.venue} onChange={handleChange} placeholder="Optional" />
          </div>
          <div className="form-group">
            <label htmlFor="guestCount">Guest Count</label>
            <input
              id="guestCount" name="guestCount" type="number" min="0" className={`form-control ${errors.guestCount ? 'error' : ''}`}
              value={form.guestCount} onChange={handleChange} placeholder="0"
            />
            {errors.guestCount && <span className="field-error">{errors.guestCount}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="budget">Budget (USD) *</label>
            <input
              id="budget" name="budget" type="number" min="0" className={`form-control ${errors.budget ? 'error' : ''}`}
              value={form.budget} onChange={handleChange} placeholder="5000"
            />
            {errors.budget && <span className="field-error">{errors.budget}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="leadSource">Lead Source</label>
            <select id="leadSource" name="leadSource" className="form-control" value={form.leadSource} onChange={handleChange}>
              {LEAD_SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="form-section">
        <h4>Status &amp; Notes</h4>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" className="form-control" value={form.status} onChange={handleChange}>
              {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div />
        </div>
        <div className="form-group">
          <label htmlFor="notes">Initial Note</label>
          <textarea
            id="notes" name="notes" className="form-control" rows={3}
            value={form.notes} onChange={handleChange} placeholder="Anything to remember about this lead…"
          />
          <span className="hint">Optional — you can add more notes after creating the lead.</span>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-accent" disabled={submitting}>
          {submitting ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default LeadForm;

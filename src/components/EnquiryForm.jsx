import { useState } from 'react';
import { KEYS, addToList } from '../lib/storage';
import { courses } from '../data/courses';
import { serviceGroups } from '../data/services';
import Icon from './Icon';

const blank = { name: '', email: '', phone: '', city: 'Pune', interest: '', mode: 'Online', message: '' };

/* One form used across the site. `variant` decides which fields show:
   'course' | 'service' | 'general' | 'demo' */
/* `short` trims the form to name, mobile and course — used where vertical space is
   tight, such as the hero card. Email is optional in that mode. */
export default function EnquiryForm({ variant = 'general', preset = '', title, compact = false, short = false, onDone }) {
  const [form, setForm] = useState({ ...blank, interest: preset });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!short && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, ''))) e.phone = 'Enter a valid 10-digit mobile number.';
    if (variant !== 'general' && !form.interest) e.interest = 'Please choose one option.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    // Demo site: leads are stored locally and shown in the admin dashboard.
    setTimeout(() => {
      addToList(variant === 'demo' ? KEYS.bookings : KEYS.leads, { ...form, type: variant, source: window.location.pathname });
      setBusy(false);
      setSent(true);
      onDone?.(form);
    }, 500);
  };

  if (sent) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <div className="success-pop" aria-hidden><Icon name="check" size={40} /></div>
        <h3 style={{ marginTop: 12 }}>Thank you, {form.name.split(' ')[0]}!</h3>
        <p className="muted">
          Your enquiry has been recorded. A counsellor will call you on {form.phone} within one working day.
        </p>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <a className="btn sm" href={`https://wa.me/919876543210?text=${encodeURIComponent(`Hi Real-Tech, I just submitted an enquiry about ${form.interest || 'your programmes'}.`)}`} target="_blank" rel="noreferrer noopener">
            Chat on WhatsApp
          </a>
          <button className="btn ghost sm" onClick={() => { setSent(false); setForm({ ...blank, interest: preset }); }}>
            Submit another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className={compact ? '' : 'card'} onSubmit={submit} noValidate>
      {title && <h3>{title}</h3>}
      <div className={compact || short ? '' : 'grid g2'} style={compact || short ? {} : { gap: 0, columnGap: 16 }}>
        <div className="field">
          <label htmlFor={`nm-${variant}`}>Full Name *</label>
          <input id={`nm-${variant}`} className="input" value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" />
          {errors.name && <span className="form-note" style={{ color: '#c62828' }}>{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor={`ph-${variant}`}>Mobile Number *</label>
          <input id={`ph-${variant}`} className="input" value={form.phone} onChange={set('phone')} placeholder="10-digit mobile" inputMode="numeric" autoComplete="tel" />
          {errors.phone && <span className="form-note" style={{ color: '#c62828' }}>{errors.phone}</span>}
        </div>
        {!short && <div className="field">
          <label htmlFor={`em-${variant}`}>Email *</label>
          <input id={`em-${variant}`} className="input" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" />
          {errors.email && <span className="form-note" style={{ color: '#c62828' }}>{errors.email}</span>}
        </div>}
        {!short && <div className="field">
          <label htmlFor={`ct-${variant}`}>City</label>
          <input id={`ct-${variant}`} className="input" value={form.city} onChange={set('city')} />
        </div>}
      </div>

      {variant === 'course' || variant === 'demo' ? (
        <div className="field">
          <label htmlFor={`in-${variant}`}>{variant === 'demo' ? 'Demo class for' : 'Course you are interested in'} *</label>
          <select id={`in-${variant}`} className="input" value={form.interest} onChange={set('interest')}>
            <option value="">Select a course</option>
            {courses.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
          </select>
          {errors.interest && <span className="form-note" style={{ color: '#c62828' }}>{errors.interest}</span>}
        </div>
      ) : null}

      {variant === 'service' && (
        <div className="field">
          <label htmlFor="in-service">Service you need *</label>
          <select id="in-service" className="input" value={form.interest} onChange={set('interest')}>
            <option value="">Select a service</option>
            {serviceGroups.map((g) => (
              <optgroup key={g.slug} label={g.title}>
                {g.items.map((i) => <option key={i.name} value={i.name}>{i.name}</option>)}
              </optgroup>
            ))}
          </select>
          {errors.interest && <span className="form-note" style={{ color: '#c62828' }}>{errors.interest}</span>}
        </div>
      )}

      {!short && (variant === 'course' || variant === 'demo') && (
        <div className="field">
          <label htmlFor={`md-${variant}`}>Preferred mode</label>
          <select id={`md-${variant}`} className="input" value={form.mode} onChange={set('mode')}>
            <option>Online (live)</option>
            <option>Offline — Hinjawadi, Pune</option>
            <option>Weekend batch</option>
            <option>Fast-track (full-time)</option>
          </select>
        </div>
      )}

      {!short && <div className="field">
        <label htmlFor={`ms-${variant}`}>Message</label>
        <textarea id={`ms-${variant}`} className="input" value={form.message} onChange={set('message')}
          placeholder={variant === 'service' ? 'Tell us briefly what you are trying to build…' : 'Anything you would like us to know…'} />
      </div>}

      <button className="btn block" type="submit" disabled={busy}>
        {busy ? 'Sending…' : variant === 'demo' ? 'Book My Free Demo' : 'Submit Enquiry'}
      </button>
      <p className="form-note" style={{ marginTop: 10, textAlign: 'center' }}>
        We reply within one working day. Your details are never shared with third parties.
      </p>
    </form>
  );
}

import { useState } from 'react';
import { KEYS, addToList } from '../lib/storage';
import Icon from './Icon';

const blank = { name: '', email: '', phone: '', qualification: '', college: '', experience: 'Fresher', duration: '', linkedin: '', portfolio: '', cover: '', resumeName: '' };

/* Used by both the job and internship application flows. `kind` is 'job' or 'internship'. */
export default function ApplicationForm({ kind = 'job', role, durations }) {
  const [form, setForm] = useState({ ...blank, duration: durations?.[0] || '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fileError, setFileError] = useState('');

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const onFile = (e) => {
    const file = e.target.files?.[0];
    setFileError('');
    if (!file) return setForm((f) => ({ ...f, resumeName: '' }));
    const okType = /\.(pdf|doc|docx)$/i.test(file.name);
    if (!okType) { setFileError('Please upload a PDF, DOC or DOCX file.'); e.target.value = ''; return; }
    if (file.size > 5 * 1024 * 1024) { setFileError('File must be under 5 MB.'); e.target.value = ''; return; }
    // Demo site: only the file name is recorded — nothing is uploaded anywhere.
    setForm((f) => ({ ...f, resumeName: file.name }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, ''))) e.phone = 'Enter a valid 10-digit mobile number.';
    if (!form.qualification.trim()) e.qualification = 'Please tell us your highest qualification.';
    if (!form.resumeName) e.resumeName = 'Please attach your resume.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    setTimeout(() => {
      addToList(kind === 'job' ? KEYS.applications : KEYS.internships, { ...form, role, kind });
      setBusy(false);
      setSent(true);
    }, 600);
  };

  if (sent) {
    return (
      <div className="card center">
        <div className="success-pop" aria-hidden><Icon name="send" size={38} /></div>
        <h3 style={{ marginTop: 12 }}>Application received</h3>
        <p className="muted">
          Thanks {form.name.split(' ')[0]} — your application for <strong>{role}</strong> is in.
          Shortlisted candidates are contacted within 3 working days on {form.phone}.
        </p>
        <button className="btn ghost sm" onClick={() => { setSent(false); setForm({ ...blank, duration: durations?.[0] || '' }); }}>
          Apply for another role
        </button>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h3>{kind === 'job' ? 'Apply Now' : 'Apply Online'}</h3>
      <p className="muted small">Applying for: <strong>{role}</strong></p>

      <div className="grid g2" style={{ gap: 0, columnGap: 16, marginTop: 16 }}>
        <Field id="ap-name" label="Full Name *" value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" />
        <Field id="ap-phone" label="Mobile Number *" value={form.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" />
        <Field id="ap-email" label="Email *" type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
        <Field id="ap-qual" label="Highest Qualification *" value={form.qualification} onChange={set('qualification')} error={errors.qualification} placeholder="e.g. BE Computer, 2025" />
        <Field id="ap-college" label="College / Current Company" value={form.college} onChange={set('college')} />
        <div className="field">
          <label htmlFor="ap-exp">Experience</label>
          <select id="ap-exp" className="input" value={form.experience} onChange={set('experience')}>
            <option>Fresher</option><option>0 – 1 year</option><option>1 – 3 years</option>
            <option>3 – 5 years</option><option>5+ years</option>
          </select>
        </div>
      </div>

      {durations && (
        <div className="field">
          <label htmlFor="ap-dur">Preferred duration</label>
          <select id="ap-dur" className="input" value={form.duration} onChange={set('duration')}>
            {durations.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
      )}

      <div className="grid g2" style={{ gap: 0, columnGap: 16 }}>
        <Field id="ap-li" label="LinkedIn profile" value={form.linkedin} onChange={set('linkedin')} placeholder="linkedin.com/in/…" />
        <Field id="ap-pf" label="Portfolio / GitHub" value={form.portfolio} onChange={set('portfolio')} placeholder="github.com/…" />
      </div>

      <div className="field">
        <label htmlFor="ap-resume">Resume Upload * <span className="form-note">(PDF, DOC or DOCX · max 5 MB)</span></label>
        <input id="ap-resume" className="input file" type="file" accept=".pdf,.doc,.docx" onChange={onFile} />
        {form.resumeName && <span className="form-note">Attached: {form.resumeName}</span>}
        {(fileError || errors.resumeName) && <span className="form-note" style={{ color: '#c62828' }}>{fileError || errors.resumeName}</span>}
      </div>

      <div className="field">
        <label htmlFor="ap-cover">Why you? (short note)</label>
        <textarea id="ap-cover" className="input" value={form.cover} onChange={set('cover')}
          placeholder="A few lines about what you have built and why this role fits." />
      </div>

      <button className="btn block" type="submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit Application'}</button>
      <p className="form-note" style={{ marginTop: 10, textAlign: 'center' }}>
        This demo stores applications in your browser only — no file leaves your device.
      </p>
    </form>
  );
}

function Field({ id, label, error, ...rest }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" {...rest} />
      {error && <span className="form-note" style={{ color: '#c62828' }}>{error}</span>}
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA } from '../components/Cards';
import { courses } from '../data/courses';
import Icon from '../components/Icon';

/* Demo registry. In production this would be a lookup against the institute ERP. */
const registry = {
  'RT-2026-0001': { name: 'Shreya Bhosale', course: 'Full Stack Web Development', batch: 'FS-24', issued: '2026-03-18', grade: 'A+', type: 'Course Completion' },
  'RT-2026-0002': { name: 'Aditya Kamble', course: 'MERN Stack Development', batch: 'MN-19', issued: '2026-02-02', grade: 'A', type: 'Course Completion' },
  'RT-2026-0003': { name: 'Neha Wagh', course: 'Data Analytics', batch: 'DA-11', issued: '2026-01-25', grade: 'A+', type: 'Course Completion' },
  'RT-2026-0004': { name: 'Omkar Gaikwad', course: 'DevOps', batch: 'DO-06', issued: '2026-05-11', grade: 'A', type: 'Course Completion' },
  'RT-2026-0005': { name: 'Pooja Sawant', course: 'UI/UX Design', batch: 'UX-12', issued: '2026-04-09', grade: 'A+', type: 'Course Completion' },
  'RT-2025-0188': { name: 'Sanket More', course: 'Software Testing', batch: 'ST-17', issued: '2025-11-30', grade: 'B+', type: 'Course Completion' },
  'RT-2026-I021': { name: 'Ishita Jain', course: 'AI / ML Internship', batch: 'INT-26A', issued: '2026-06-20', grade: 'Excellent', type: 'Internship' },
};

export default function VerifyCertificate() {
  const [id, setId] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const verify = (e) => {
    e.preventDefault();
    const key = id.trim().toUpperCase();
    if (!key) return;
    setBusy(true);
    setResult(null);
    setTimeout(() => {
      const found = registry[key];
      setResult(found ? { ok: true, id: key, ...found } : { ok: false, id: key });
      setBusy(false);
    }, 600);
  };

  return (
    <>
      <PageHeader
        eyebrow="Certificate Verification"
        title="Verify a Real-Tech certificate"
        subtitle="Employers and colleges can check any certificate we have issued. Enter the number printed under the QR code on the certificate."
        crumbs={[{ label: 'Verify Certificate' }]}
      />

      <section className="section">
        <div className="container narrow-container">
          <Reveal className="card">
            <form onSubmit={verify}>
              <div className="field">
                <label htmlFor="cert-id">Certificate Number</label>
                <input
                  id="cert-id"
                  className="input"
                  value={id}
                  onChange={(e) => { setId(e.target.value); setResult(null); }}
                  placeholder="e.g. RT-2026-0001"
                  autoComplete="off"
                />
                <span className="form-note">Format: RT-YYYY-NNNN for courses, RT-YYYY-INNN for internships.</span>
              </div>
              <button className="btn block" type="submit" disabled={busy || !id.trim()}>
                {busy ? 'Checking registry…' : 'Verify Certificate'}
              </button>
            </form>

            <div className="divider" />
            <p className="muted small" style={{ marginBottom: 8 }}>Try one of these sample numbers:</p>
            <div className="chips">
              {Object.keys(registry).map((k) => (
                <button key={k} className="chip" onClick={() => { setId(k); setResult(null); }}>{k}</button>
              ))}
            </div>
          </Reveal>

          {result?.ok && (
            <Reveal className="card cert-card" style={{ marginTop: 26 }}>
              <div className="cert-badge"><Icon name="check" size={15} /> Verified</div>
              <h2 style={{ marginTop: 14 }}>This certificate is genuine</h2>
              <p className="muted small">Issued by Real-Tech, Hinjawadi, Pune and recorded in our registry.</p>
              <div className="table-wrap" style={{ marginTop: 20 }}>
                <table>
                  <tbody>
                    <tr><th>Certificate No.</th><td><strong>{result.id}</strong></td></tr>
                    <tr><th>Student Name</th><td>{result.name}</td></tr>
                    <tr><th>Programme</th><td>{result.course}</td></tr>
                    <tr><th>Batch</th><td>{result.batch}</td></tr>
                    <tr><th>Certificate Type</th><td>{result.type}</td></tr>
                    <tr><th>Grade</th><td><span className="badge green">{result.grade}</span></td></tr>
                    <tr><th>Date of Issue</th><td>{new Date(result.issued).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</td></tr>
                    <tr><th>Status</th><td><span className="badge green">Valid</span></td></tr>
                  </tbody>
                </table>
              </div>
              <p className="form-note" style={{ marginTop: 14 }}>
                For any discrepancy, email info@realtech.in quoting the certificate number.
              </p>
            </Reveal>
          )}

          {result && !result.ok && (
            <Reveal className="card" style={{ marginTop: 26, borderColor: '#e57373' }}>
              <div className="cert-badge bad"><Icon name="x" size={16} /> Not found</div>
              <h2 style={{ marginTop: 14 }}>No record for “{result.id}”</h2>
              <p className="muted">
                We could not find that number in our registry. Check for typing errors — the number is printed
                directly under the QR code. If it still does not verify, contact us before accepting the document.
              </p>
              <div className="btn-row">
                <Link to="/contact" className="btn sm">Report this certificate</Link>
                <a className="btn ghost sm" href="tel:+919876543210">Call us</a>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">About our certificates</span>
            <h2>What a Real-Tech certificate means</h2>
          </div>
          <div className="grid g3">
            {[
              { icon: 'award', t: 'Earned, not attended', d: 'Issued only after project submission and the final assessment. Attendance alone does not qualify.' },
              { icon: 'search', t: 'Publicly verifiable', d: 'Every certificate carries a QR code and a number anyone can check on this page.' },
              { icon: 'terminal-square', t: 'Two certificates', d: 'Course completion plus a separate internship certificate for the project phase.' },
              { icon: 'link', t: 'LinkedIn ready', d: 'Add it directly to the licences and certifications section of your profile.' },
              { icon: 'building', t: 'Recognised locally', d: 'Accepted by our 180+ hiring partners across Pune, Mumbai and Bengaluru.' },
              { icon: 'infinity', t: 'Permanent record', d: 'Certificates stay in the registry indefinitely — reprints are available on request.' },
            ].map((x, i) => (
              <Reveal key={x.t} delay={i * 50} className="card">
                <div className="card-icon" aria-hidden><Icon name={x.icon} size={24} /></div>
                <h3>{x.t}</h3>
                <p className="muted small">{x.d}</p>
              </Reveal>
            ))}
          </div>
          <p className="muted center" style={{ marginTop: 30 }}>
            Certificates are issued across all {courses.length} of our programmes. <Link to="/training" className="text-link">See the course list →</Link>
          </p>
        </div>
      </section>

      <CTA
        title="Want a certificate of your own?"
        text="Every Real-Tech course ends with a verifiable certificate and a project you can show."
        primary={{ to: '/training', label: 'Browse courses' }}
        secondary={{ to: '/book-demo', label: 'Book a free demo' }}
      />
    </>
  );
}

import { Link, Navigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA } from '../components/Cards';
import ApplicationForm from '../components/ApplicationForm';
import { getInternship, internships, internshipFeatures } from '../data/careers';
import Icon from '../components/Icon';

export default function InternshipDetail() {
  const { slug } = useParams();
  const it = getInternship(slug);
  if (!it) return <Navigate to="/internships" replace />;

  return (
    <>
      <PageHeader
        eyebrow="Internship Programme"
        title={it.title}
        subtitle={it.summary}
        crumbs={[{ label: 'Internships', to: '/internships' }, { label: it.title }]}
        actions={<a href="#apply" className="btn">Apply Online</a>}
      />

      <div className="facts">
        <div className="container facts-in">
          <div><span>Duration</span><strong>{it.duration}</strong></div>
          <div><span>Mode</span><strong>{it.mode}</strong></div>
          <div><span>Stipend</span><strong>{it.stipend}</strong></div>
          <div><span>Seats</span><strong>{it.seats} per batch</strong></div>
          <div><span>Certificate</span><strong>Yes</strong></div>
          <div><span>PPO</span><strong>For top performers</strong></div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div className="prose">
              <h2>What you will do</h2>
              <ul className="tick-list big">{it.tasks.map((t) => <li key={t}>{t}</li>)}</ul>

              <h2 style={{ marginTop: 44 }}>Projects you will finish with</h2>
              <ul className="tick-list big">{it.projects.map((p) => <li key={p}>{p}</li>)}</ul>

              <h2 style={{ marginTop: 44 }}>Skills you should have (or will build)</h2>
              <div className="chips">{it.skills.map((s) => <span key={s} className="chip brand">{s}</span>)}</div>

              <h2 style={{ marginTop: 44 }}>Performance evaluation</h2>
              <p className="muted">
                You are evaluated twice — at the midpoint and at the end — on code quality, communication,
                ownership and reliability. Both reviews are written and shared with you, and the final one
                determines whether we issue a letter of recommendation or a pre-placement offer.
              </p>

              <div className="grid g2" style={{ marginTop: 30 }}>
                {internshipFeatures.slice(0, 4).map((f, i) => (
                  <Reveal key={f.title} delay={i * 60} className="card">
                    <div className="card-icon" aria-hidden><Icon name={f.icon} size={24} /></div>
                    <h3>{f.title}</h3>
                    <p className="muted small">{f.text}</p>
                  </Reveal>
                ))}
              </div>

              <div id="apply" style={{ marginTop: 52 }}>
                <span className="eyebrow">Apply Online</span>
                <h2>Application form</h2>
                <div style={{ marginTop: 20 }}>
                  <ApplicationForm kind="internship" role={it.title} durations={it.duration.split(' / ').map((d) => d.trim())} />
                </div>
              </div>
            </div>

            <aside className="sticky-side">
              <div className="card">
                <h3>Other tracks</h3>
                <ul className="side-list">
                  {internships.map((x) => (
                    <li key={x.slug}>
                      <Link to={`/internships/${x.slug}`} className={x.slug === slug ? 'current' : ''}>
                        <Icon name={x.icon} size={20} /> {x.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card brand-card" style={{ marginTop: 20 }}>
                <h3>Need training first?</h3>
                <p className="small">Students who complete a Real-Tech course get priority in internship selection.</p>
                <Link to="/training" className="btn light sm">Browse courses</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTA
        title="Questions before applying?"
        text="Call us or drop a message on WhatsApp — a mentor from the track will answer, not a call centre."
        primary={{ to: '/contact', label: 'Contact us' }}
        secondary={{ to: '/internships', label: 'All internships' }}
      />
    </>
  );
}

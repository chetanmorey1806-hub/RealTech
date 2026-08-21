import { Link, Navigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { CTA } from '../components/Cards';
import ApplicationForm from '../components/ApplicationForm';
import { getJob, jobs, perks } from '../data/careers';
import { formatDate } from '../lib/storage';

export default function JobDetail() {
  const { slug } = useParams();
  const job = getJob(slug);
  if (!job) return <Navigate to="/careers" replace />;

  return (
    <>
      <PageHeader
        eyebrow={`${job.dept} · ${job.type}`}
        title={job.title}
        subtitle={job.description}
        crumbs={[{ label: 'Careers', to: '/careers' }, { label: job.title }]}
        actions={<a href="#apply" className="btn">Apply Now</a>}
      />

      <div className="facts">
        <div className="container facts-in">
          <div><span>Experience</span><strong>{job.exp}</strong></div>
          <div><span>Location</span><strong>{job.location}</strong></div>
          <div><span>Openings</span><strong>{job.openings}</strong></div>
          <div><span>Salary</span><strong>{job.salary}</strong></div>
          <div><span>Type</span><strong>{job.type}</strong></div>
          <div><span>Posted</span><strong>{formatDate(job.posted)}</strong></div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div className="prose">
              <h2>Job Description</h2>
              <p className="lead">{job.description}</p>

              <h2>Responsibilities</h2>
              <ul className="tick-list big">{job.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>

              <h2 style={{ marginTop: 44 }}>Required Skills</h2>
              <div className="chips">{job.skills.map((s) => <span key={s} className="chip brand">{s}</span>)}</div>

              <h2 style={{ marginTop: 32 }}>Good to have</h2>
              <div className="chips">{job.good.map((s) => <span key={s} className="chip">{s}</span>)}</div>

              <h2 style={{ marginTop: 44 }}>What we offer</h2>
              <ul className="tick-list big">{perks.map((p) => <li key={p.title}>{p.title} — {p.text}</li>)}</ul>

              <div id="apply" style={{ marginTop: 52 }}>
                <span className="eyebrow">Apply Now</span>
                <h2>Application form</h2>
                <p className="muted">We read every application and reply either way within a week.</p>
                <div style={{ marginTop: 20 }}>
                  <ApplicationForm kind="job" role={job.title} />
                </div>
              </div>
            </div>

            <aside className="sticky-side">
              <div className="card">
                <h3>Other openings</h3>
                <ul className="side-list">
                  {jobs.map((j) => (
                    <li key={j.slug}>
                      <Link to={`/careers/${j.slug}`} className={j.slug === slug ? 'current' : ''}>
                        {j.title} <span className="muted" style={{ fontSize: '.78rem' }}>({j.openings})</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card brand-card" style={{ marginTop: 20 }}>
                <h3>Not ready yet?</h3>
                <p className="small">Our courses and internships are the route many of our own engineers took.</p>
                <Link to="/internships" className="btn light sm">See internships</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTA
        title={`Applying for ${job.title}?`}
        text="Send a link to something you built. It counts for more than any line on a resume."
        primary={{ to: '/careers', label: 'All openings' }}
        secondary={{ to: '/contact', label: 'Contact HR' }}
      />
    </>
  );
}

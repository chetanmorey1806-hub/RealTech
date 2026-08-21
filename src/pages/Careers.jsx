import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA } from '../components/Cards';
import { jobs, perks } from '../data/careers';
import { formatDate } from '../lib/storage';
import Icon from '../components/Icon';

export default function Careers() {
  return (
    <>
      <PageHeader
        eyebrow="Career / Jobs"
        title="Open positions at Real-Tech"
        subtitle="Small team, real ownership, and a codebase you will not be afraid of. All roles are based in Pune (Hinjawadi) with hybrid options on most."
        crumbs={[{ label: 'Careers' }]}
        actions={<>
          <a href="#openings" className="btn">Current openings ({jobs.reduce((n, j) => n + j.openings, 0)})</a>
          <Link to="/about" className="btn ghost">About the team</Link>
        </>}
      />

      <section className="section" id="openings">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Current Openings</span>
            <h2>{jobs.length} roles · {jobs.reduce((n, j) => n + j.openings, 0)} positions</h2>
          </div>

          <div className="job-list">
            {jobs.map((j, i) => (
              <Reveal key={j.slug} delay={i * 50} className="job-row card hoverable">
                <div className="job-main">
                  <div>
                    <h3><Link to={`/careers/${j.slug}`}>{j.title}</Link></h3>
                    <p className="muted small">{j.description.slice(0, 130)}…</p>
                    <div className="chips" style={{ marginTop: 10 }}>
                      {j.skills.slice(0, 5).map((s) => <span key={s} className="chip">{s}</span>)}
                    </div>
                  </div>
                </div>
                <ul className="job-meta">
                  <li><span>Department</span><strong>{j.dept}</strong></li>
                  <li><span>Experience</span><strong>{j.exp}</strong></li>
                  <li><span>Location</span><strong>{j.location}</strong></li>
                  <li><span>Openings</span><strong>{j.openings}</strong></li>
                  <li><span>Salary</span><strong>{j.salary}</strong></li>
                  <li><span>Posted</span><strong>{formatDate(j.posted)}</strong></li>
                </ul>
                <div className="job-cta">
                  <Link to={`/careers/${j.slug}`} className="btn sm">Apply Now</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Why join us</span>
            <h2>What we offer beyond the salary</h2>
          </div>
          <div className="grid g3">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 60} className="card">
                <div className="card-icon" aria-hidden><Icon name={p.icon} size={24} /></div>
                <h3>{p.title}</h3>
                <p className="muted small">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow-container">
          <div className="section-head center">
            <span className="eyebrow">Hiring process</span>
            <h2>Four steps, about two weeks</h2>
          </div>
          <div className="timeline">
            {[
              ['Step 1', 'Application review — we read every resume and reply either way within a week.'],
              ['Step 2', 'A 30-minute call about your work, not a quiz.'],
              ['Step 3', 'A practical task or live coding session on something close to real work. Take-homes are capped at 3 hours.'],
              ['Step 4', 'Conversation with the founder, offer and a written role expectation document.'],
            ].map(([year, text], i) => (
              <Reveal key={year} delay={i * 60} className="tl-item">
                <span className="tl-year" style={{ minWidth: 74 }}>{year}</span>
                <div className="tl-body"><p>{text}</p></div>
              </Reveal>
            ))}
          </div>
          <p className="muted center" style={{ marginTop: 26 }}>
            Do not see a role that fits? Send your resume to <a href="mailto:careers@realtech.in" className="text-link">careers@realtech.in</a> — we keep good profiles on file.
          </p>
        </div>
      </section>

      <CTA
        title="Think you would fit here?"
        text="We hire for curiosity and follow-through more than for a specific framework on your resume."
        primary={{ to: '/careers/full-stack-developer', label: 'See a role' }}
        secondary={{ to: '/contact', label: 'Contact HR' }}
      />
    </>
  );
}

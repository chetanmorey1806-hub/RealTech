import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA } from '../components/Cards';
import { internships, internshipFeatures } from '../data/careers';
import Icon from '../components/Icon';

export default function Internships() {
  return (
    <>
      <PageHeader
        eyebrow="Internship Programs"
        title="Internships where you work on the real sprint board"
        subtitle="Seven tracks, 45 days to 6 months, online or at our Pune office. You get a mentor, real tasks, a certificate and — if you are good — a job offer."
        crumbs={[{ label: 'Internships' }]}
        actions={<>
          <a href="#tracks" className="btn">See all tracks</a>
          <Link to="/contact" className="btn ghost">Ask a question</Link>
        </>}
      />

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">How it works</span>
            <h2>What the programme includes</h2>
          </div>
          <div className="grid g4">
            {internshipFeatures.map((f, i) => (
              <Reveal key={f.title} delay={i * 50} className="card">
                <div className="card-icon" aria-hidden><Icon name={f.icon} size={24} /></div>
                <h3>{f.title}</h3>
                <p className="muted small">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="tracks">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Available tracks</span>
            <h2>Pick the one that matches your goal</h2>
          </div>
          <div className="grid g3">
            {internships.map((it, i) => (
              <Reveal key={it.slug} delay={i * 60} className="card hoverable">
                <Link to={`/internships/${it.slug}`} className="stretch">
                  <div className="course-top">
                    <span className="course-icon" aria-hidden><Icon name={it.icon} size={26} /></span>
                    <span className="chip">{it.seats} seats</span>
                  </div>
                  <h3>{it.title}</h3>
                  <p className="muted small">{it.summary}</p>
                  <ul className="course-meta">
                    <li><Icon name="clock" size={15} /> {it.duration}</li>
                    <li><Icon name="map-pin" size={15} /> {it.mode}</li>
                  </ul>
                  <span className="text-link">Details &amp; apply →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow-container">
          <div className="section-head center">
            <span className="eyebrow">Before you apply</span>
            <h2>Honest expectations</h2>
          </div>
          <div className="card">
            <ul className="tick-list big">
              <li>You will be given real tickets with real deadlines. It is not a shadowing programme.</li>
              <li>Most tracks are performance-based rather than fixed-stipend. Strong interns are paid.</li>
              <li>You need to commit at least 4 hours a day on part-time tracks, 8 on full-time.</li>
              <li>Certificates are issued on completion of the assigned work, not on attendance alone.</li>
              <li>Around one in five interns receives a pre-placement offer at the end.</li>
            </ul>
          </div>
        </div>
      </section>

      <CTA
        title="Applications are open"
        text="Pick a track, fill one short form, and we will get back to you within three working days."
        primary={{ to: '/internships/full-stack-internship', label: 'Apply for an internship' }}
        secondary={{ to: '/training', label: 'See our courses' }}
      />
    </>
  );
}

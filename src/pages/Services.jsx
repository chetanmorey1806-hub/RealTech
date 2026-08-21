import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA } from '../components/Cards';
import EnquiryForm from '../components/EnquiryForm';
import { serviceGroups, processSteps } from '../data/services';
import { techGroups } from '../data/technologies';
import Icon from '../components/Icon';

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="IT Software Services"
        title="Software services for businesses that need it to actually work"
        subtitle="Websites, business software, mobile apps, design and digital marketing — delivered by the same team, so nothing falls between vendors."
        crumbs={[{ label: 'Services' }]}
        actions={<>
          <Link to="/contact" className="btn">Get a free quote</Link>
          <Link to="/projects" className="btn ghost">See past work</Link>
        </>}
      />

      <section className="section">
        <div className="container">
          <div className="grid g3">
            {serviceGroups.map((s, i) => (
              <Reveal key={s.slug} delay={i * 60} className="card hoverable">
                <Link to={`/services/${s.slug}`} className="stretch">
                  <div className="card-icon" aria-hidden><Icon name={s.icon} size={24} /></div>
                  <h3>{s.title}</h3>
                  <p className="muted small">{s.summary}</p>
                  <ul className="tick-list">{s.items.map((x) => <li key={x.name}>{x.name}</li>)}</ul>
                  <span className="text-link">Details &amp; pricing →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">How we work</span>
            <h2>Six steps, no surprises</h2>
            <p className="lead">You see a working staging link from week one and a demo every Friday.</p>
          </div>
          <div className="grid g3">
            {processSteps.map((p, i) => (
              <Reveal key={p.n} delay={i * 60} className="card step-card">
                <span className="step-n">{p.n}</span>
                <h3>{p.title}</h3>
                <p className="muted small">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Technologies</span>
            <h2>What we build on</h2>
          </div>
          <div className="grid g4">
            {techGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 60} className="card">
                <div className="card-icon" aria-hidden><Icon name={g.icon} size={24} /></div>
                <h3>{g.title}</h3>
                <div className="chips" style={{ marginTop: 12 }}>
                  {g.items.map((t) => <span key={t.name} className="chip">{t.name}</span>)}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <span className="eyebrow">Get started</span>
              <h2>Tell us what you are trying to build</h2>
              <p className="lead">
                You do not need a specification document. A paragraph about the problem is enough for us
                to come back with an approach, a timeline and an honest number.
              </p>
              <ul className="tick-list">
                <li>Free 45-minute consultation, no obligation</li>
                <li>Written scope and fixed quote before any work starts</li>
                <li>Source code and full ownership handed over at close</li>
                <li>Three months of free support after go-live</li>
              </ul>
            </Reveal>
            <Reveal delay={100}><EnquiryForm variant="service" title="Request a quote" /></Reveal>
          </div>
        </div>
      </section>

      <CTA
        title="Have a project in mind?"
        text="The first conversation is free and usually saves you money — we often talk clients out of features they do not need."
        primary={{ to: '/contact', label: 'Start a conversation' }}
        secondary={{ to: '/projects', label: 'Browse case studies' }}
      />
    </>
  );
}

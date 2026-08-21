import { Link, useParams, Navigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA } from '../components/Cards';
import EnquiryForm from '../components/EnquiryForm';
import { getService, serviceGroups, processSteps } from '../data/services';
import { projects } from '../data/projects';
import Icon from '../components/Icon';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <Navigate to="/services" replace />;

  const related = projects.filter((p) => p.by === 'Company').slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow="IT Software Service"
        title={service.title}
        subtitle={service.intro}
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
        actions={<>
          <Link to="/contact" className="btn">Get a quote</Link>
          <a className="btn ghost" href="#enquiry">Ask a question</a>
        </>}
      />

      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div>
              <span className="eyebrow">What we offer</span>
              <h2>{service.title} options</h2>
              <div className="grid g2" style={{ marginTop: 24 }}>
                {service.items.map((item, i) => (
                  <Reveal key={item.name} delay={i * 50} className="card">
                    <h3>{item.name}</h3>
                    <p className="muted small">{item.text}</p>
                    <span className="chip brand">{item.price}</span>
                  </Reveal>
                ))}
              </div>

              <h2 style={{ marginTop: 52 }}>What is included</h2>
              <ul className="tick-list big">
                {service.deliverables.map((d) => <li key={d}>{d}</li>)}
              </ul>

              <h2 style={{ marginTop: 52 }}>Our delivery process</h2>
              <div className="grid g2" style={{ marginTop: 20 }}>
                {processSteps.map((p, i) => (
                  <Reveal key={p.n} delay={i * 40} className="card step-card">
                    <span className="step-n">{p.n}</span>
                    <h3>{p.title}</h3>
                    <p className="muted small">{p.text}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <aside className="sticky-side">
              <div className="card">
                <h3>Other services</h3>
                <ul className="side-list">
                  {serviceGroups.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} className={s.slug === slug ? 'current' : ''}>
                        <Icon name={s.icon} size={20} /> {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card brand-card" style={{ marginTop: 20 }}>
                <h3>Free consultation</h3>
                <p className="small">45 minutes with an engineer. We will tell you what this should cost and how long it should take.</p>
                <Link to="/contact" className="btn light sm">Book a call</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Related work</span>
            <h2>Projects we have delivered</h2>
          </div>
          <div className="grid g3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 60} className="card hoverable">
                <Link to={`/projects/${p.slug}`} className="stretch">
                  <span className="chip brand">{p.category}</span>
                  <h3 style={{ marginTop: 12 }}>{p.title}</h3>
                  <p className="muted small">{p.summary}</p>
                  <span className="text-link">Read case study →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="enquiry">
        <div className="container narrow-container">
          <div className="section-head center">
            <span className="eyebrow">Enquiry</span>
            <h2>Ask about {service.title}</h2>
          </div>
          <EnquiryForm variant="service" preset={service.items[0].name} />
        </div>
      </section>

      <CTA
        title={`Need ${service.title.toLowerCase()}?`}
        text="Send us a paragraph about the problem. You will get a real answer from an engineer within one working day."
        primary={{ to: '/contact', label: 'Get a free quote' }}
        secondary={{ to: '/services', label: 'All services' }}
      />
    </>
  );
}

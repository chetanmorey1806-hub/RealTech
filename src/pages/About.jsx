import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { StatBar, CTA } from '../components/Cards';
import { company, stats, values, milestones, team, achievements, whyUs } from '../data/site';
import Icon from '../components/Icon';
import Carousel from '../components/Carousel';

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A Pune software company that also runs a classroom"
        subtitle={company.short}
        crumbs={[{ label: 'About Us' }]}
        actions={<>
          <Link to="/contact" className="btn">Visit our office</Link>
          <Link to="/projects" className="btn ghost">See our work</Link>
        </>}
      />

      {/* Overview */}
      <section className="section">
        <div className="container">
          <div className="intro-grid">
            <Reveal>
              <span className="eyebrow">Company Overview</span>
              <h2>Two businesses that need each other</h2>
              <p className="lead">
                Real-Tech has a delivery team that builds software for clients, and a training team that
                prepares people to do that work. They are not separate companies with a shared logo — the
                engineers rotate between both.
              </p>
              <p className="muted">
                That arrangement is the whole point. A trainer who spent last quarter shipping a hospital
                system teaches error handling differently from one who has only read about it. And a client
                project reviewed by six trainers tends to come out cleaner.
              </p>
              <p className="muted">
                We are {new Date().getFullYear() - company.founded} years old, based entirely in Pune, and
                deliberately mid-sized. We have turned down work that would have required doubling the team
                in a quarter, because the last thing our clients want is a stranger on their project.
              </p>
            </Reveal>
            <Reveal delay={100} className="card">
              <h3>At a glance</h3>
              <div className="table-wrap" style={{ border: 0 }}>
                <table>
                  <tbody>
                    <tr><th>Founded</th><td>{company.founded}</td></tr>
                    <tr><th>Headquarters</th><td>Hinjawadi Phase 1, Pune</td></tr>
                    <tr><th>Team size</th><td>34 (engineering, design, training, placement)</td></tr>
                    <tr><th>Projects delivered</th><td>350+</td></tr>
                    <tr><th>Students trained</th><td>4,200+</td></tr>
                    <tr><th>Courses offered</th><td>24 across 5 tracks</td></tr>
                    <tr><th>Hiring partners</th><td>180+</td></tr>
                    <tr><th>Modes</th><td>Online, offline and hybrid</td></tr>
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Our Story</span>
            <h2>How we got here</h2>
            <p className="lead">No funding round, no pivot story. Just steady work, year after year.</p>
          </div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 60} className="tl-item">
                <span className="tl-year">{m.year}</span>
                <div className="tl-body"><p>{m.text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section">
        <div className="container">
          <div className="grid g2" style={{ marginBottom: 44 }}>
            <Reveal className="card">
              <div className="card-icon" aria-hidden><Icon name="target" size={24} /></div>
              <h3>Our Mission</h3>
              <p className="muted">
                To make good software affordable for Indian businesses, and a real technology career
                reachable for anyone willing to do the work — regardless of which college they attended.
              </p>
            </Reveal>
            <Reveal delay={100} className="card">
              <div className="card-icon" aria-hidden><Icon name="compass" size={24} /></div>
              <h3>Our Vision</h3>
              <p className="muted">
                To be the company Pune businesses call first for software, and the institute Pune students
                name first when asked where they actually learned to build things.
              </p>
            </Reveal>
          </div>

          <div className="section-head center">
            <span className="eyebrow">Core Values</span>
            <h2>Six things we do not compromise on</h2>
          </div>
          <div className="grid g3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 60} className="card">
                <h3>{v.title}</h3>
                <p className="muted small">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Our Team</span>
            <h2>The people you will actually work with</h2>
            <p className="lead">No account managers between you and the engineer building your product.</p>
          </div>
          <Carousel
            ariaLabel="Our team"
            items={team}
            perView={4}
            perViewMd={2}
            autoplay={5000}
            renderItem={(t) => (
              <div className="card team-card">
                <span className="avatar big" aria-hidden>{t.initials}</span>
                <h3>{t.name}</h3>
                <p className="brand-text-color">{t.role}</p>
                <p className="muted small">{t.exp}</p>
              </div>
            )}
          />
        </div>
      </section>

      {/* Achievements */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Company Achievements</span>
            <h2>Milestones worth mentioning</h2>
          </div>
          <StatBar stats={stats} />
          <div className="grid g2" style={{ marginTop: 34 }}>
            {achievements.map((a, i) => (
              <Reveal key={a} delay={i * 50} className="card ach-card">
                <Icon name="trophy" size={20} className="ach-ico" />
                <p className="muted small" style={{ margin: 0 }}>{a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Why Choose Our Company</span>
            <h2>What working with us is like</h2>
          </div>
          <div className="grid g3">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 60} className="card">
                <div className="card-icon" aria-hidden><Icon name={w.icon} size={24} /></div>
                <h3>{w.title}</h3>
                <p className="muted small">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Office */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <span className="eyebrow">Pune Office</span>
              <h2>Where to find us</h2>
              <p className="lead">
                {company.address.line1}, {company.address.line2}.
              </p>
              <p className="muted">
                We are a ten-minute drive from the Wakad bridge and a short walk from the Hinjawadi Phase 1
                bus stop. Visitor parking is available in the basement. Walk-ins are welcome during
                business hours — if you call ahead, we will make sure a trainer is free to talk to you.
              </p>
              <ul className="tick-list">
                <li>Two classrooms with 24 workstations each</li>
                <li>A lab with GPU machines for the AI batches</li>
                <li>Interview room used for weekly mock sessions</li>
                <li>Open on Saturdays for weekend batches</li>
              </ul>
              <div className="btn-row">
                <Link to="/contact" className="btn">Get directions</Link>
                <a className="btn ghost" href={`tel:${company.phone.replace(/\s/g, '')}`}>Call {company.phone}</a>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="map-frame">
                <iframe
                  title="Real-Tech Pune office location"
                  src={company.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTA
        title="Want to work with us, or learn from us?"
        text="Both start the same way — a conversation about what you are trying to do."
        primary={{ to: '/contact', label: 'Talk to us' }}
        secondary={{ to: '/careers', label: 'Join the team' }}
      />
    </>
  );
}

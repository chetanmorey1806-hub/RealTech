import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';
import { company, stats, whyUs } from '../data/site';
import { serviceGroups } from '../data/services';
import { techGroups } from '../data/technologies';
import { courses, courseCategories, coursesByCategory } from '../data/courses';
import { projects } from '../data/projects';
import { allTech } from '../data/technologies';
import { studentReviews, clientReviews } from '../data/testimonials';
import Reveal, { TypeCycle } from '../components/Reveal';
import Carousel, { Marquee } from '../components/Carousel';
import { CourseCard, ProjectCard, ReviewCard, StatBar, CTA, Stars } from '../components/Cards';
import EnquiryForm from '../components/EnquiryForm';
import './home.css';
import Icon from '../components/Icon';

const featuredCourses = ['full-stack-web-development', 'data-analytics', 'generative-ai', 'java-programming', 'software-testing', 'ui-ux-design-course'];

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="container hero-in">
          <div className="hero-copy">
            <span className="eyebrow">Software Development · IT Training · Pune</span>
            <h1>
              We build the software.<br />
              We train the people who<br />
              <span className="hl"><TypeCycle words={['build it next.', 'ship it daily.', 'get hired for it.']} /></span>
            </h1>
            <p className="lead">
              Real-Tech is a Pune software company and IT training institute. The same engineers who
              ship ERP, e-commerce and mobile products for our clients teach every batch in our classroom.
            </p>
            <div className="btn-row">
              <Link to="/training" className="btn">Explore Courses</Link>
              <Link to="/services" className="btn ghost">Our Services</Link>
            </div>
            <ul className="hero-points">
              <li><Icon name="check" size={15} /> 4200+ students trained</li>
              <li><Icon name="check" size={15} /> 350+ projects delivered</li>
              <li><Icon name="check" size={15} /> 92% placement rate</li>
            </ul>
          </div>

          <Reveal className="hero-panel" variant="scale">
            <div className="hero-badge" aria-hidden>
              <Icon name="star" size={14} /> 4.8 · 600+ reviews
            </div>
            <div className="hero-card">
              <img src={logo} alt="Real-Tech" className="hero-logo" width="110" height="110" />
              <h3>Free Demo Class</h3>
              <p className="muted small">Pick a course and we will confirm your slot. No payment, no commitment.</p>
              <EnquiryForm variant="demo" compact short />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- TRUST STRIP ---------- */}
      <section className="trust">
        <div className="container">
          <p className="trust-label">Products we have built and the teams running them</p>
        </div>
        <Marquee
          items={projects.filter((p) => p.by === 'Company')}
          speed={34}
          renderItem={(p) => (
            <Link to={`/projects/${p.slug}`} className="trust-chip" style={{ '--accent': p.accent }}>
              <span className="trust-mark" aria-hidden>{p.title.charAt(0)}</span>
              <span>
                <strong>{p.title}</strong>
                <em>{p.category}</em>
              </span>
            </Link>
          )}
        />
      </section>

      {/* ---------- INTRO ---------- */}
      <section className="section">
        <div className="container">
          <div className="intro-grid">
            <Reveal>
              <span className="eyebrow">Who we are</span>
              <h2>One team, two jobs — and each makes the other better</h2>
              <p className="lead">
                We started in {company.founded} as a two-person web studio. The training side began because
                we could not hire developers who had actually shipped anything. Nine years on, both halves
                run together: client work keeps the syllabus honest, and the classroom keeps our engineers
                sharp at explaining what they do.
              </p>
              <p className="muted">
                Everything in this site — services, courses, projects, placements — is run out of one office
                in Hinjawadi, Pune, by people you can walk in and meet.
              </p>
              <div className="btn-row">
                <Link to="/about" className="btn ghost">More about us</Link>
                <Link to="/projects" className="btn ghost">See our work</Link>
              </div>
            </Reveal>
            <Reveal delay={120} className="intro-cards">
              {[
                { icon: 'briefcase', t: 'For businesses', d: 'Websites, ERP, CRM, mobile apps and the digital marketing to support them.', to: '/services' },
                { icon: 'graduation-cap', t: 'For learners', d: '24 job-focused courses with projects, mock interviews and placement support.', to: '/training' },
                { icon: 'terminal-square', t: 'For interns', d: 'Seven internship tracks where you work on the real sprint board.', to: '/internships' },
                { icon: 'building', t: 'For companies', d: 'Corporate upskilling and college training built around your actual stack.', to: '/corporate-training' },
              ].map((c) => (
                <Link key={c.t} to={c.to} className="mini-card">
                  <span className="mini-ico" aria-hidden><Icon name={c.icon} size={20} /></span>
                  <strong>{c.t}</strong>
                  <em>{c.d}</em>
                </Link>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Software Development Services</span>
            <h2>What we build for clients</h2>
            <p className="lead">From a five-page website to a multi-plant ERP running 600 users a day.</p>
          </div>
          <div className="grid g3">
            {serviceGroups.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70} className="card hoverable">
                <Link to={`/services/${s.slug}`} className="stretch">
                  <div className="card-icon" aria-hidden><Icon name={s.icon} size={24} /></div>
                  <h3>{s.title}</h3>
                  <p className="muted small">{s.summary}</p>
                  <ul className="tick-list">
                    {s.items.slice(0, 4).map((i2) => <li key={i2.name}>{i2.name}</li>)}
                  </ul>
                  <span className="text-link">Explore {s.title} →</span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={350} className="card brand-card">
              <h3>Not sure where to start?</h3>
              <p className="small">Tell us the problem in plain language. We will tell you the smallest thing that solves it — and what it costs.</p>
              <Link to="/contact" className="btn light sm">Get a free consultation</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- TRAINING ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">IT Training Programs</span>
            <h2>24 courses, one goal: a job offer</h2>
            <p className="lead">
              Every course includes live projects, assignments, mock interviews, resume and portfolio building,
              and placement assistance. Online and offline batches run in parallel.
            </p>
          </div>

          <div className="cat-strip">
            {courseCategories.map((c) => (
              <Link key={c.title} to="/training" className="cat-pill">
                <Icon name={c.icon} size={20} />
                <strong>{c.title}</strong>
                <em>{coursesByCategory(c.title).length} courses</em>
              </Link>
            ))}
          </div>

          <div style={{ marginTop: 30 }}>
            <Carousel
              ariaLabel="Featured courses"
              items={featuredCourses.map((slug) => courses.find((x) => x.slug === slug))}
              perView={3}
              autoplay={5200}
              renderItem={(c) => <CourseCard course={c} />}
            />
          </div>
          <div className="center" style={{ marginTop: 32 }}>
            <Link to="/training" className="btn">View all 24 courses</Link>
          </div>
        </div>
      </section>

      {/* ---------- WHY US ---------- */}
      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Why Choose Us</span>
            <h2>Reasons people pick Real-Tech over a bigger name</h2>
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

      {/* ---------- TECHNOLOGIES ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Our Technologies</span>
            <h2>The stack we build and teach on</h2>
            <p className="lead">We pick tools for the problem, not for the trend. Here is what we use every week.</p>
          </div>
          <div className="grid g4">
            {techGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 70} className="card">
                <div className="card-icon" aria-hidden><Icon name={g.icon} size={24} /></div>
                <h3>{g.title}</h3>
                <p className="muted small">{g.text}</p>
                <div className="chips" style={{ marginTop: 14 }}>
                  {g.items.map((t) => <span key={t.name} className="chip">{t.name}</span>)}
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: 34 }}>
            <Marquee
              items={allTech}
              speed={46}
              renderItem={(t) => <span className="tech-pill">{t}</span>}
            />
          </div>
          <div className="center" style={{ marginTop: 30 }}>
            <Link to="/technologies" className="btn ghost">See the full stack</Link>
          </div>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <section className="section tight alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Statistics &amp; Achievements</span>
            <h2>Nine years, counted honestly</h2>
          </div>
          <StatBar stats={stats} />
        </div>
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Featured Projects</span>
            <h2>Work we can point at</h2>
            <p className="lead">Client products and student capstones — with the outcome numbers, not just screenshots.</p>
          </div>
          <Carousel
            ariaLabel="Featured projects"
            items={projects.slice(0, 8)}
            perView={3}
            autoplay={5800}
            renderItem={(p) => <ProjectCard project={p} />}
          />
          <div className="center" style={{ marginTop: 32 }}>
            <Link to="/projects" className="btn">Browse all projects</Link>
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Student Testimonials</span>
            <h2>What our students say</h2>
            <p className="lead"><Stars value={5} /> 4.8 average across 600+ Google reviews</p>
          </div>
          <Carousel
            ariaLabel="Student testimonials"
            items={studentReviews}
            perView={3}
            autoplay={6400}
            renderItem={(r) => <ReviewCard r={r} />}
          />

          <div className="section-head center" style={{ marginTop: 64 }}>
            <span className="eyebrow">Client Testimonials</span>
            <h2>What our clients say</h2>
          </div>
          <Carousel
            ariaLabel="Client testimonials"
            items={clientReviews}
            perView={3}
            autoplay={7000}
            renderItem={(r) => <ReviewCard r={r} showCourse={false} />}
          />
          <div className="center" style={{ marginTop: 32 }}>
            <Link to="/testimonials" className="btn ghost">Read all reviews &amp; success stories</Link>
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <CTA
        title="Ready to start — as a client or a student?"
        text="Book a free demo class, or tell us about the software you need. Either way, you talk to an engineer, not a salesperson."
        primary={{ to: '/book-demo', label: 'Book a Free Demo Class' }}
        secondary={{ to: '/contact', label: 'Discuss a Project' }}
      />

      {/* ---------- CONTACT ---------- */}
      <section className="section" id="contact">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <span className="eyebrow">Contact Information</span>
              <h2>Come and see the place</h2>
              <p className="lead">
                We are in Hinjawadi Phase 1, ten minutes from the Wakad bridge. Walk in during working
                hours and someone will show you a live class.
              </p>
              <ul className="contact-lines">
                <li><span className="ci" aria-hidden><Icon name="map-pin" size={18} /></span><div><strong>Pune Office</strong><em>{company.address.line1}<br />{company.address.line2}</em></div></li>
                <li><span className="ci" aria-hidden><Icon name="phone" size={18} /></span><div><strong>Phone</strong><em><a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a> · <a href={`tel:${company.phone2.replace(/\s/g, '')}`}>{company.phone2}</a></em></div></li>
                <li><span className="ci" aria-hidden><Icon name="mail" size={18} /></span><div><strong>Email</strong><em><a href={`mailto:${company.email}`}>{company.email}</a></em></div></li>
                <li><span className="ci" aria-hidden><Icon name="clock" size={18} /></span><div><strong>Business Hours</strong><em>Mon–Fri 9:30 AM – 7:30 PM · Sat 10 AM – 6 PM</em></div></li>
              </ul>
              <div className="btn-row">
                <a className="btn" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer noopener"><Icon name="message-circle" size={15} /> WhatsApp Us</a>
                <Link to="/contact" className="btn ghost">Full contact page</Link>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <EnquiryForm variant="general" title="Send us an enquiry" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA } from '../components/Cards';
import EnquiryForm from '../components/EnquiryForm';
import Icon from '../components/Icon';

const offerings = [
  { icon: 'building', title: 'Training for Companies', text: 'Team upskilling delivered at your office or online, scheduled around your sprint calendar.', points: ['Batch sizes from 8 to 60', 'On-site in Pune or fully remote', 'Weekday, weekend or half-day formats', 'Progress reports for the reporting manager'] },
  { icon: 'workflow', title: 'Customized Training Programs', text: 'We read your codebase and build the syllabus around it — your patterns, your stack, your problems.', points: ['Pre-training skill assessment', 'Syllabus approved by your tech lead', 'Exercises written against your own repositories', 'Post-training assessment and gap report'] },
  { icon: 'trending-up', title: 'Employee Upskilling', text: 'Structured tracks that move a team from where it is to where the roadmap needs it to be.', points: ['Legacy to modern stack migrations', 'Cloud and DevOps enablement', 'Testing and code quality practices', 'AI and LLM application development'] },
  { icon: 'wrench', title: 'Technical Workshops', text: 'One to three day intensive sessions on a single topic, hands-on throughout.', points: ['React performance and architecture', 'Docker and Kubernetes fundamentals', 'Secure coding and OWASP Top 10', 'Prompt engineering and RAG for product teams'] },
  { icon: 'graduation-cap', title: 'College Training', text: 'Campus programmes that make final-year students employable before placement season.', points: ['Placement-oriented technical training', 'Aptitude and communication modules', 'Mock placement drives with real feedback', 'Faculty development programmes'] },
  { icon: 'container', title: 'Industrial Training', text: 'The 45-day and 6-month industrial training that engineering curricula require — done properly.', points: ['University-compliant project and report', 'Weekly mentor reviews', 'Certificate and viva preparation', 'Group or individual projects'] },
];

const clients = ['IT services companies (3)', 'Engineering colleges (6)', 'Manufacturing firms (4)', 'Fintech startups (2)', 'Healthcare providers (2)', 'Government skill programmes (1)'];

export default function CorporateTraining() {
  return (
    <>
      <PageHeader
        eyebrow="Corporate Training"
        title="Training built around your codebase, not a generic syllabus"
        subtitle="We have run upskilling programmes for IT companies, manufacturing firms and six engineering colleges across Maharashtra. Every programme starts by reading your actual code or curriculum."
        crumbs={[{ label: 'Corporate Training' }]}
        actions={<>
          <a href="#enquiry" className="btn">Request a proposal</a>
          <Link to="/training" className="btn ghost">See course catalogue</Link>
        </>}
      />

      <section className="section">
        <div className="container">
          <div className="grid g3">
            {offerings.map((o, i) => (
              <Reveal key={o.title} delay={i * 60} className="card">
                <div className="card-icon" aria-hidden><Icon name={o.icon} size={24} /></div>
                <h3>{o.title}</h3>
                <p className="muted small">{o.text}</p>
                <ul className="tick-list">{o.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">How a corporate engagement runs</span>
            <h2>From first call to post-training report</h2>
          </div>
          <div className="grid g4">
            {[
              { n: '01', t: 'Discovery', d: 'A call with your tech lead and HR to define the gap and the outcome you need.' },
              { n: '02', t: 'Assessment', d: 'A short skills assessment so the syllabus starts at the right level, not from scratch.' },
              { n: '03', t: 'Delivery', d: 'Live sessions with hands-on labs built from your own scenarios and codebase.' },
              { n: '04', t: 'Report', d: 'Post-training assessment, attendance and a written capability report per participant.' },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 60} className="card step-card">
                <span className="step-n">{s.n}</span>
                <h3>{s.t}</h3>
                <p className="muted small">{s.d}</p>
              </Reveal>
            ))}
          </div>

          <div className="card" style={{ marginTop: 34 }}>
            <h3>Organisations we have trained</h3>
            <div className="chips" style={{ marginTop: 12 }}>
              {clients.map((c) => <span key={c} className="chip">{c}</span>)}
            </div>
            <p className="form-note" style={{ marginTop: 14 }}>
              Client names are shared on request with their permission — we do not publish logos without it.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="enquiry">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <span className="eyebrow">Request a proposal</span>
              <h2>Tell us what your team needs to learn</h2>
              <p className="lead">
                Send us the skill gap and the team size. You will get a syllabus draft, a schedule option and
                a per-head cost within two working days.
              </p>
              <ul className="tick-list big">
                <li>Minimum batch size: 8 participants</li>
                <li>Delivery: on-site in Pune, at your office, or fully online</li>
                <li>Duration: from a one-day workshop to a twelve-week track</li>
                <li>Includes: material, labs, assessment and a capability report</li>
                <li>College programmes can be scheduled inside semester hours</li>
              </ul>
            </Reveal>
            <Reveal delay={100}>
              <EnquiryForm variant="general" title="Corporate training enquiry" />
            </Reveal>
          </div>
        </div>
      </section>

      <CTA
        title="Upskilling a team or a campus?"
        text="We will tell you honestly whether a training programme is the right answer — sometimes it is a hiring or tooling problem instead."
        primary={{ to: '/contact', label: 'Talk to us' }}
        secondary={{ to: '/training', label: 'Course catalogue' }}
      />
    </>
  );
}

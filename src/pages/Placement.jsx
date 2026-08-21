import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA, StatBar } from '../components/Cards';
import { successStories } from '../data/testimonials';
import { commonCourse } from '../data/courses';
import Icon from '../components/Icon';
import Carousel from '../components/Carousel';

const supports = [
  { icon: 'file-text', title: 'Resume Preparation', text: 'A one-page ATS-safe resume built with you in a live session — not a template you fill in later.', points: ['Single column, parser-friendly formatting', 'Project descriptions written in impact language', 'Role-specific versions for each application', 'Reviewed again after every four rejections'] },
  { icon: 'link', title: 'LinkedIn Optimization', text: 'The profile recruiters actually search. Headline, about, skills and featured work.', points: ['Keyword-aligned headline and about section', 'Skills ordered for recruiter search', 'Featured section with live project links', 'Connection and outreach message templates'] },
  { icon: 'github', title: 'GitHub Profile Setup', text: 'Recruiters open it. We make sure what they find helps you.', points: ['Profile README that explains who you are', 'Four pinned repositories with proper READMEs', 'Commit history cleaned and made meaningful', 'Contribution habits you can sustain'] },
  { icon: 'globe', title: 'Portfolio Development', text: 'A hosted personal site with your projects, case studies and contact details.', points: ['Custom domain setup and hosting', 'Case studies, not just screenshots', 'Responsive and accessible build', 'Analytics so you know who visited'] },
  { icon: 'mic', title: 'Mock Interviews', text: 'Weekly, recorded, with written feedback — until the answers stop being vague.', points: ['Technical rounds with a working engineer', 'DSA and problem-solving sessions', 'Recorded playback with timestamped notes', 'Company-specific rounds once shortlisted'] },
  { icon: 'laptop', title: 'Technical Interview Prep', text: 'Question banks, coding rounds and system design basics for the role you are targeting.', points: ['Topic-wise question banks with model answers', 'Timed coding round practice', 'Project deep-dive rehearsal', 'System design fundamentals for freshers'] },
  { icon: 'handshake', title: 'HR Interview Prep', text: 'The round people underprepare for and lose offers in.', points: ['Self introduction that is not a resume readout', 'Strength, weakness and gap-year questions', 'Salary negotiation practice', 'Situational and behavioural questions'] },
  { icon: 'briefcase', title: 'Job Assistance', text: 'Profiles shared with 180+ hiring partners, and interview calls until you are placed.', points: ['Dedicated placement coordinator per batch', 'Unlimited interview calls, no time limit', 'Alumni referrals inside partner companies', 'Post-joining check-in after 3 months'] },
];

const stats = [
  { value: '92%', label: 'Placement Rate' },
  { value: '180+', label: 'Hiring Partners' },
  { value: '₹4.8 LPA', label: 'Average Package' },
  { value: '₹14 LPA', label: 'Highest Package' },
  { value: '6 wks', label: 'Median Time to Offer' },
  { value: '4200+', label: 'Alumni Network' },
];

export default function Placement() {
  return (
    <>
      <PageHeader
        eyebrow="Placement & Career Support"
        title="The part most institutes treat as an afterthought"
        subtitle="Resume, LinkedIn, GitHub, portfolio, mock interviews and job assistance are part of every course — not a paid add-on and not a vague promise."
        crumbs={[{ label: 'Placement Support' }]}
        actions={<>
          <Link to="/training" className="btn">See courses</Link>
          <Link to="/testimonials" className="btn ghost">Success stories</Link>
        </>}
      />

      <section className="section tight">
        <div className="container"><StatBar stats={stats} /></div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">What we do</span>
            <h2>Eight things we work on with you</h2>
          </div>
          <div className="grid g2">
            {supports.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 70} className="card">
                <div className="card-icon" aria-hidden><Icon name={s.icon} size={24} /></div>
                <h3>{s.title}</h3>
                <p className="muted small">{s.text}</p>
                <ul className="tick-list">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Success Stories</span>
            <h2>People who changed careers here</h2>
            <p className="lead">Real names, real timelines, and the honest version of how long it took.</p>
          </div>
          <Carousel
            ariaLabel="Success stories"
            items={successStories}
            perView={2}
            perViewMd={1}
            autoplay={7200}
            renderItem={(s) => (
              <div className="card story-card">
                <div className="story-head">
                  <span className="avatar big" aria-hidden>{s.initials}</span>
                  <div>
                    <h3>{s.name}</h3>
                    <p className="muted small" style={{ margin: 0 }}>{s.from}</p>
                    <p className="brand-text-color" style={{ margin: 0 }}>→ {s.to}</p>
                  </div>
                </div>
                <div className="chips">
                  <span className="chip brand">{s.package}</span>
                  <span className="chip">{s.duration}</span>
                </div>
                <p className="muted small">{s.story}</p>
              </div>
            )}
          />
        </div>
      </section>

      <section className="section">
        <div className="container narrow-container">
          <div className="section-head center">
            <span className="eyebrow">Being straight with you</span>
            <h2>What placement assistance is and is not</h2>
          </div>
          <div className="card">
            <h3>What we guarantee</h3>
            <ul className="tick-list big">{commonCourse.placement.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="divider" />
            <h3>What we do not</h3>
            <ul className="tick-list big">
              <li>We do not guarantee a job. Nobody honestly can — the offer is the company's decision.</li>
              <li>We do not promise a package figure. Averages are published above; individual results vary.</li>
              <li>We do not send profiles for students who have not completed their projects.</li>
              <li>We do not charge a separate placement fee, and we never take a cut of your salary.</li>
            </ul>
          </div>
        </div>
      </section>

      <CTA
        title="Want this support behind your job search?"
        text="It comes with every course. Book a free demo class and ask the placement team anything."
        primary={{ to: '/book-demo', label: 'Book a free demo' }}
        secondary={{ to: '/training', label: 'Browse courses' }}
      />
    </>
  );
}

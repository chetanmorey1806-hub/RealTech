import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CourseCard, CTA, StatBar } from '../components/Cards';
import { courses, courseCategories, commonCourse } from '../data/courses';
import Icon from '../components/Icon';
import Carousel from '../components/Carousel';

const stats = [
  { value: '24', label: 'Courses' },
  { value: '4200+', label: 'Students Trained' },
  { value: '92%', label: 'Placement Rate' },
  { value: '4.8/5', label: 'Average Rating' },
  { value: '180+', label: 'Hiring Partners' },
  { value: '100%', label: 'Project Based' },
];

export default function Training() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return courses.filter((c) => {
      const okCat = cat === 'All' || c.category === cat;
      const okQ = !term || `${c.name} ${c.tagline} ${c.careers.join(' ')} ${c.category}`.toLowerCase().includes(term);
      return okCat && okQ;
    });
  }, [cat, q]);

  return (
    <>
      <PageHeader
        eyebrow="IT Training Programs"
        title="Courses built around the job you want, not the syllabus we already had"
        subtitle="Every programme includes live projects, weekly assignments, mock interviews, resume and portfolio building, a certificate and placement assistance."
        crumbs={[{ label: 'Training' }]}
        actions={<>
          <Link to="/book-demo" className="btn">Book a free demo class</Link>
          <Link to="/placement" className="btn ghost">Placement support</Link>
        </>}
      />

      <section className="section tight">
        <div className="container"><StatBar stats={stats} /></div>
      </section>

      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Most enrolled</span>
            <h2>Where most students start</h2>
          </div>
          <Carousel
            ariaLabel="Most enrolled courses"
            items={[...courses].sort((a, b) => b.students - a.students).slice(0, 8)}
            perView={3}
            autoplay={5200}
            renderItem={(c) => <CourseCard course={c} />}
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="filter-bar">
            <div className="filter-pills">
              <button className={`fpill ${cat === 'All' ? 'on' : ''}`} onClick={() => setCat('All')}>
                All <span>{courses.length}</span>
              </button>
              {courseCategories.map((c) => (
                <button key={c.title} className={`fpill ${cat === c.title ? 'on' : ''}`} onClick={() => setCat(c.title)}>
                  <Icon name={c.icon} size={20} /> {c.title}
                  <span>{courses.filter((x) => x.category === c.title).length}</span>
                </button>
              ))}
            </div>
            <input
              className="input filter-search"
              placeholder="Search courses, skills or job roles…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search courses"
            />
          </div>

          {list.length === 0 ? (
            <p className="muted center" style={{ padding: '40px 0' }}>
              No course matches “{q}”. Try “React”, “data”, “testing” or clear the search.
            </p>
          ) : (
            <div className="grid g3">
              {list.map((c, i) => <CourseCard key={c.slug} course={c} delay={(i % 3) * 60} />)}
            </div>
          )}
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Included in every course</span>
            <h2>What you get, whichever programme you pick</h2>
          </div>
          <div className="grid g4">
            {[
              { icon: 'users', t: 'Live training', d: 'Online and offline batches with recordings of every session.' },
              { icon: 'wrench', t: 'Real projects', d: 'Two to four builds you deploy and can show in interviews.' },
              { icon: 'file-text', t: 'Assignments', d: 'Weekly tasks reviewed by the trainer, not auto-graded.' },
              { icon: 'mic', t: 'Mock interviews', d: 'Technical and HR rounds with written feedback.' },
              { icon: 'file-text', t: 'Resume & portfolio', d: 'ATS resume, LinkedIn, GitHub and a hosted portfolio site.' },
              { icon: 'award', t: 'Certificate', d: 'QR-verifiable completion and internship certificates.' },
              { icon: 'briefcase', t: 'Placement help', d: 'Unlimited interview calls until you are placed.' },
              { icon: 'infinity', t: 'Lifetime access', d: 'Course material and future batch recordings stay with you.' },
            ].map((x, i) => (
              <Reveal key={x.t} delay={i * 40} className="card">
                <div className="card-icon" aria-hidden><Icon name={x.icon} size={24} /></div>
                <h3>{x.t}</h3>
                <p className="muted small">{x.d}</p>
              </Reveal>
            ))}
          </div>

          <div className="card" style={{ marginTop: 34 }}>
            <h3>Batch timings</h3>
            <p className="muted small">Pick what fits around your college or job. Batches start every month.</p>
            <div className="chips" style={{ marginTop: 14 }}>
              {commonCourse.batchOptions.map((b) => <span key={b} className="chip">{b}</span>)}
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Still deciding which course?"
        text="Tell a counsellor your background and where you want to be in a year. They will recommend one course — not three."
        primary={{ to: '/contact', label: 'Talk to a counsellor' }}
        secondary={{ to: '/book-demo', label: 'Attend a free demo' }}
      />
    </>
  );
}

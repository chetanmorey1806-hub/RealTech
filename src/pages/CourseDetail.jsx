import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA, CourseCard, Stars } from '../components/Cards';
import EnquiryForm from '../components/EnquiryForm';
import { getCourse, courses, commonCourse, trainers } from '../data/courses';
import { studentReviews } from '../data/testimonials';
import Icon from '../components/Icon';
import Carousel from '../components/Carousel';

const sections = [
  ['overview', 'Overview'],
  ['eligibility', 'Who Can Join'],
  ['syllabus', 'Syllabus'],
  ['projects', 'Projects'],
  ['career', 'Career Support'],
  ['trainer', 'Trainer'],
  ['fees', 'Fees'],
  ['enquiry', 'Enquiry'],
];

export default function CourseDetail() {
  const { slug } = useParams();
  const course = getCourse(slug);
  const [openModule, setOpenModule] = useState(0);

  if (!course) return <Navigate to="/training" replace />;

  const trainer = trainers[course.trainer];
  const related = courses.filter((c) => c.category === course.category && c.slug !== course.slug).slice(0, 3);
  const reviews = studentReviews.filter((r) => r.course === course.name);

  return (
    <>
      <PageHeader
        eyebrow={course.category}
        title={course.name}
        subtitle={course.tagline}
        crumbs={[{ label: 'Training', to: '/training' }, { label: course.name }]}
        actions={<>
          <a href="#enquiry" className="btn">Enquire &amp; Enrol</a>
          <Link to="/book-demo" className="btn ghost">Book a free demo</Link>
        </>}
      />

      {/* quick facts strip */}
      <div className="facts">
        <div className="container facts-in">
          <div><span>Duration</span><strong>{course.duration}</strong></div>
          <div><span>Training hours</span><strong>{course.hours}</strong></div>
          <div><span>Level</span><strong>{course.level}</strong></div>
          <div><span>Mode</span><strong>Online &amp; Offline</strong></div>
          <div><span>Fees</span><strong>{course.fee}</strong></div>
          <div><span>Rating</span><strong><Stars value={course.rating} /> {course.rating}</strong></div>
        </div>
      </div>

      <nav className="jumpbar" aria-label="On this page">
        <div className="container jumpbar-in">
          {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
      </nav>

      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div className="prose">
              {/* Overview */}
              <div id="overview">
                <span className="eyebrow">Training Overview</span>
                <h2>About this programme</h2>
                <p className="lead">{course.overview}</p>
                <div className="chips" style={{ marginTop: 16 }}>
                  {course.highlights.map((h) => <span key={h} className="chip brand">{h}</span>)}
                </div>
              </div>

              {/* Who can join / prerequisites */}
              <div id="eligibility" className="grid g2" style={{ marginTop: 48 }}>
                <Reveal className="card">
                  <h3>Who Can Join?</h3>
                  <ul className="tick-list">{course.whoCanJoin.map((w) => <li key={w}>{w}</li>)}</ul>
                </Reveal>
                <Reveal delay={80} className="card">
                  <h3>Prerequisites</h3>
                  <ul className="tick-list">{course.prerequisites.map((p) => <li key={p}>{p}</li>)}</ul>
                </Reveal>
              </div>

              {/* Syllabus */}
              <div id="syllabus" style={{ marginTop: 56 }}>
                <span className="eyebrow">Complete Syllabus</span>
                <h2>{course.syllabus.length} modules · {course.syllabus.reduce((n, m) => n + m.topics.length, 0)} topics</h2>
                <p className="muted">Click a module to see the topics covered.</p>
                <div className="accordion">
                  {course.syllabus.map((m, i) => (
                    <div key={m.module} className={`acc-item ${openModule === i ? 'open' : ''}`}>
                      <button className="acc-head" onClick={() => setOpenModule(openModule === i ? -1 : i)} aria-expanded={openModule === i}>
                        <span className="acc-n">{String(i + 1).padStart(2, '0')}</span>
                        <span className="acc-title">{m.module}</span>
                        <span className="acc-count">{m.topics.length} topics</span>
                        <span className="acc-caret" aria-hidden>{openModule === i ? '−' : '+'}</span>
                      </button>
                      {openModule === i && (
                        <ul className="acc-body">
                          {m.topics.map((t) => <li key={t}>{t}</li>)}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Duration & mode */}
              <div className="grid g2" style={{ marginTop: 56 }}>
                <Reveal className="card">
                  <h3>Duration</h3>
                  <p className="muted small">
                    {course.duration} · {course.hours} of live training. Fast-track completion is possible
                    in the full-time daily batch; the weekend batch runs a little longer.
                  </p>
                  <div className="chips">{commonCourse.batchOptions.map((b) => <span key={b} className="chip">{b}</span>)}</div>
                </Reveal>
                <Reveal delay={80} className="card">
                  <h3>Online / Offline Training</h3>
                  <ul className="tick-list">
                    <li>Live online classes over Zoom with screen sharing and doubt sessions</li>
                    <li>Offline classroom at Hinjawadi Phase 1, Pune with lab machines</li>
                    <li>Every session recorded and available to you for life</li>
                    <li>Switch between online and offline in the same batch if you need to</li>
                    <li>WhatsApp group with your trainer for doubts between sessions</li>
                  </ul>
                </Reveal>
              </div>

              {/* Projects & assignments */}
              <div id="projects" className="grid g2" style={{ marginTop: 56 }}>
                <Reveal className="card">
                  <h3>Projects</h3>
                  <p className="muted small">You build and deploy these — they become your interview portfolio.</p>
                  <ul className="tick-list">{course.projects.map((p) => <li key={p}>{p}</li>)}</ul>
                </Reveal>
                <Reveal delay={80} className="card">
                  <h3>Assignments</h3>
                  <p className="muted small">Reviewed by the trainer with written feedback, not auto-graded.</p>
                  <ul className="tick-list">{course.assignments.map((a) => <li key={a}>{a}</li>)}</ul>
                </Reveal>
              </div>

              <Reveal className="card" style={{ marginTop: 22 }}>
                <h3>Tools you will use</h3>
                <div className="chips" style={{ marginTop: 10 }}>
                  {course.tools.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
              </Reveal>

              {/* Career support */}
              <div id="career" style={{ marginTop: 56 }}>
                <span className="eyebrow">Career Support</span>
                <h2>What happens after the syllabus ends</h2>
                <div className="grid g2" style={{ marginTop: 22 }}>
                  <Reveal className="card">
                    <h3>Interview Preparation</h3>
                    <ul className="tick-list">{commonCourse.interviewPrep.map((x) => <li key={x}>{x}</li>)}</ul>
                  </Reveal>
                  <Reveal delay={70} className="card">
                    <h3>Resume Building</h3>
                    <ul className="tick-list">{commonCourse.resumeBuilding.map((x) => <li key={x}>{x}</li>)}</ul>
                  </Reveal>
                  <Reveal delay={140} className="card">
                    <h3>Placement Assistance</h3>
                    <ul className="tick-list">{commonCourse.placement.map((x) => <li key={x}>{x}</li>)}</ul>
                  </Reveal>
                  <Reveal delay={210} className="card">
                    <h3>Certificate</h3>
                    <p className="muted small">{commonCourse.certificate.title}</p>
                    <ul className="tick-list">{commonCourse.certificate.points.map((x) => <li key={x}>{x}</li>)}</ul>
                    <Link to="/verify-certificate" className="text-link">Verify a certificate →</Link>
                  </Reveal>
                </div>

                <Reveal className="card" style={{ marginTop: 22 }}>
                  <h3>Roles this course prepares you for</h3>
                  <div className="chips" style={{ marginTop: 10 }}>
                    {course.careers.map((c) => <span key={c} className="chip brand">{c}</span>)}
                  </div>
                  <h3 style={{ marginTop: 22 }}>Learning outcomes</h3>
                  <ul className="tick-list">{course.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
                </Reveal>
              </div>

              {/* Trainer */}
              <div id="trainer" style={{ marginTop: 56 }}>
                <span className="eyebrow">Trainer Details</span>
                <h2>Who teaches this course</h2>
                <Reveal className="card trainer-card">
                  <span className="avatar big" aria-hidden>{trainer.initials}</span>
                  <div>
                    <h3>{trainer.name}</h3>
                    <p className="brand-text-color">{trainer.role} · {trainer.exp} experience</p>
                    <p className="muted small">Focus areas: {trainer.focus}</p>
                    <p className="muted small">
                      {trainer.name.split(' ')[0]} is part of the delivery team and rotates between client
                      projects and training. Sessions are taught live with code written in front of you —
                      including the bugs.
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* Reviews */}
              {reviews.length > 0 && (
                <div style={{ marginTop: 56 }}>
                  <span className="eyebrow">Student feedback</span>
                  <h2>From this batch</h2>
                  {reviews.map((r) => (
                    <Reveal key={r.name} className="card" style={{ marginTop: 16 }}>
                      <Stars value={r.rating} />
                      <p style={{ marginTop: 10 }}>“{r.text}”</p>
                      <p className="muted small" style={{ margin: 0 }}><strong>{r.name}</strong> — now {r.now}</p>
                    </Reveal>
                  ))}
                </div>
              )}

              {/* Fees */}
              <div id="fees" style={{ marginTop: 56 }}>
                <span className="eyebrow">Fees Information</span>
                <h2>Transparent pricing</h2>
                <Reveal className="card fees-card">
                  <div>
                    <span className="muted small">Course fee</span>
                    <strong className="fee-amount">{course.fee}</strong>
                    <p className="muted small">{course.feeNote}</p>
                  </div>
                  <ul className="tick-list">
                    <li>No hidden charges — material, projects and certificate included</li>
                    <li>EMI available in 2–3 instalments with no interest</li>
                    <li>10% discount on full upfront payment</li>
                    <li>15% group discount for three or more students enrolling together</li>
                    <li>Special fee for students from Tier-3 colleges — ask a counsellor</li>
                    <li>Online payment via UPI, card or net banking; receipts issued instantly</li>
                  </ul>
                  <a href="#enquiry" className="btn">Enrol / Ask about fees</a>
                </Reveal>
              </div>

              {/* Enquiry */}
              <div id="enquiry" style={{ marginTop: 56 }}>
                <span className="eyebrow">Enquiry Form</span>
                <h2>Enquire about {course.name}</h2>
                <p className="muted">A counsellor will call within one working day with batch dates and the fee breakup.</p>
                <div style={{ marginTop: 20 }}>
                  <EnquiryForm variant="course" preset={course.name} />
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="sticky-side">
              <div className="card">
                <h3 style={{ marginBottom: 4 }}>{course.fee}</h3>
                <p className="muted small">{course.feeNote}</p>
                <ul className="side-facts">
                  <li><span>Duration</span><strong>{course.duration}</strong></li>
                  <li><span>Hours</span><strong>{course.hours}</strong></li>
                  <li><span>Level</span><strong>{course.level}</strong></li>
                  <li><span>Modules</span><strong>{course.syllabus.length}</strong></li>
                  <li><span>Projects</span><strong>{course.projects.length}</strong></li>
                  <li><span>Students</span><strong>{course.students}+</strong></li>
                  <li><span>Certificate</span><strong>Yes</strong></li>
                  <li><span>Placement</span><strong>Assisted</strong></li>
                </ul>
                <a href="#enquiry" className="btn block">Enrol Now</a>
                <Link to="/book-demo" className="btn ghost block" style={{ marginTop: 10 }}>Free Demo Class</Link>
                <a
                  className="btn ghost block"
                  style={{ marginTop: 10 }}
                  href={`https://wa.me/919876543210?text=${encodeURIComponent(`Hi Real-Tech, I want details about the ${course.name} course.`)}`}
                  target="_blank" rel="noreferrer noopener"
                ><Icon name="message-circle" size={15} /> WhatsApp us</a>
              </div>

              {related.length > 0 && (
                <div className="card" style={{ marginTop: 20 }}>
                  <h3>Related courses</h3>
                  <ul className="side-list">
                    {related.map((c) => (
                      <li key={c.slug}><Link to={`/training/${c.slug}`}><Icon name={c.icon} size={20} /> {c.name}</Link></li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section alt">
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow">More in {course.category}</span>
              <h2>Related programmes</h2>
            </div>
            <Carousel
              ariaLabel="Related courses"
              items={related}
              perView={3}
              autoplay={5400}
              renderItem={(c) => <CourseCard course={c} />}
            />
          </div>
        </section>
      )}

      <CTA
        title={`Ready to start ${course.name}?`}
        text="Batches begin every month, online and offline. Attend a free demo class before you decide."
        primary={{ to: '/book-demo', label: 'Book a free demo' }}
        secondary={{ to: '/contact', label: 'Talk to a counsellor' }}
      />
    </>
  );
}

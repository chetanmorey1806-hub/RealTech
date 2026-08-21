import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import EnquiryForm from '../components/EnquiryForm';
import { CTA } from '../components/Cards';
import { commonCourse } from '../data/courses';
import Icon from '../components/Icon';

export default function BookDemo() {
  return (
    <>
      <PageHeader
        eyebrow="Demo Class Booking"
        title="Sit in on a real class before you pay anything"
        subtitle="A demo at Real-Tech means joining a live batch mid-topic — not a separate sales session with slides. You will see exactly what the next six months look like."
        crumbs={[{ label: 'Book a Demo' }]}
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <span className="eyebrow">What to expect</span>
              <h2>How the demo works</h2>
              <div className="timeline" style={{ marginTop: 22 }}>
                {[
                  ['Step 1', 'You pick a course and a preferred mode. We confirm a slot on WhatsApp within a working day.'],
                  ['Step 2', 'You join a live running batch — online over Zoom or in the Hinjawadi classroom.'],
                  ['Step 3', 'Stay for the full session, ask questions, and talk to current students afterwards.'],
                  ['Step 4', 'A counsellor walks you through fees, batch dates and the placement process. No pressure to decide on the spot.'],
                ].map(([s, t], i) => (
                  <Reveal key={s} delay={i * 60} className="tl-item">
                    <span className="tl-year" style={{ minWidth: 74 }}>{s}</span>
                    <div className="tl-body"><p>{t}</p></div>
                  </Reveal>
                ))}
              </div>

              <div className="card" style={{ marginTop: 26 }}>
                <h3>Available batch timings</h3>
                <div className="chips" style={{ marginTop: 12 }}>
                  {commonCourse.batchOptions.map((b) => <span key={b} className="chip">{b}</span>)}
                </div>
                <p className="form-note" style={{ marginTop: 14 }}>
                  Demo classes run Monday to Saturday. New batches start every month.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <EnquiryForm variant="demo" title="Book your free demo class" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="grid g4">
            {[
              { icon: '🆓', t: 'Completely free', d: 'No fee, no card details, no commitment of any kind.' },
              { icon: 'video', t: 'A real session', d: 'You join a running batch, not a demo built for visitors.' },
              { icon: '️', t: 'Meet the trainer', d: 'The person who would actually teach your batch takes the class.' },
              { icon: 'users', t: 'Talk to students', d: 'Ask current students what the course is really like, without us in the room.' },
            ].map((x, i) => (
              <Reveal key={x.t} delay={i * 60} className="card">
                <div className="card-icon" aria-hidden><Icon name={x.icon} size={24} /></div>
                <h3>{x.t}</h3>
                <p className="muted small">{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Still have questions?"
        text="Call us and ask them directly — you will get a trainer or a counsellor, not a script."
        primary={{ to: '/contact', label: 'Contact us' }}
        secondary={{ to: '/training', label: 'Browse courses' }}
      />
    </>
  );
}

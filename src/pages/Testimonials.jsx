import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { ReviewCard, CTA, Stars, StatBar } from '../components/Cards';
import { studentReviews, clientReviews, googleReviews, videoTestimonials, successStories } from '../data/testimonials';
import Carousel from '../components/Carousel';

const tabs = ['Students', 'Clients', 'Google Reviews', 'Video', 'Success Stories'];

const stats = [
  { value: '4.8/5', label: 'Average Rating' },
  { value: '600+', label: 'Google Reviews' },
  { value: '4200+', label: 'Students Trained' },
  { value: '350+', label: 'Projects Delivered' },
  { value: '92%', label: 'Placement Rate' },
  { value: '96%', label: 'Would Recommend' },
];

export default function Testimonials() {
  const [tab, setTab] = useState('Students');

  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title="What students and clients actually say"
        subtitle="Unedited reviews from people who trained here and companies whose software we built. Including the four-star ones."
        crumbs={[{ label: 'Testimonials' }]}
      />

      <section className="section tight">
        <div className="container"><StatBar stats={stats} /></div>
      </section>

      <section className="section tight" style={{ paddingTop: 4 }}>
        <div className="container">
          <Carousel
            ariaLabel="Featured reviews"
            items={[...studentReviews.slice(0, 5), ...clientReviews.slice(0, 3)]}
            perView={3}
            autoplay={6000}
            renderItem={(r) => <ReviewCard r={r} />}
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="filter-pills" style={{ justifyContent: 'center', marginBottom: 34 }}>
            {tabs.map((t) => (
              <button key={t} className={`fpill ${tab === t ? 'on' : ''}`} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>

          {tab === 'Students' && (
            <div className="grid g3">
              {studentReviews.map((r, i) => <ReviewCard key={r.name} r={r} delay={(i % 3) * 60} />)}
            </div>
          )}

          {tab === 'Clients' && (
            <div className="grid g3">
              {clientReviews.map((r, i) => <ReviewCard key={r.name} r={r} delay={(i % 3) * 60} showCourse={false} />)}
            </div>
          )}

          {tab === 'Google Reviews' && (
            <>
              <div className="card center" style={{ marginBottom: 26 }}>
                <h3 style={{ marginBottom: 4 }}>4.8 out of 5</h3>
                <Stars value={5} />
                <p className="muted small" style={{ marginTop: 8 }}>Based on 600+ reviews on Google Business Profile · Real-Tech, Hinjawadi, Pune</p>
                <a className="btn ghost sm" href="https://www.google.com/maps" target="_blank" rel="noreferrer noopener">Open on Google ↗</a>
              </div>
              <div className="grid g3">
                {googleReviews.map((r, i) => (
                  <Reveal key={r.name} delay={(i % 3) * 60} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Stars value={r.rating} />
                      <span className="muted" style={{ fontSize: '.78rem' }}>{r.when}</span>
                    </div>
                    <p style={{ marginTop: 12 }}>“{r.text}”</p>
                    <div className="review-who">
                      <span className="avatar" aria-hidden>{r.name.charAt(0)}</span>
                      <span><strong>{r.name}</strong><em>Google review</em></span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </>
          )}

          {tab === 'Video' && (
            <div className="grid g2">
              {videoTestimonials.map((v, i) => (
                <Reveal key={v.name} delay={(i % 2) * 70} className="card video-card">
                  <div className="video-thumb">
                    <span className="avatar big" aria-hidden>{v.initials}</span>
                    <button className="play-btn" aria-label={`Play video testimonial from ${v.name}`}>▶</button>
                    <span className="video-len">{v.length}</span>
                  </div>
                  <h3>{v.title}</h3>
                  <p className="muted small">{v.name} · {v.course}</p>
                </Reveal>
              ))}
              <p className="form-note" style={{ gridColumn: '1/-1', textAlign: 'center' }}>
                Video testimonials are hosted on our YouTube channel. Player embedding is disabled in this demo build.
              </p>
            </div>
          )}

          {tab === 'Success Stories' && (
            <div className="grid g2">
              {successStories.map((s, i) => (
                <Reveal key={s.name} delay={(i % 2) * 70} className="card story-card">
                  <div className="story-head">
                    <span className="avatar big" aria-hidden>{s.initials}</span>
                    <div>
                      <h3>{s.name}</h3>
                      <p className="muted small" style={{ margin: 0 }}>{s.from}</p>
                      <p className="brand-text-color" style={{ margin: 0 }}>→ {s.to}</p>
                    </div>
                  </div>
                  <div className="chips"><span className="chip brand">{s.package}</span><span className="chip">{s.duration}</span></div>
                  <p className="muted small">{s.story}</p>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTA
        title="Want to be the next story here?"
        text="Book a free demo class, meet the trainer, and decide afterwards."
        primary={{ to: '/book-demo', label: 'Book a free demo' }}
        secondary={{ to: '/training', label: 'Browse courses' }}
      />
    </>
  );
}

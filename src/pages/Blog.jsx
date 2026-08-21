import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA } from '../components/Cards';
import { posts, blogCategories } from '../data/blog';
import { formatDate } from '../lib/storage';
import Carousel from '../components/Carousel';

export default function Blog() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return posts.filter((p) =>
      (cat === 'All' || p.category === cat) &&
      (!term || `${p.title} ${p.excerpt} ${p.category} ${p.author}`.toLowerCase().includes(term))
    );
  }, [cat, q]);

  const [featured, ...rest] = list;

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Notes from the delivery team and the classroom"
        subtitle="Tutorials, interview preparation, career guidance and honest opinions about technology — written by the people who teach here."
        crumbs={[{ label: 'Blog' }]}
      />

      <section className="section tight">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Latest</span>
            <h2>Fresh from the team</h2>
          </div>
          <Carousel
            ariaLabel="Latest articles"
            items={posts.slice(0, 6)}
            perView={3}
            autoplay={6200}
            renderItem={(p) => (
              <Link to={`/blog/${p.slug}`} className="card hoverable post-card slide-post">
                <div className="post-thumb" style={{ '--accent': p.accent }}><span aria-hidden>{p.category.charAt(0)}</span></div>
                <div className="slide-post-body">
                  <span className="chip">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p className="muted small">{p.excerpt}</p>
                  <p className="muted" style={{ fontSize: '.78rem', margin: 0 }}>{p.author} · {formatDate(p.date)} · {p.read}</p>
                </div>
              </Link>
            )}
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="filter-bar">
            <div className="filter-pills">
              {blogCategories.map((c) => (
                <button key={c} className={`fpill ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>
            <input className="input filter-search" placeholder="Search articles…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search articles" />
          </div>

          {list.length === 0 && <p className="muted center" style={{ padding: '40px 0' }}>No articles match “{q}”.</p>}

          {featured && (
            <Reveal className="card hoverable feature-post" style={{ marginBottom: 28 }}>
              <Link to={`/blog/${featured.slug}`} className="stretch feature-in">
                <div className="feature-thumb" style={{ '--accent': featured.accent }}>
                  <span aria-hidden>{featured.category.charAt(0)}</span>
                </div>
                <div>
                  <span className="chip brand">{featured.category}</span>
                  <h2 style={{ marginTop: 12 }}>{featured.title}</h2>
                  <p className="lead">{featured.excerpt}</p>
                  <p className="muted small">{featured.author} · {formatDate(featured.date)} · {featured.read} read</p>
                  <span className="text-link">Read article →</span>
                </div>
              </Link>
            </Reveal>
          )}

          <div className="grid g3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 60} className="card hoverable post-card">
                <Link to={`/blog/${p.slug}`} className="stretch">
                  <div className="post-thumb" style={{ '--accent': p.accent }}><span aria-hidden>{p.category.charAt(0)}</span></div>
                  <span className="chip">{p.category}</span>
                  <h3 style={{ marginTop: 10 }}>{p.title}</h3>
                  <p className="muted small">{p.excerpt}</p>
                  <p className="muted" style={{ fontSize: '.78rem', margin: 0 }}>{p.author} · {formatDate(p.date)} · {p.read}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Prefer learning with a trainer?"
        text="Our courses cover all of this and much more, with someone to ask when you get stuck."
        primary={{ to: '/training', label: 'Browse courses' }}
        secondary={{ to: '/book-demo', label: 'Free demo class' }}
      />
    </>
  );
}

import { Link, Navigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA } from '../components/Cards';
import { getPost, posts } from '../data/blog';
import { formatDate } from '../lib/storage';
import { WhatsAppIcon } from '../components/Icon';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  if (!post) return <Navigate to="/blog" replace />;

  const related = posts.filter((p) => p.slug !== slug && p.category === post.category).slice(0, 3);
  const fallback = posts.filter((p) => p.slug !== slug).slice(0, 3);
  const more = related.length ? related : fallback;

  const share = (network) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(post.title);
    const targets = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      x: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    };
    window.open(targets[network], '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <PageHeader
        eyebrow={post.category}
        title={post.title}
        subtitle={post.excerpt}
        crumbs={[{ label: 'Blog', to: '/blog' }, { label: post.category }]}
      />

      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <article className="prose">
              <div className="post-hero" style={{ '--accent': post.accent }}>
                <span aria-hidden>{post.category.charAt(0)}</span>
              </div>

              <div className="post-byline">
                <span className="avatar" aria-hidden>{post.author.split(' ').map((w) => w[0]).join('')}</span>
                <div>
                  <strong>{post.author}</strong>
                  <em>{formatDate(post.date)} · {post.read} read</em>
                </div>
                <div className="share">
                  <button className="icon-btn" onClick={() => share('linkedin')} aria-label="Share on LinkedIn" title="Share on LinkedIn">in</button>
                  <button className="icon-btn" onClick={() => share('whatsapp')} aria-label="Share on WhatsApp" title="Share on WhatsApp"><WhatsAppIcon size={15} /></button>
                  <button className="icon-btn" onClick={() => share('x')} aria-label="Share on X" title="Share on X">𝕏</button>
                </div>
              </div>

              {post.body.map((sec) => (
                <div key={sec.h}>
                  <h2>{sec.h}</h2>
                  <p>{sec.p}</p>
                </div>
              ))}

              <div className="card brand-card" style={{ marginTop: 40 }}>
                <h3>Want to go deeper than an article?</h3>
                <p className="small">
                  Everything here is covered properly in our courses — with a trainer, projects and someone
                  to ask when it does not work on your machine.
                </p>
                <Link to="/training" className="btn light sm">See related courses</Link>
              </div>
            </article>

            <aside className="sticky-side">
              <div className="card">
                <h3>Recent articles</h3>
                <ul className="side-list">
                  {posts.slice(0, 6).map((p) => (
                    <li key={p.slug}>
                      <Link to={`/blog/${p.slug}`} className={p.slug === slug ? 'current' : ''}>{p.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card" style={{ marginTop: 20 }}>
                <h3>Categories</h3>
                <div className="chips">
                  {[...new Set(posts.map((p) => p.category))].map((c) => (
                    <Link key={c} to="/blog" className="chip">{c}</Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Keep reading</span>
            <h2>Related articles</h2>
          </div>
          <div className="grid g3">
            {more.map((p, i) => (
              <Reveal key={p.slug} delay={i * 60} className="card hoverable post-card">
                <Link to={`/blog/${p.slug}`} className="stretch">
                  <div className="post-thumb" style={{ '--accent': p.accent }}><span aria-hidden>{p.category.charAt(0)}</span></div>
                  <span className="chip">{p.category}</span>
                  <h3 style={{ marginTop: 10 }}>{p.title}</h3>
                  <p className="muted small">{p.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="New articles every fortnight"
        text="Tutorials, interview questions and career guidance from the people who teach here."
        primary={{ to: '/blog', label: 'All articles' }}
        secondary={{ to: '/contact', label: 'Suggest a topic' }}
      />
    </>
  );
}

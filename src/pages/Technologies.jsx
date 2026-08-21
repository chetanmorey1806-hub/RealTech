import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA } from '../components/Cards';
import { techGroups } from '../data/technologies';
import { courses } from '../data/courses';
import Icon from '../components/Icon';
import { Marquee } from '../components/Carousel';

/* Courses that teach a given technology, matched loosely by name. */
const relatedCourses = (tech) =>
  courses.filter((c) =>
    [c.name, c.tagline, ...(c.tools || []), ...c.syllabus.flatMap((s) => s.topics)]
      .join(' ')
      .toLowerCase()
      .includes(tech.toLowerCase())
  ).slice(0, 3);

export default function Technologies() {
  return (
    <>
      <PageHeader
        eyebrow="Technologies Section"
        title="The stack we build on and teach"
        subtitle="Every technology listed here is one we have shipped to production, not one we read about. Where a course covers it, you will find the link."
        crumbs={[{ label: 'Technologies' }]}
        actions={<>
          <Link to="/training" className="btn">Courses on these</Link>
          <Link to="/projects" className="btn ghost">See them in use</Link>
        </>}
      />

      {techGroups.map((group, gi) => (
        <section key={group.title} className={`section ${gi % 2 ? 'alt' : ''}`}>
          <div className="container">
            <div className="section-head">
              <span className="eyebrow"><Icon name={group.icon} size={14} /> {group.title}</span>
              <h2>{group.title}</h2>
              <p className="lead">{group.text}</p>
            </div>
            <Marquee
              items={group.items}
              speed={38 + gi * 6}
              reverse={gi % 2 === 1}
              className="tech-rail"
              renderItem={(t) => <span className="tech-pill">{t.name}</span>}
            />
            <div className="grid g-auto" style={{ marginTop: 26 }}>
              {group.items.map((t, i) => {
                const rel = relatedCourses(t.name);
                return (
                  <Reveal key={t.name} delay={i * 40} className="card tech-card">
                    <h3>{t.name}</h3>
                    <p className="muted small">{t.note}</p>
                    {rel.length > 0 && (
                      <div className="tech-links">
                        {rel.map((c) => (
                          <Link key={c.slug} to={`/training/${c.slug}`} className="chip brand">{c.name}</Link>
                        ))}
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">How we choose</span>
            <h2>We pick tools for the problem, not for the résumé</h2>
          </div>
          <div className="grid g3">
            {[
              { icon: 'ruler', t: 'Fit before fashion', d: 'A five-page site does not need a framework. We say so, even when the bigger build would earn us more.' },
              { icon: 'package', t: 'Boring where it counts', d: 'Payments, auth and data go on proven, well-documented tooling. Experiments stay in side projects.' },
              { icon: 'workflow', t: 'Maintainable by others', d: 'You should be able to hire a developer in Pune who can pick up your codebase. That rules out some exotic choices.' },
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
        title="Want to learn one of these properly?"
        text="Our courses go past the tutorial layer — into why things break and how production differs."
        primary={{ to: '/training', label: 'Browse courses' }}
        secondary={{ to: '/book-demo', label: 'Book a free demo' }}
      />
    </>
  );
}

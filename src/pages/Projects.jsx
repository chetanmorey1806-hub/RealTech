import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { ProjectCard, CTA } from '../components/Cards';
import { projects, projectCategories } from '../data/projects';
import Carousel from '../components/Carousel';

export default function Projects() {
  const [cat, setCat] = useState('All');
  const [by, setBy] = useState('All');

  const list = useMemo(
    () => projects.filter((p) => (cat === 'All' || p.category === cat) && (by === 'All' || p.by === by)),
    [cat, by]
  );

  return (
    <>
      <PageHeader
        eyebrow="Project Section"
        title="Work we have shipped — ours and our students'"
        subtitle="Each case study lists the technology used, what the product does, and what changed for the business afterwards."
        crumbs={[{ label: 'Projects' }]}
        actions={<>
          <Link to="/contact" className="btn">Start your project</Link>
          <Link to="/services" className="btn ghost">Our services</Link>
        </>}
      />

      <section className="section tight">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Featured work</span>
            <h2>Recent case studies</h2>
          </div>
          <Carousel
            ariaLabel="Featured projects"
            items={projects.filter((p) => p.by === 'Company')}
            perView={3}
            autoplay={5600}
            renderItem={(p) => <ProjectCard project={p} />}
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="filter-bar">
            <div className="filter-pills">
              {projectCategories.map((c) => (
                <button key={c} className={`fpill ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>
            <div className="filter-pills">
              {['All', 'Company', 'Student'].map((b) => (
                <button key={b} className={`fpill ${by === b ? 'on' : ''}`} onClick={() => setBy(b)}>
                  {b === 'All' ? 'Everyone' : `${b} projects`}
                </button>
              ))}
            </div>
          </div>

          {list.length === 0 ? (
            <p className="muted center" style={{ padding: '40px 0' }}>Nothing matches that combination yet — try another filter.</p>
          ) : (
            <div className="grid g3">
              {list.map((p, i) => <ProjectCard key={p.slug} project={p} delay={(i % 3) * 60} />)}
            </div>
          )}
        </div>
      </section>

      <CTA
        title="Your product could be the next case study"
        text="Tell us what you are trying to build. We will come back with an approach, a timeline and an honest number."
        primary={{ to: '/contact', label: 'Discuss your project' }}
        secondary={{ to: '/training', label: 'Learn to build one' }}
      />
    </>
  );
}

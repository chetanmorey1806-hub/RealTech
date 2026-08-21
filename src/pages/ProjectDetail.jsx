import { Link, Navigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CTA, ProjectCard } from '../components/Cards';
import { getProject, projects } from '../data/projects';
import Icon from '../components/Icon';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <Navigate to="/projects" replace />;

  const more = projects.filter((p) => p.slug !== slug && (p.category === project.category || p.by === project.by)).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={`${project.category} · ${project.by === 'Student' ? 'Student Project' : 'Client Project'}`}
        title={project.title}
        subtitle={project.summary}
        crumbs={[{ label: 'Projects', to: '/projects' }, { label: project.title }]}
        actions={<>
          <a href={project.demo} className="btn" target="_blank" rel="noreferrer noopener">Live Demo ↗</a>
          <a href={project.github} className="btn ghost" target="_blank" rel="noreferrer noopener">GitHub ↗</a>
        </>}
      />

      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div className="prose">
              <div className="project-hero" style={{ '--accent': project.accent }}>
                <span aria-hidden>{project.title.charAt(0)}</span>
              </div>

              <h2>Project Description</h2>
              <p className="lead">{project.description}</p>

              <h2>Key Features</h2>
              <ul className="tick-list big">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>

              <h2>Outcome</h2>
              <div className="grid g3" style={{ marginTop: 18 }}>
                {project.outcome.map((o, i) => (
                  <Reveal key={o} delay={i * 60} className="card">
                    <p className="muted small" style={{ margin: 0 }}><Icon name="trending-up" size={15} /> {o}</p>
                  </Reveal>
                ))}
              </div>

              <h2 style={{ marginTop: 44 }}>Technology Used</h2>
              <div className="chips">{project.tech.map((t) => <span key={t} className="chip brand">{t}</span>)}</div>

              <div className="btn-row" style={{ marginTop: 34 }}>
                <a href={project.demo} className="btn" target="_blank" rel="noreferrer noopener">Open Live Demo ↗</a>
                <a href={project.github} className="btn ghost" target="_blank" rel="noreferrer noopener">View on GitHub ↗</a>
                <Link to="/contact" className="btn ghost">Build something similar</Link>
              </div>
              <p className="form-note" style={{ marginTop: 12 }}>
                Demo links point to sandbox environments. Client production systems are not publicly accessible.
              </p>
            </div>

            <aside className="sticky-side">
              <div className="card">
                <h3>Project details</h3>
                <ul className="side-facts">
                  <li><span>Category</span><strong>{project.category}</strong></li>
                  <li><span>Built by</span><strong>{project.by}</strong></li>
                  <li><span>Year</span><strong>{project.year}</strong></li>
                  <li><span>Client</span><strong style={{ textAlign: 'right' }}>{project.client}</strong></li>
                  <li><span>Stack</span><strong style={{ textAlign: 'right' }}>{project.tech.length} technologies</strong></li>
                </ul>
                <Link to="/contact" className="btn block">Discuss a similar project</Link>
              </div>
              <div className="card brand-card" style={{ marginTop: 20 }}>
                <h3>Want to build this?</h3>
                <p className="small">Our Full Stack and MERN students build projects at this level as their capstone.</p>
                <Link to="/training" className="btn light sm">See courses</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="section alt">
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow">More work</span>
              <h2>Related projects</h2>
            </div>
            <div className="grid g3">{more.map((p, i) => <ProjectCard key={p.slug} project={p} delay={i * 60} />)}</div>
          </div>
        </section>
      )}

      <CTA
        title="Have a project like this in mind?"
        text="We will tell you honestly whether it needs a custom build or an off-the-shelf tool would do."
        primary={{ to: '/contact', label: 'Get a free quote' }}
        secondary={{ to: '/projects', label: 'All projects' }}
      />
    </>
  );
}

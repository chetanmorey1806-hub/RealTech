import { Link } from 'react-router-dom';
import Reveal, { Counter } from './Reveal';
import './cards.css';
import Icon from './Icon';

export const Stars = ({ value = 5, size = 15 }) => {
  const full = Math.round(value);
  return (
    <span className="stars" aria-label={`${value} out of 5`} role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" size={size} className={i < full ? 'star-on' : 'star-off'} />
      ))}
    </span>
  );
};

export function CourseCard({ course, delay = 0 }) {
  return (
    <Reveal delay={delay} className="course-card card hoverable">
      <div className="course-top">
        <span className="course-icon" aria-hidden><Icon name={course.icon} size={26} /></span>
        <span className="chip">{course.category}</span>
      </div>
      <h3><Link to={`/training/${course.slug}`}>{course.name}</Link></h3>
      <p className="muted small">{course.tagline}</p>
      <ul className="course-meta">
        <li><Icon name="clock" size={15} /> {course.duration}</li>
        <li><Icon name="gauge" size={15} /> {course.level}</li>
        <li><Icon name="tag" size={15} /> {course.fee}</li>
      </ul>
      <div className="course-foot">
        <span className="rating"><Stars value={course.rating} /> <b>{course.rating}</b> <em>({course.students}+)</em></span>
        <Link to={`/training/${course.slug}`} className="btn sm ghost">Syllabus →</Link>
      </div>
    </Reveal>
  );
}

export function ProjectCard({ project, delay = 0 }) {
  return (
    <Reveal delay={delay} className="project-card card hoverable">
      <div className="project-thumb" style={{ '--accent': project.accent }}>
        <span className="project-initial" aria-hidden>{project.title.charAt(0)}</span>
        <span className="project-tag">{project.by === 'Student' ? 'Student Project' : 'Company Project'}</span>
      </div>
      <div className="project-body">
        <span className="chip brand">{project.category}</span>
        <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p className="muted small">{project.summary}</p>
        <div className="chips">{project.tech.slice(0, 4).map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <Link to={`/projects/${project.slug}`} className="text-link">View case study →</Link>
      </div>
    </Reveal>
  );
}

export function ReviewCard({ r, delay = 0, showCourse = true }) {
  return (
    <Reveal delay={delay} className="review-card card">
      <Stars value={r.rating} />
      <p>“{r.text}”</p>
      <div className="review-who">
        <span className="avatar" aria-hidden>{r.initials || r.name.charAt(0)}</span>
        <span>
          <strong>{r.name}</strong>
          <em>{showCourse ? r.course || r.role : r.role}</em>
          {r.now && <em className="placed">→ {r.now}</em>}
        </span>
      </div>
    </Reveal>
  );
}

export function StatBar({ stats }) {
  return (
    <div className="statbar">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 60} className="stat" variant="scale">
          <strong><Counter value={s.value} /></strong>
          <span>{s.label}</span>
        </Reveal>
      ))}
    </div>
  );
}

export function IconCard({ icon, title, text, delay = 0, to }) {
  const inner = (
    <>
      <div className="card-icon" aria-hidden><Icon name={icon} size={24} /></div>
      <h3>{title}</h3>
      <p className="muted small">{text}</p>
      {to && <span className="text-link">Learn more →</span>}
    </>
  );
  return (
    <Reveal delay={delay} className={`card ${to ? 'hoverable' : ''}`}>
      {to ? <Link to={to} className="stretch">{inner}</Link> : inner}
    </Reveal>
  );
}

export function CTA({ title, text, primary, secondary }) {
  return (
    <section className="cta-band">
      <div className="container cta-in">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="btn-row">
          {primary && <Link to={primary.to} className="btn light">{primary.label}</Link>}
          {secondary && <Link to={secondary.to} className="btn ghost cta-ghost">{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}

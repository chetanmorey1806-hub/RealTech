import { Link } from 'react-router-dom';
import './pageheader.css';

export default function PageHeader({ eyebrow, title, subtitle, crumbs = [], actions }) {
  return (
    <header className="page-head">
      <div className="page-head-glow" aria-hidden />
      <div className="container page-head-in">
        {crumbs.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label}>
                <span className="sep" aria-hidden>/</span>
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {subtitle && <p className="lead">{subtitle}</p>}
        {actions && <div className="btn-row" style={{ marginTop: 20 }}>{actions}</div>}
      </div>
    </header>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { courses } from '../data/courses';
import { serviceGroups } from '../data/services';
import { projects } from '../data/projects';
import { posts } from '../data/blog';
import { jobs, internships } from '../data/careers';
import { allTech } from '../data/technologies';
import './search.css';
import Icon from './Icon';

const buildIndex = () => [
  ...courses.map((c) => ({ label: c.name, kind: 'Course', to: `/training/${c.slug}`, extra: `${c.duration} · ${c.fee}`, keywords: `${c.category} ${c.tagline} ${c.careers.join(' ')}` })),
  ...serviceGroups.flatMap((g) => [
    { label: g.title, kind: 'Service', to: `/services/${g.slug}`, extra: g.summary, keywords: g.summary },
    ...g.items.map((i) => ({ label: i.name, kind: 'Service', to: `/services/${g.slug}`, extra: i.text, keywords: g.title })),
  ]),
  ...projects.map((p) => ({ label: p.title, kind: 'Project', to: `/projects/${p.slug}`, extra: p.summary, keywords: `${p.category} ${p.tech.join(' ')}` })),
  ...posts.map((p) => ({ label: p.title, kind: 'Blog', to: `/blog/${p.slug}`, extra: p.excerpt, keywords: p.category })),
  ...jobs.map((j) => ({ label: j.title, kind: 'Job', to: `/careers/${j.slug}`, extra: `${j.exp} · ${j.location}`, keywords: j.skills.join(' ') })),
  ...internships.map((i) => ({ label: i.title, kind: 'Internship', to: `/internships/${i.slug}`, extra: i.summary, keywords: i.skills.join(' ') })),
  ...allTech.map((t) => ({ label: t, kind: 'Technology', to: '/technologies', extra: 'Technology we work with', keywords: 'stack tech' })),
  { label: 'About Us', kind: 'Page', to: '/about', extra: 'Our story, team and values', keywords: 'company history mission vision' },
  { label: 'Contact', kind: 'Page', to: '/contact', extra: 'Pune office, map and enquiry form', keywords: 'address phone email location' },
  { label: 'Corporate Training', kind: 'Page', to: '/corporate-training', extra: 'Upskilling for companies and colleges', keywords: 'workshop employee college industrial' },
  { label: 'Placement Support', kind: 'Page', to: '/placement', extra: 'Resume, mock interviews, job assistance', keywords: 'career linkedin github portfolio' },
  { label: 'Verify Certificate', kind: 'Page', to: '/verify-certificate', extra: 'Check a Real-Tech certificate number', keywords: 'certificate verification' },
  { label: 'Student Portal', kind: 'Page', to: '/student/login', extra: 'Login to your dashboard', keywords: 'login register attendance assignments' },
];

export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const index = useMemo(() => buildIndex(), []);

  useEffect(() => {
    if (open) { setQ(''); setActive(0); setTimeout(() => inputRef.current?.focus(), 30); }
  }, [open]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return index
      .map((r) => {
        const label = r.label.toLowerCase();
        let score = 0;
        if (label === term) score = 100;
        else if (label.startsWith(term)) score = 70;
        else if (label.includes(term)) score = 50;
        else if (`${r.extra} ${r.keywords}`.toLowerCase().includes(term)) score = 20;
        return { ...r, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);
  }, [q, index]);

  if (!open) return null;

  const go = (r) => { onClose(); navigate(r.to); };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === 'Enter' && results[active]) { e.preventDefault(); go(results[active]); }
  };

  return (
    <div className="search-scrim" onClick={onClose} role="dialog" aria-modal="true" aria-label="Site search">
      <div className="search-box" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <Icon name="search" size={19} className="muted" />
          <input
            ref={inputRef}
            className="search-input"
            placeholder="Search courses, services, projects, jobs…"
            value={q}
            onChange={(e) => { setQ(e.target.value); setActive(0); }}
            onKeyDown={onKeyDown}
            aria-label="Search"
          />
          <button className="icon-btn" onClick={onClose} aria-label="Close search"><Icon name="x" size={17} /></button>
        </div>

        {q && results.length === 0 && (
          <p className="search-empty">No results for “{q}”. Try “React”, “Python”, “ERP” or “internship”.</p>
        )}

        {results.length > 0 && (
          <ul className="search-results">
            {results.map((r, i) => (
              <li key={`${r.kind}-${r.label}-${i}`}>
                <button className={`search-result ${i === active ? 'active' : ''}`} onClick={() => go(r)} onMouseEnter={() => setActive(i)}>
                  <span className="chip brand">{r.kind}</span>
                  <span className="search-label">
                    <strong>{r.label}</strong>
                    <em>{r.extra}</em>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {!q && (
          <div className="search-hint">
            <p className="muted">Popular searches</p>
            <div className="chips">
              {['Full Stack', 'React', 'Data Analytics', 'Python', 'Internship', 'ERP', 'UI/UX'].map((t) => (
                <button key={t} className="chip" onClick={() => setQ(t)}>{t}</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

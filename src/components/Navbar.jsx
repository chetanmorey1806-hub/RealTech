import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/logo.svg';
import { company } from '../data/site';
import { serviceGroups } from '../data/services';
import { courseCategories, coursesByCategory } from '../data/courses';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import SearchOverlay from './SearchOverlay';
import ScrollProgress from './ScrollProgress';
import './navbar.css';
import Icon from './Icon';

const simpleLinks = [
  { to: '/about', label: 'About' },
  { to: '/technologies', label: 'Technologies' },
  { to: '/projects', label: 'Projects' },
  { to: '/internships', label: 'Internships' },
  { to: '/careers', label: 'Careers' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

const moreLinks = [
  { to: '/corporate-training', label: 'Corporate Training' },
  { to: '/placement', label: 'Placement & Career Support' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/verify-certificate', label: 'Verify Certificate' },
  { to: '/book-demo', label: 'Book a Demo Class' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);       // mobile drawer
  const [mega, setMega] = useState(null);        // 'services' | 'training' | 'more'
  const [scrolled, setScrolled] = useState(false);
  const [search, setSearch] = useState(false);
  const { theme, toggle } = useTheme();
  const { user } = useAuth();
  const { pathname } = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    setOpen(false);
    setMega(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setMega(null); setSearch(false); }
      if (e.key === '/' && e.target === document.body) { e.preventDefault(); setSearch(true); }
    };
    const onClick = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setMega(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const toggleMega = (name) => setMega((m) => (m === name ? null : name));

  return (
    <>
      <div className="topbar">
        <div className="container topbar-in">
          <span><Icon name="phone" size={15} /> <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a></span>
          <span className="hide-sm"><Icon name="mail" size={15} /> <a href={`mailto:${company.email}`}>{company.email}</a></span>
          <span className="topbar-right hide-sm"><Icon name="map-pin" size={15} /> Hinjawadi, Pune · Mon–Sat 9:30 AM – 7:30 PM</span>
        </div>
      </div>

      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`} ref={navRef}>
        <ScrollProgress />
        <div className="container nav-in">
          <Link to="/" className="brand" aria-label="Real-Tech home">
            <img src={logo} alt="Real-Tech logo" width="46" height="46" />
            <span className="brand-text">
              <strong>REAL-TECH</strong>
              <em>Software &amp; IT Training</em>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Main">
            <button
              className={`nav-btn ${mega === 'services' ? 'active' : ''} ${pathname.startsWith('/services') ? 'current' : ''}`}
              onClick={() => toggleMega('services')}
              aria-expanded={mega === 'services'}
            >
              Services <Icon name="chevron-down" size={14} className="caret" />
            </button>
            <button
              className={`nav-btn ${mega === 'training' ? 'active' : ''} ${pathname.startsWith('/training') ? 'current' : ''}`}
              onClick={() => toggleMega('training')}
              aria-expanded={mega === 'training'}
            >
              Training <Icon name="chevron-down" size={14} className="caret" />
            </button>
            {simpleLinks.slice(0, 5).map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-btn ${isActive ? 'current' : ''}`}>
                {l.label}
              </NavLink>
            ))}
            <button
              className={`nav-btn ${mega === 'more' ? 'active' : ''}`}
              onClick={() => toggleMega('more')}
              aria-expanded={mega === 'more'}
            >
              More <Icon name="chevron-down" size={14} className="caret" />
            </button>
          </nav>

          <div className="nav-actions">
            <button className="icon-btn" onClick={() => setSearch(true)} aria-label="Search the site" title="Search (press /)"><Icon name="search" size={18} /></button>
            <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title="Toggle theme">
              <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
            </button>
            <Link to={user ? (user.role === 'admin' ? '/admin' : '/student/dashboard') : '/student/login'} className="btn ghost sm hide-md">
              {user ? user.name.split(' ')[0] : 'Student Login'}
            </Link>
            <Link to="/contact" className="btn sm hide-md">Enquire Now</Link>
            <button className={`burger ${open ? 'open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* ---- mega menus ---- */}
        {mega === 'services' && (
          <div className="mega">
            <div className="container mega-grid">
              {serviceGroups.map((g) => (
                <div key={g.slug} className="mega-col">
                  <Link to={`/services/${g.slug}`} className="mega-head">
                    <Icon name={g.icon} size={20} /> {g.title}
                  </Link>
                  <ul>
                    {g.items.slice(0, 7).map((i) => (
                      <li key={i.name}><Link to={`/services/${g.slug}`}>{i.name}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="mega-cta">
                <h4>Not sure what you need?</h4>
                <p className="muted">Tell us the problem. We will tell you the smallest thing that solves it.</p>
                <Link to="/contact" className="btn sm">Talk to us</Link>
              </div>
            </div>
          </div>
        )}

        {mega === 'training' && (
          <div className="mega">
            <div className="container mega-grid">
              {courseCategories.map((c) => (
                <div key={c.title} className="mega-col">
                  <Link to="/training" className="mega-head"><Icon name={c.icon} size={20} /> {c.title}</Link>
                  <ul>
                    {coursesByCategory(c.title).map((course) => (
                      <li key={course.slug}><Link to={`/training/${course.slug}`}>{course.name}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="mega-cta">
                <h4>Free demo class</h4>
                <p className="muted">Sit in on a live session before you pay anything.</p>
                <Link to="/book-demo" className="btn sm">Book a demo</Link>
              </div>
            </div>
          </div>
        )}

        {mega === 'more' && (
          <div className="mega">
            <div className="container mega-grid narrow">
              <div className="mega-col">
                <span className="mega-head">Programmes</span>
                <ul>{moreLinks.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
              </div>
              <div className="mega-col">
                <span className="mega-head">Company</span>
                <ul>
                  <li><Link to="/about">About Us</Link></li>
                  <li><Link to="/blog">Blog</Link></li>
                  <li><Link to="/contact">Contact</Link></li>
                  <li><Link to="/careers">Careers</Link></li>
                </ul>
              </div>
              <div className="mega-col">
                <span className="mega-head">Portal</span>
                <ul>
                  <li><Link to="/student/login">Student Login</Link></li>
                  <li><Link to="/student/register">Student Registration</Link></li>
                  <li><Link to="/admin">Admin Dashboard</Link></li>
                </ul>
              </div>
              <div className="mega-cta">
                <h4>Hiring partners</h4>
                <p className="muted">180+ companies hire from our batches. Want to join them?</p>
                <Link to="/contact" className="btn sm">Partner with us</Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ---- mobile drawer ---- */}
      <div className={`drawer ${open ? 'open' : ''}`} role="dialog" aria-label="Mobile menu">
        <div className="drawer-in">
          <MobileGroup title="Services" links={serviceGroups.map((g) => ({ to: `/services/${g.slug}`, label: g.title }))} top="/services" />
          <MobileGroup
            title="Training"
            links={courseCategories.flatMap((c) => coursesByCategory(c.title).map((x) => ({ to: `/training/${x.slug}`, label: x.name })))}
            top="/training"
          />
          {simpleLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className="drawer-link">{l.label}</NavLink>
          ))}
          {moreLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className="drawer-link">{l.label}</NavLink>
          ))}
          <div className="drawer-actions">
            <Link to={user ? '/student/dashboard' : '/student/login'} className="btn ghost block">
              {user ? 'My Dashboard' : 'Student Login'}
            </Link>
            <Link to="/contact" className="btn block">Enquire Now</Link>
          </div>
        </div>
      </div>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}

      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}

function MobileGroup({ title, links, top }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="drawer-group">
      <button className="drawer-link group" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {title} <Icon name={open ? "minus" : "plus"} size={16} />
      </button>
      {open && (
        <div className="drawer-sub">
          <Link to={top} className="drawer-sublink strong">All {title}</Link>
          {links.map((l) => <Link key={l.to} to={l.to} className="drawer-sublink">{l.label}</Link>)}
        </div>
      )}
    </div>
  );
}

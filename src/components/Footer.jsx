import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';
import { company } from '../data/site';
import { serviceGroups } from '../data/services';
import { courses } from '../data/courses';
import './footer.css';
import Icon from './Icon';

const topCourses = ['full-stack-web-development', 'mern-stack-development', 'data-analytics', 'python-programming', 'java-programming', 'software-testing', 'ui-ux-design-course', 'generative-ai'];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <img src={logo} alt="Real-Tech logo" width="52" height="52" />
            <span className="brand-text">
              <strong>REAL-TECH</strong>
              <em>Software &amp; IT Training</em>
            </span>
          </Link>
          <p className="muted">{company.short}</p>
          <div className="social">
            {company.social.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer noopener" aria-label={s.label} title={s.label}>
                <Icon name={s.icon} size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            {serviceGroups.map((s) => (
              <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
            ))}
            <li><Link to="/technologies">Technologies</Link></li>
            <li><Link to="/projects">Our Projects</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Popular Courses</h4>
          <ul>
            {topCourses.map((slug) => {
              const c = courses.find((x) => x.slug === slug);
              return c ? <li key={slug}><Link to={`/training/${slug}`}>{c.name}</Link></li> : null;
            })}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/internships">Internships</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/corporate-training">Corporate Training</Link></li>
            <li><Link to="/placement">Placement Support</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/verify-certificate">Verify Certificate</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Reach Us</h4>
          <address>
            {company.address.line1}<br />{company.address.line2}
          </address>
          <ul className="contact-list">
            <li><a href={`tel:${company.phone.replace(/\s/g, '')}`}><Icon name="phone" size={15} /> {company.phone}</a></li>
            <li><a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer noopener"><Icon name="message-circle" size={15} /> WhatsApp</a></li>
            <li><a href={`mailto:${company.email}`}><Icon name="mail" size={15} /> {company.email}</a></li>
          </ul>
          <Link to="/book-demo" className="btn sm" style={{ marginTop: 10 }}>Book a Free Demo</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} {company.name}. All rights reserved. · Pune, Maharashtra</p>
        <p className="footer-legal">
          <Link to="/contact">Privacy</Link> · <Link to="/contact">Terms</Link> · <Link to="/contact">Refund Policy</Link>
        </p>
      </div>
    </footer>
  );
}

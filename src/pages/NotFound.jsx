import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section" style={{ padding: '110px 0' }}>
      <div className="container center narrow-container">
        <span className="eyebrow">404</span>
        <h1>This page does not exist</h1>
        <p className="lead">
          The link may be old, or the page may have moved. Everything on the site is reachable from
          the menu, or you can search with the magnifier in the header.
        </p>
        <div className="btn-row" style={{ justifyContent: 'center', marginTop: 24 }}>
          <Link to="/" className="btn">Back to home</Link>
          <Link to="/training" className="btn ghost">Browse courses</Link>
          <Link to="/contact" className="btn ghost">Contact us</Link>
        </div>
      </div>
    </section>
  );
}

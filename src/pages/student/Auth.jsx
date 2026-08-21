import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.svg';
import { useAuth } from '../../context/AuthContext';
import { courses } from '../../data/courses';
import './portal.css';

export function StudentLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { user, login } = useAuth();
  const navigate = useNavigate();

  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/student/dashboard'} replace />;

  const submit = (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    setTimeout(() => {
      const res = login(form);
      setBusy(false);
      if (!res.ok) return setError(res.error);
      navigate(res.role === 'admin' ? '/admin' : '/student/dashboard');
    }, 400);
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to reach your courses, materials, assignments and certificates."
      footer={<>New here? <Link to="/student/register" className="text-link">Create a student account →</Link></>}
    >
      <form onSubmit={submit} noValidate>
        {error && <div className="alert err">{error}</div>}
        <div className="field">
          <label htmlFor="lg-email">Email</label>
          <input id="lg-email" className="input" type="email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" required />
        </div>
        <div className="field">
          <label htmlFor="lg-pass">Password</label>
          <input id="lg-pass" className="input" type="password" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete="current-password" required />
        </div>
        <button className="btn block" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Log In'}</button>
      </form>
      <div className="demo-hint">
        <strong>Demo access</strong>
        <p>Register a student account in seconds, or sign in as admin with <code>admin@realtech.in</code> / <code>admin123</code> to see the lead management dashboard.</p>
      </div>
    </AuthShell>
  );
}

export function StudentRegister() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '', course: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const { user, register } = useAuth();
  const navigate = useNavigate();

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: undefined, form: undefined }));
  };

  if (user) return <Navigate to="/student/dashboard" replace />;

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (form.name.trim().length < 2) err.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) err.email = 'Enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, ''))) err.phone = 'Enter a valid 10-digit mobile number.';
    if (form.password.length < 6) err.password = 'Use at least 6 characters.';
    if (form.password !== form.confirm) err.confirm = 'Passwords do not match.';
    if (!form.course) err.course = 'Pick the course you are enrolled in or interested in.';
    setErrors(err);
    if (Object.keys(err).length) return;

    setBusy(true);
    setTimeout(() => {
      const res = register(form);
      setBusy(false);
      if (!res.ok) return setErrors({ form: res.error });
      navigate('/student/dashboard');
    }, 500);
  };

  return (
    <AuthShell
      title="Create your student account"
      subtitle="One account for your courses, learning material, assignments, attendance and certificates."
      footer={<>Already registered? <Link to="/student/login" className="text-link">Log in →</Link></>}
    >
      <form onSubmit={submit} noValidate>
        {errors.form && <div className="alert err">{errors.form}</div>}
        <Field id="rg-name" label="Full Name" value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" />
        <Field id="rg-email" label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
        <Field id="rg-phone" label="Mobile Number" value={form.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" />
        <div className="field">
          <label htmlFor="rg-course">Course</label>
          <select id="rg-course" className="input" value={form.course} onChange={set('course')}>
            <option value="">Select your course</option>
            {courses.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
          </select>
          {errors.course && <span className="form-note" style={{ color: '#c62828' }}>{errors.course}</span>}
        </div>
        <Field id="rg-pass" label="Password" type="password" value={form.password} onChange={set('password')} error={errors.password} autoComplete="new-password" />
        <Field id="rg-conf" label="Confirm Password" type="password" value={form.confirm} onChange={set('confirm')} error={errors.confirm} autoComplete="new-password" />
        <button className="btn block" type="submit" disabled={busy}>{busy ? 'Creating account…' : 'Create Account'}</button>
        <p className="form-note" style={{ marginTop: 10, textAlign: 'center' }}>
          This demo stores your account in this browser only. Nothing is sent to a server.
        </p>
      </form>
    </AuthShell>
  );
}

function Field({ id, label, error, ...rest }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" {...rest} />
      {error && <span className="form-note" style={{ color: '#c62828' }}>{error}</span>}
    </div>
  );
}

function AuthShell({ title, subtitle, children, footer }) {
  return (
    <section className="auth-wrap">
      <div className="container auth-in">
        <div className="auth-side">
          <Link to="/"><img src={logo} alt="Real-Tech" width="72" height="72" className="auth-logo" /></Link>
          <h1>{title}</h1>
          <p className="lead">{subtitle}</p>
          <ul className="tick-list big">
            <li>All course material and session recordings</li>
            <li>Assignment and project submission</li>
            <li>Attendance and progress tracking</li>
            <li>Downloadable certificates</li>
          </ul>
        </div>
        <div className="card auth-card">
          {children}
          <p className="center muted small" style={{ marginTop: 18, marginBottom: 0 }}>{footer}</p>
        </div>
      </div>
    </section>
  );
}

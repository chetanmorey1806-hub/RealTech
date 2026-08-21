import { useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { KEYS, getList, updateInList, removeFromList, formatDate } from '../../lib/storage';
import Reveal from '../../components/Reveal';
import { courses } from '../../data/courses';
import { jobs, internships } from '../../data/careers';
import '../student/portal.css';
import Icon from '../../components/Icon';

const nav = [
  { to: '', label: 'Overview', icon: 'bar-chart', end: true },
  { to: 'leads', label: 'Lead Management', icon: 'target' },
  { to: 'demos', label: 'Demo Bookings', icon: 'graduation-cap' },
  { to: 'applications', label: 'Job Applications', icon: 'briefcase' },
  { to: 'internships', label: 'Internship Applications', icon: 'terminal-square' },
  { to: 'students', label: 'Registered Students', icon: 'users' },
  { to: 'submissions', label: 'Project Submissions', icon: 'rocket' },
  { to: 'notifications', label: 'Email Notifications', icon: 'mail' },
];

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  if (!user) return <Navigate to="/student/login" replace />;
  if (user.role !== 'admin') return <Navigate to="/student/dashboard" replace />;

  return (
    <div className="portal">
      <aside className="portal-side">
        <div className="portal-user">
          <span className="avatar" aria-hidden>AD</span>
          <span><strong>{user.name}</strong><em>Administrator</em></span>
        </div>
        <ul className="portal-nav">
          {nav.map((n) => (
            <li key={n.label}>
              <NavLink to={n.to} end={n.end} className={({ isActive }) => (isActive ? 'active' : '')}>
                <Icon name={n.icon} size={20} /> {n.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a href="#logout" onClick={(e) => { e.preventDefault(); logout(); navigate('/'); }}>
              <Icon name="log-out" size={18} /> Log out
            </a>
          </li>
        </ul>
      </aside>

      <main className="portal-main">
        <Routes>
          <Route index element={<Overview />} />
          <Route path="leads" element={<Leads />} />
          <Route path="demos" element={<Demos />} />
          <Route path="applications" element={<Applications />} />
          <Route path="internships" element={<InternshipApps />} />
          <Route path="students" element={<Students />} />
          <Route path="submissions" element={<Submissions />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="*" element={<Navigate to="" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function Head({ title, sub, action }) {
  return (
    <div className="portal-head">
      <div>
        <h1>{title}</h1>
        <p className="muted small" style={{ margin: 0 }}>{sub}</p>
      </div>
      {action}
    </div>
  );
}

function Empty({ what, hint }) {
  return (
    <div className="card center">
      <p className="muted" style={{ marginBottom: 6 }}>No {what} yet.</p>
      <p className="form-note">{hint}</p>
    </div>
  );
}

function Overview() {
  const leads = getList(KEYS.leads);
  const demos = getList(KEYS.bookings);
  const apps = getList(KEYS.applications);
  const interns = getList(KEYS.internships);
  const students = getList(KEYS.users);
  const subs = getList(KEYS.submissions);

  return (
    <>
      <Head title="Admin Dashboard" sub="Everything submitted through the site, collected in one place." />
      <div className="kpi-grid">
        <div className="kpi"><span>Leads</span><strong>{leads.length}</strong><em>enquiries &amp; chats</em></div>
        <div className="kpi"><span>Demo bookings</span><strong>{demos.length}</strong><em>free class requests</em></div>
        <div className="kpi"><span>Job applications</span><strong>{apps.length}</strong><em>across {jobs.length} roles</em></div>
        <div className="kpi"><span>Internship applications</span><strong>{interns.length}</strong><em>across {internships.length} tracks</em></div>
        <div className="kpi"><span>Registered students</span><strong>{students.length}</strong><em>portal accounts</em></div>
        <div className="kpi"><span>Project submissions</span><strong>{subs.length}</strong><em>awaiting review</em></div>
        <div className="kpi"><span>Courses live</span><strong>{courses.length}</strong><em>across 5 tracks</em></div>
        <div className="kpi"><span>Open positions</span><strong>{jobs.reduce((n, j) => n + j.openings, 0)}</strong><em>{jobs.length} roles</em></div>
      </div>

      <Reveal className="card">
        <h3>Recent activity</h3>
        {[...leads, ...demos, ...apps, ...interns]
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 8)
          .map((x) => (
            <div className="mat-row" key={x.id}>
              <span className="mat-icon" aria-hidden><Icon name={x.kind === 'job' ? 'briefcase' : x.kind === 'internship' ? 'terminal-square' : x.type === 'demo' ? 'graduation-cap' : 'target'} size={18} /></span>
              <div className="mat-body">
                <strong>{x.name}</strong>
                <em>{x.role || x.interest || x.message || 'General enquiry'} · {formatDate(x.createdAt)}</em>
              </div>
              <span className="badge blue">{x.status}</span>
            </div>
          ))}
        {leads.length + demos.length + apps.length + interns.length === 0 && (
          <p className="muted small">
            Nothing yet. Submit an enquiry, book a demo or apply for a job on the public site and it will appear here.
          </p>
        )}
      </Reveal>

      <Reveal className="card" style={{ marginTop: 20 }}>
        <h3>Note on this dashboard</h3>
        <p className="muted small" style={{ margin: 0 }}>
          This is a front-end demo. All records live in your browser's localStorage, so they are visible
          only on this device and clear when you clear site data. In production these views would be backed
          by the institute ERP API with proper authentication and role permissions.
        </p>
      </Reveal>
    </>
  );
}

/* Generic record table with status control and delete. */
function RecordTable({ storeKey, columns, rows, onChange, statuses }) {
  const setStatus = (id, status) => onChange(updateInList(storeKey, id, { status }));
  const del = (id) => { if (confirm('Delete this record permanently?')) onChange(removeFromList(storeKey, id)); };

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{columns.map((c) => <th key={c.label}>{c.label}</th>)}<th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              {columns.map((c) => <td key={c.label}>{c.render ? c.render(r) : r[c.key] || '—'}</td>)}
              <td>
                <select className="input" style={{ padding: '.3rem .5rem', fontSize: '.82rem', minWidth: 130 }}
                  value={r.status} onChange={(e) => setStatus(r.id, e.target.value)}>
                  {statuses.map((s) => <option key={s}>{s}</option>)}
                </select>
              </td>
              <td><button className="btn ghost sm" onClick={() => del(r.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Leads() {
  const [rows, setRows] = useState(() => getList(KEYS.leads));
  const [filter, setFilter] = useState('All');
  const statuses = ['New', 'Contacted', 'Follow-up', 'Converted', 'Not interested'];
  const shown = filter === 'All' ? rows : rows.filter((r) => r.status === filter);

  return (
    <>
      <Head title="Lead Management" sub={`${rows.length} enquiries captured from forms and live chat.`} />
      <div className="filter-pills" style={{ marginBottom: 20 }}>
        {['All', ...statuses].map((s) => (
          <button key={s} className={`fpill ${filter === s ? 'on' : ''}`} onClick={() => setFilter(s)}>
            {s} <span>{s === 'All' ? rows.length : rows.filter((r) => r.status === s).length}</span>
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <Empty what="leads" hint="Submit the enquiry form on any page, or use the live chat widget, to see records here." />
      ) : (
        <RecordTable
          storeKey={KEYS.leads}
          rows={shown}
          onChange={setRows}
          statuses={statuses}
          columns={[
            { label: 'Name', key: 'name' },
            { label: 'Contact', render: (r) => <span>{r.phone}<br /><span className="muted" style={{ fontSize: '.78rem' }}>{r.email}</span></span> },
            { label: 'Interest', key: 'interest' },
            { label: 'Type', render: (r) => <span className="chip">{r.type}</span> },
            { label: 'Source', key: 'source' },
            { label: 'Received', render: (r) => formatDate(r.createdAt) },
          ]}
        />
      )}
    </>
  );
}

function Demos() {
  const [rows, setRows] = useState(() => getList(KEYS.bookings));
  return (
    <>
      <Head title="Demo Bookings" sub={`${rows.length} free demo class requests.`} />
      {rows.length === 0 ? (
        <Empty what="demo bookings" hint="Bookings made on the Book a Demo page appear here." />
      ) : (
        <RecordTable
          storeKey={KEYS.bookings}
          rows={rows}
          onChange={setRows}
          statuses={['New', 'Slot confirmed', 'Attended', 'No show', 'Enrolled']}
          columns={[
            { label: 'Name', key: 'name' },
            { label: 'Phone', key: 'phone' },
            { label: 'Course', key: 'interest' },
            { label: 'Mode', key: 'mode' },
            { label: 'City', key: 'city' },
            { label: 'Requested', render: (r) => formatDate(r.createdAt) },
          ]}
        />
      )}
    </>
  );
}

function Applications() {
  const [rows, setRows] = useState(() => getList(KEYS.applications));
  return (
    <>
      <Head title="Job Applications" sub={`${rows.length} applications across ${jobs.length} open roles.`} />
      {rows.length === 0 ? (
        <Empty what="job applications" hint="Apply for a role on any Careers page to see it here." />
      ) : (
        <RecordTable
          storeKey={KEYS.applications}
          rows={rows}
          onChange={setRows}
          statuses={['New', 'Shortlisted', 'Interview scheduled', 'Offered', 'Rejected']}
          columns={[
            { label: 'Candidate', key: 'name' },
            { label: 'Role', key: 'role' },
            { label: 'Experience', key: 'experience' },
            { label: 'Qualification', key: 'qualification' },
            { label: 'Resume', render: (r) => r.resumeName || '—' },
            { label: 'Applied', render: (r) => formatDate(r.createdAt) },
          ]}
        />
      )}
    </>
  );
}

function InternshipApps() {
  const [rows, setRows] = useState(() => getList(KEYS.internships));
  return (
    <>
      <Head title="Internship Applications" sub={`${rows.length} applications across ${internships.length} tracks.`} />
      {rows.length === 0 ? (
        <Empty what="internship applications" hint="Apply on any internship track page to see records here." />
      ) : (
        <RecordTable
          storeKey={KEYS.internships}
          rows={rows}
          onChange={setRows}
          statuses={['New', 'Shortlisted', 'Selected', 'Ongoing', 'Completed', 'Rejected']}
          columns={[
            { label: 'Applicant', key: 'name' },
            { label: 'Track', key: 'role' },
            { label: 'Duration', key: 'duration' },
            { label: 'College', key: 'college' },
            { label: 'Resume', render: (r) => r.resumeName || '—' },
            { label: 'Applied', render: (r) => formatDate(r.createdAt) },
          ]}
        />
      )}
    </>
  );
}

function Students() {
  const rows = getList(KEYS.users);
  const subs = getList(KEYS.submissions);
  return (
    <>
      <Head title="Registered Students" sub={`${rows.length} portal accounts · ${subs.length} project submissions.`} />
      {rows.length === 0 ? (
        <Empty what="registered students" hint="Create a student account from the registration page to see it here." />
      ) : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Student ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Course</th><th>Submissions</th><th>Joined</th></tr></thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.studentId}</strong></td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.phone}</td>
                  <td>{s.course}</td>
                  <td>{subs.filter((x) => x.student === s.email).length}</td>
                  <td>{formatDate(s.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function Submissions() {
  const [rows, setRows] = useState(() => getList(KEYS.submissions));
  const statuses = ['Under review', 'Changes requested', 'Approved', 'Rejected'];

  return (
    <>
      <Head title="Project Submissions" sub={`${rows.length} capstone and module projects submitted from the student portal.`} />
      {rows.length === 0 ? (
        <Empty what="project submissions" hint="Log in to the student portal and submit a project to see it listed here." />
      ) : (
        <RecordTable
          storeKey={KEYS.submissions}
          rows={rows}
          onChange={setRows}
          statuses={statuses}
          columns={[
            { label: 'Student', key: 'studentName' },
            { label: 'Project', key: 'title' },
            { label: 'Course', key: 'course' },
            { label: 'Repository', render: (r) => (r.repo ? <a href={r.repo} target="_blank" rel="noreferrer noopener" className="text-link">GitHub ↗</a> : '—') },
            { label: 'Live', render: (r) => (r.live ? <a href={r.live} target="_blank" rel="noreferrer noopener" className="text-link">Demo ↗</a> : '—') },
            { label: 'Submitted', render: (r) => formatDate(r.createdAt) },
          ]}
        />
      )}
    </>
  );
}

function Notifications() {
  const leads = getList(KEYS.leads);
  const demos = getList(KEYS.bookings);
  const apps = getList(KEYS.applications);

  const templates = [
    { icon: 'target', to: 'Enquiry submitters', subject: 'Thanks for your enquiry — Real-Tech Pune', count: leads.length, when: 'Immediately on submission' },
    { icon: 'graduation-cap', to: 'Demo bookings', subject: 'Your free demo class is confirmed', count: demos.length, when: 'Within 4 working hours' },
    { icon: 'briefcase', to: 'Job applicants', subject: 'We received your application', count: apps.length, when: 'Immediately on submission' },
    { icon: 'file-text', to: 'Enrolled students', subject: 'Assignment due in 48 hours', count: getList(KEYS.users).length, when: 'Two days before due date' },
    { icon: 'award', to: 'Course completers', subject: 'Your certificate is ready to download', count: 0, when: 'On certificate issue' },
    { icon: 'rupee', to: 'Fee instalment due', subject: 'Reminder: instalment due this week', count: 0, when: '5 days before due date' },
  ];

  return (
    <>
      <Head title="Email Notifications" sub="Automated messages the system sends. Delivery is disabled in this demo build." />
      <div className="grid g2">
        {templates.map((t, i) => (
          <Reveal key={t.subject} delay={(i % 2) * 60} className="card">
            <div className="mat-row" style={{ borderBottom: 0, padding: 0 }}>
              <span className="mat-icon" aria-hidden><Icon name={t.icon} size={18} /></span>
              <div className="mat-body">
                <strong>{t.subject}</strong>
                <em>To: {t.to} · {t.when}</em>
              </div>
              <span className="badge blue">{t.count} queued</span>
            </div>
            <div className="btn-row" style={{ marginTop: 14 }}>
              <button className="btn ghost sm" onClick={() => alert('Email sending is disabled in this demo build.')}>Preview</button>
              <button className="btn ghost sm" onClick={() => alert('Email sending is disabled in this demo build.')}>Send now</button>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="form-note" style={{ marginTop: 20 }}>
        Wire these to a transactional email provider (SES, SendGrid or Postmark) when the backend is added.
        <Link to="/contact" className="text-link" style={{ marginLeft: 6 }}>Ask us about it →</Link>
      </p>
    </>
  );
}

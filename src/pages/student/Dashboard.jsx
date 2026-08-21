import { useMemo, useState } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { courses } from '../../data/courses';
import { KEYS, addToList, getList, formatDate } from '../../lib/storage';
import './portal.css';
import Icon from '../../components/Icon';

const nav = [
  { to: '', label: 'Dashboard', icon: 'home', end: true },
  { to: 'courses', label: 'My Courses', icon: 'book-open' },
  { to: 'materials', label: 'Learning Materials', icon: 'file-text' },
  { to: 'assignments', label: 'Assignments', icon: 'file-text' },
  { to: 'projects', label: 'Project Submission', icon: 'rocket' },
  { to: 'attendance', label: 'Attendance', icon: 'calendar' },
  { to: 'certificates', label: 'Certificates', icon: 'award' },
  { to: 'profile', label: 'Profile', icon: 'user' },
];

/* The student's enrolled course drives all of the demo content below. */
const useEnrolled = (user) =>
  useMemo(() => courses.find((c) => c.name === user?.course) || courses[0], [user?.course]);

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/student/login" replace />;
  if (user.role === 'admin') return <Navigate to="/admin" replace />;

  return (
    <div className="portal">
      <aside className="portal-side">
        <div className="portal-user">
          <span className="avatar big" aria-hidden>{user.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
          <strong>{user.name}</strong>
          <em>{user.studentId} · {user.course}</em>
        </div>
        <nav className="portal-nav">
          {nav.map((n) => (
            <NavLink key={n.label} to={n.to} end={n.end}
              className={({ isActive }) => `portal-link ${isActive ? 'on' : ''}`}>
              <Icon name={n.icon} size={20} /> {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="portal-side-foot">
          <Link to="/" className="portal-link"><Icon name="globe" size={18} /> Main website</Link>
          <button className="portal-link" onClick={() => { logout(); navigate('/'); }}><Icon name="log-out" size={18} /> Log out</button>
        </div>
      </aside>

      <main className="portal-main">
        <Routes>
          <Route index element={<Overview user={user} />} />
          <Route path="courses" element={<MyCourses user={user} />} />
          <Route path="materials" element={<Materials user={user} />} />
          <Route path="assignments" element={<Assignments user={user} />} />
          <Route path="projects" element={<ProjectSubmission user={user} />} />
          <Route path="attendance" element={<Attendance user={user} />} />
          <Route path="certificates" element={<Certificates user={user} />} />
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="" replace />} />
        </Routes>
      </main>
    </div>
  );
}

/* ---------------- sections ---------------- */

function Overview({ user }) {
  const course = useEnrolled(user);
  const progress = 62;
  return (
    <>
      <PortalHead title={`Hello, ${user.name.split(' ')[0]} 👋`} subtitle={`You are enrolled in ${course.name}. Here is where you stand.`} />
      <div className="grid g4">
        {[
          { k: 'Course progress', v: `${progress}%`, s: `${Math.round(course.syllabus.length * progress / 100)} of ${course.syllabus.length} modules` },
          { k: 'Attendance', v: '88%', s: '22 of 25 sessions' },
          { k: 'Assignments', v: '7/10', s: '3 pending submission' },
          { k: 'Days left', v: '46', s: 'Batch ends 6 Oct 2026' },
        ].map((x) => (
          <div key={x.k} className="card stat-card">
            <span className="muted small">{x.k}</span>
            <strong>{x.v}</strong>
            <em>{x.s}</em>
          </div>
        ))}
      </div>

      <div className="grid g2" style={{ marginTop: 24 }}>
        <div className="card">
          <h3>Course progress</h3>
          <div className="progress"><div style={{ width: `${progress}%` }} /></div>
          <p className="muted small">{progress}% complete · next module: {course.syllabus[Math.min(3, course.syllabus.length - 1)].module}</p>
          <Link to="courses" className="text-link">Open my course →</Link>
        </div>
        <div className="card">
          <h3>Upcoming</h3>
          <ul className="feed">
            <li><span className="badge amber">Due Fri</span> Assignment: {course.syllabus[2]?.module} exercises</li>
            <li><span className="badge blue">Mon</span> Live session: {course.syllabus[3]?.module || 'Revision'}</li>
            <li><span className="badge blue">Wed</span> Mock interview round 2 with your trainer</li>
            <li><span className="badge green">Next month</span> Capstone project review</li>
          </ul>
        </div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <h3>Announcements</h3>
        <ul className="feed">
          <li><strong>Batch holiday</strong> — no session on 15 August. The previous class recording is uploaded.</li>
          <li><strong>Placement drive</strong> — three hiring partners are interviewing next month. Update your resume in the portal.</li>
          <li><strong>New material</strong> — interview question bank for {course.category} added to Learning Materials.</li>
        </ul>
      </div>
    </>
  );
}

function MyCourses({ user }) {
  const course = useEnrolled(user);
  const done = Math.round(course.syllabus.length * 0.62);
  return (
    <>
      <PortalHead title="My Courses" subtitle="Your enrolled programme and module-by-module progress." />
      <div className="card">
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <span className="card-icon" aria-hidden><Icon name={course.icon} size={26} /></span>
          <div style={{ flex: 1, minWidth: 240 }}>
            <h3 style={{ marginBottom: 4 }}>{course.name}</h3>
            <p className="muted small">{course.tagline}</p>
            <div className="chips">
              <span className="chip">{course.duration}</span>
              <span className="chip">{course.hours}</span>
              <span className="chip brand">In progress</span>
            </div>
          </div>
          <Link to={`/training/${course.slug}`} className="btn ghost sm">Course page ↗</Link>
        </div>
        <div className="progress" style={{ marginTop: 20 }}><div style={{ width: '62%' }} /></div>
      </div>

      <h3 style={{ marginTop: 30 }}>Modules</h3>
      <div className="table-wrap">
        <table>
          <thead><tr><th>#</th><th>Module</th><th>Topics</th><th>Status</th></tr></thead>
          <tbody>
            {course.syllabus.map((m, i) => (
              <tr key={m.module}>
                <td>{String(i + 1).padStart(2, '0')}</td>
                <td>{m.module}</td>
                <td>{m.topics.length}</td>
                <td>
                  {i < done
                    ? <span className="badge green">Completed</span>
                    : i === done
                      ? <span className="badge amber">In progress</span>
                      : <span className="badge blue">Upcoming</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Materials({ user }) {
  const course = useEnrolled(user);
  const files = course.syllabus
    .flatMap((m, i) => ([
      { name: `${m.module} — slides.pdf`, type: 'PDF', size: '2.4 MB', module: m.module, week: i + 1 },
      { name: `${m.module} — code examples.zip`, type: 'ZIP', size: '860 KB', module: m.module, week: i + 1 },
    ]))
    .concat([
      { name: `${course.category} interview question bank.pdf`, type: 'PDF', size: '1.1 MB', module: 'Placement', week: '—' },
      { name: 'Resume template (ATS safe).docx', type: 'DOC', size: '48 KB', module: 'Placement', week: '—' },
    ]);

  return (
    <>
      <PortalHead title="Learning Materials" subtitle="Slides, code, notes and recordings from every session. Yours for life." />
      <div className="table-wrap">
        <table>
          <thead><tr><th>File</th><th>Module</th><th>Week</th><th>Type</th><th>Size</th><th /></tr></thead>
          <tbody>
            {files.map((f) => (
              <tr key={f.name}>
                <td>{f.name}</td>
                <td>{f.module}</td>
                <td>{f.week}</td>
                <td><span className="chip">{f.type}</span></td>
                <td>{f.size}</td>
                <td><button className="btn ghost sm" onClick={() => alert('Downloads are disabled in this demo build.')}>Download</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="form-note" style={{ marginTop: 14 }}>
        Session recordings are shared through the batch WhatsApp group and stay available after the course ends.
      </p>
    </>
  );
}

function Assignments({ user }) {
  const course = useEnrolled(user);
  const [items, setItems] = useState(() =>
    course.assignments.map((a, i) => ({
      id: i,
      title: a,
      due: `${10 + i * 5} Sep 2026`,
      status: i < 2 ? 'Graded' : i === 2 ? 'Submitted' : 'Pending',
      score: i === 0 ? '9/10' : i === 1 ? '8/10' : '—',
    }))
  );

  const submit = (id) => setItems((list) => list.map((x) => (x.id === id ? { ...x, status: 'Submitted' } : x)));

  return (
    <>
      <PortalHead title="Assignments" subtitle="Submitted work is reviewed by your trainer with written feedback." />
      <div className="table-wrap">
        <table>
          <thead><tr><th>Assignment</th><th>Due</th><th>Status</th><th>Score</th><th /></tr></thead>
          <tbody>
            {items.map((a) => (
              <tr key={a.id}>
                <td>{a.title}</td>
                <td>{a.due}</td>
                <td><span className={`badge ${a.status === 'Graded' ? 'green' : a.status === 'Submitted' ? 'blue' : 'amber'}`}>{a.status}</span></td>
                <td>{a.score}</td>
                <td>
                  {a.status === 'Pending'
                    ? <button className="btn sm" onClick={() => submit(a.id)}>Submit</button>
                    : <button className="btn ghost sm" disabled>Submitted</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ProjectSubmission({ user }) {
  const [form, setForm] = useState({ title: '', repo: '', live: '', notes: '' });
  const [sent, setSent] = useState(false);
  const [rows, setRows] = useState(() => getList(KEYS.submissions).filter((s) => s.student === user.email));

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.repo.trim()) return;
    addToList(KEYS.submissions, { ...form, student: user.email, studentName: user.name, course: user.course, status: 'Under review' });
    setRows(getList(KEYS.submissions).filter((s) => s.student === user.email));
    setSent(true);
    setForm({ title: '', repo: '', live: '', notes: '' });
  };

  return (
    <>
      <PortalHead title="Project Submission" subtitle="Submit your capstone or module project for trainer review." />
      <div className="grid g2">
        <form className="card" onSubmit={submit}>
          <h3>New submission</h3>
          {sent && <div className="alert ok">Submitted. Your trainer will review it within three working days.</div>}
          <div className="field">
            <label htmlFor="pj-title">Project title *</label>
            <input id="pj-title" className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div className="field">
            <label htmlFor="pj-repo">GitHub repository *</label>
            <input id="pj-repo" className="input" value={form.repo} onChange={(e) => setForm({ ...form, repo: e.target.value })} placeholder="https://github.com/…" required />
          </div>
          <div className="field">
            <label htmlFor="pj-live">Live deployment URL</label>
            <input id="pj-live" className="input" value={form.live} onChange={(e) => setForm({ ...form, live: e.target.value })} placeholder="https://…" />
          </div>
          <div className="field">
            <label htmlFor="pj-notes">Notes for the reviewer</label>
            <textarea id="pj-notes" className="input" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="What works, what you know is incomplete, what you struggled with." />
          </div>
          <button className="btn block" type="submit">Submit project</button>
        </form>

        <div className="card">
          <h3>Your submissions</h3>
          {rows.length === 0 ? (
            <p className="muted small">Nothing submitted yet. Your capstone submission appears here once you send it.</p>
          ) : (
            <ul className="feed">
              {rows.map((s) => (
                <li key={s.id}>
                  <span className="badge blue">{s.status}</span>
                  <strong>{s.title}</strong>
                  <em className="muted"> — {formatDate(s.createdAt)}</em>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}

function Attendance({ user }) {
  const course = useEnrolled(user);
  // Deterministic demo attendance so the numbers stay stable between visits.
  const sessions = Array.from({ length: 25 }, (_, i) => ({
    n: i + 1,
    date: `${((i * 3) % 28) + 1} ${['Jun', 'Jul', 'Aug'][Math.min(2, Math.floor(i / 9))]} 2026`,
    topic: course.syllabus[i % course.syllabus.length].module,
    present: ![4, 11, 19].includes(i),
  }));
  const present = sessions.filter((s) => s.present).length;
  const pct = Math.round((present / sessions.length) * 100);

  return (
    <>
      <PortalHead title="Attendance" subtitle="A minimum of 75% attendance is required for the completion certificate." />
      <div className="grid g4">
        <div className="card stat-card"><span className="muted small">Attendance</span><strong>{pct}%</strong><em>{present} of {sessions.length}</em></div>
        <div className="card stat-card"><span className="muted small">Present</span><strong>{present}</strong><em>sessions</em></div>
        <div className="card stat-card"><span className="muted small">Absent</span><strong>{sessions.length - present}</strong><em>sessions</em></div>
        <div className="card stat-card"><span className="muted small">Eligibility</span><strong><Icon name={pct >= 75 ? 'check' : 'shield'} size={26} /></strong><em>{pct >= 75 ? 'On track' : 'Below 75%'}</em></div>
      </div>

      <div className="progress" style={{ marginTop: 22 }}><div style={{ width: `${pct}%` }} /></div>

      <div className="table-wrap" style={{ marginTop: 24 }}>
        <table>
          <thead><tr><th>#</th><th>Date</th><th>Topic</th><th>Status</th></tr></thead>
          <tbody>
            {sessions.map((s) => (
              <tr key={s.n}>
                <td>{s.n}</td><td>{s.date}</td><td>{s.topic}</td>
                <td>{s.present ? <span className="badge green">Present</span> : <span className="badge red">Absent</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Certificates({ user }) {
  const course = useEnrolled(user);
  const certs = [
    { name: `${course.name} — Course Completion`, no: 'RT-2026-0184', status: 'Locked', note: 'Unlocks after the final assessment and project submission.' },
    { name: 'Internship Certificate — Project Phase', no: 'RT-2026-0185', status: 'Locked', note: 'Unlocks after the capstone review.' },
    { name: 'Workshop — Git & GitHub Fundamentals', no: 'RT-2026-0032', status: 'Available', note: 'Issued 14 July 2026.' },
  ];

  return (
    <>
      <PortalHead title="Certificates" subtitle="Download your certificates and share the verification link with employers." />
      <div className="grid g2">
        {certs.map((c) => (
          <div key={c.no} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <h3 style={{ fontSize: '1.05rem' }}>{c.name}</h3>
              <span className={`badge ${c.status === 'Available' ? 'green' : 'amber'}`}>{c.status}</span>
            </div>
            <p className="muted small">Certificate number: <strong>{c.no}</strong></p>
            <p className="muted small">{c.note}</p>
            <div className="btn-row">
              <button className="btn sm" disabled={c.status !== 'Available'}
                onClick={() => alert('PDF generation is disabled in this demo build.')}>Download PDF</button>
              <Link to="/verify-certificate" className="btn ghost sm">Verify</Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user.name, phone: user.phone || '', course: user.course,
    city: user.city || 'Pune', college: user.college || '',
    linkedin: user.linkedin || '', github: user.github || '',
  });
  const [saved, setSaved] = useState(false);

  const save = (e) => {
    e.preventDefault();
    updateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <>
      <PortalHead title="Profile Management" subtitle="Keep this current — the placement team uses it when sharing your profile with hiring partners." />
      <form className="card" onSubmit={save} style={{ maxWidth: 720 }}>
        {saved && <div className="alert ok">Profile updated.</div>}
        <div className="grid g2" style={{ gap: 0, columnGap: 16 }}>
          <F id="pf-name" label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <F id="pf-phone" label="Mobile number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <div className="field">
            <label htmlFor="pf-email">Email (cannot be changed)</label>
            <input id="pf-email" className="input" value={user.email} disabled />
          </div>
          <div className="field">
            <label htmlFor="pf-id">Student ID</label>
            <input id="pf-id" className="input" value={user.studentId} disabled />
          </div>
          <div className="field">
            <label htmlFor="pf-course">Enrolled course</label>
            <select id="pf-course" className="input" value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}>
              {courses.map((c) => <option key={c.slug}>{c.name}</option>)}
            </select>
          </div>
          <F id="pf-city" label="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          <F id="pf-college" label="College / Company" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
          <F id="pf-li" label="LinkedIn" value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} placeholder="linkedin.com/in/…" />
          <F id="pf-gh" label="GitHub" value={form.github} onChange={(e) => setForm({ ...form, github: e.target.value })} placeholder="github.com/…" />
        </div>
        <button className="btn" type="submit">Save changes</button>
      </form>
    </>
  );
}

function F({ id, label, ...rest }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" {...rest} />
    </div>
  );
}

function PortalHead({ title, subtitle }) {
  return (
    <header className="portal-head">
      <h1>{title}</h1>
      <p className="muted">{subtitle}</p>
    </header>
  );
}

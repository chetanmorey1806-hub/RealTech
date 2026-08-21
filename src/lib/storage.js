/* Tiny localStorage-backed store. Everything in this demo site persists in the
   browser only — no backend is required to try the portal, forms or dashboard. */
const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked — the UI still works for this session */
  }
};

export const KEYS = {
  leads: 'rt_leads',
  applications: 'rt_applications',
  internships: 'rt_internship_apps',
  users: 'rt_users',
  session: 'rt_session',
  enrolments: 'rt_enrolments',
  submissions: 'rt_submissions',
  bookings: 'rt_bookings',
  theme: 'rt_theme',
  chat: 'rt_chat',
};

export const getList = (key) => read(key, []);
export const addToList = (key, item) => {
  const list = read(key, []);
  const record = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, createdAt: new Date().toISOString(), status: 'New', ...item };
  write(key, [record, ...list]);
  return record;
};
export const updateInList = (key, id, patch) => {
  const list = read(key, []).map((x) => (x.id === id ? { ...x, ...patch } : x));
  write(key, list);
  return list;
};
export const removeFromList = (key, id) => {
  const list = read(key, []).filter((x) => x.id !== id);
  write(key, list);
  return list;
};
export const getItem = read;
export const setItem = write;

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

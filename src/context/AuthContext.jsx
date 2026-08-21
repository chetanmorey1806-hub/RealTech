import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { KEYS, getItem, setItem, getList, addToList } from '../lib/storage';

const AuthContext = createContext(null);

/* Demo-only auth. Credentials live in localStorage — this is a front-end
   showcase, not a security boundary. Replace with a real API before production. */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getItem(KEYS.session, null));

  useEffect(() => {
    setItem(KEYS.session, user);
  }, [user]);

  const register = ({ name, email, phone, password, course }) => {
    const users = getList(KEYS.users);
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists. Try logging in.' };
    }
    const record = addToList(KEYS.users, {
      name,
      email,
      phone,
      password,
      course,
      role: 'student',
      studentId: `RT${String(1000 + users.length + 1)}`,
      joined: new Date().toISOString(),
    });
    const { password: _pw, ...safe } = record;
    setUser(safe);
    return { ok: true };
  };

  const login = ({ email, password }) => {
    if (email.toLowerCase() === 'admin@realtech.in' && password === 'admin123') {
      setUser({ name: 'Admin', email, role: 'admin', studentId: 'ADMIN' });
      return { ok: true, role: 'admin' };
    }
    const found = getList(KEYS.users).find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, error: 'Incorrect email or password.' };
    const { password: _pw, ...safe } = found;
    setUser(safe);
    return { ok: true, role: 'student' };
  };

  const logout = () => setUser(null);
  const updateProfile = (patch) => setUser((u) => ({ ...u, ...patch }));

  const value = useMemo(() => ({ user, register, login, logout, updateProfile }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

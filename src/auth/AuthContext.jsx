import { createContext, useCallback, useEffect, useRef, useState } from 'react';
import api from '../api/client';
import { getCurrentSession } from './session';

const Auth = createContext();

function Provider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState('');
  const generation = useRef(0);

  const checkSession = useCallback(async () => {
    const currentGeneration = ++generation.current;
    const currentUser = await getCurrentSession();
    if (currentGeneration === generation.current) setUser(currentUser);
    return currentUser;
  }, []);

  const restoreSession = useCallback(async () => {
    setLoading(true);
    setSessionError('');
    try {
      await checkSession();
    } catch {
      setSessionError('Unable to check your session. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }, [checkSession]);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const signin = (data) => {
    generation.current += 1;
    localStorage.setItem('folio_token', data.token);
    setUser(data.user);
  };

  const logout = async () => {
    generation.current += 1;
    try {
      await api('/api/auth/logout', { method: 'POST' });
    } catch {
      // Clear the local session even if the server cannot be reached.
    }
    localStorage.removeItem('folio_token');
    setUser(null);
  };

  return (
    <Auth.Provider value={{ user, setUser, loading, sessionError, restoreSession, checkSession, signin, logout }}>
      {children}
    </Auth.Provider>
  );
}

export default Provider;
export { Auth };

import { useContext, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Auth } from '../auth/AuthContext';
import { dashboardPath } from '../auth/session';

function PublicEntry({ children }) {
  const { checkSession } = useContext(Auth);
  const [result, setResult] = useState({ loading: true, user: null, error: false });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setResult({ loading: true, user: null, error: false });
    checkSession()
      .then((user) => {
        if (active) setResult({ loading: false, user, error: false });
      })
      .catch(() => {
        if (active) setResult({ loading: false, user: null, error: true });
      });
    return () => {
      active = false;
    };
  }, [checkSession, attempt]);

  if (result.loading) return <div className="loading">Checking your session…</div>;
  if (result.error) {
    return (
      <div className="loading">
        <div>
          <p>Unable to check your session. Please check your connection.</p>
          <button className="btn btn-dark" onClick={() => setAttempt(attempt + 1)}>
            Try again
          </button>
        </div>
      </div>
    );
  }
  return result.user ? <Navigate to={dashboardPath(result.user)} replace /> : children;
}

export default PublicEntry;

import { useContext } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Auth } from './auth/AuthContext';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import AdminPage from './pages/AdminPage';
import ProfilePage from './pages/ProfilePage';
import PublicEntry from './components/PublicEntry';

function App() {
  const { user, loading, sessionError, restoreSession } = useContext(Auth);
  if (loading) return <div className="loading">Opening FolioSense…</div>;
  if (sessionError)
    return (
      <div className="loading">
        <div>
          <p>{sessionError}</p>
          <button className="btn btn-dark" onClick={restoreSession}>
            Try again
          </button>
        </div>
      </div>
    );
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PublicEntry key="home">
            <LandingPage />
          </PublicEntry>
        }
      />
      <Route
        path="/login"
        element={
          <PublicEntry key="login">
            <AuthPage mode="login" />
          </PublicEntry>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicEntry key="signup">
            <AuthPage mode="signup" />
          </PublicEntry>
        }
      />
      <Route
        path="/admin-login"
        element={
          <PublicEntry key="admin">
            <AuthPage mode="admin" />
          </PublicEntry>
        }
      />
      <Route path="/my-profile" element={user ? <ProfilePage /> : <Navigate to="/login" replace />} />
      <Route
        path="/admin-dashboard"
        element={
          !user ? (
            <Navigate to="/login" replace />
          ) : user.role === 'admin' ? (
            <AdminPage />
          ) : (
            <Navigate to="/dashboard" replace />
          )
        }
      />
      <Route
        path="/dashboard"
        element={
          !user ? (
            <Navigate to="/login" replace />
          ) : user.role === 'admin' ? (
            <Navigate to="/admin-dashboard" replace />
          ) : (
            <DashboardPage />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
export default App;

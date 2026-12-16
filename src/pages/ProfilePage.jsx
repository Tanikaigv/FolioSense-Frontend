import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import { Auth } from '../auth/AuthContext';
import api from '../api/client';
import Shell from '../components/Shell';

function Profile() {
  const { user, setUser } = useContext(Auth);
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState({
    name: user.name,
    mobile_no: user.mobile_no,
    address: user.address,
  });
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const d = await api('/api/auth/me', {
        method: 'PATCH',
        body: JSON.stringify(values),
      });
      setUser(d.user);
      setEditing(false);
      setSaved(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Shell>
      <main className="content narrow">
        <Link className="back-link" to={user.role === 'admin' ? '/admin-dashboard' : '/dashboard'}>
          ← Back to dashboard
        </Link>
        <div className="page-heading">
          <div>
            <span className="section-kicker">YOUR ACCOUNT</span>
            <h1>
              My profile<span>.</span>
            </h1>
            <p>A little bit about you, all in one place.</p>
          </div>
        </div>
        <div className="profile-card">
          <div className="profile-card-head">
            <span className="avatar big">{user.name?.[0]?.toUpperCase()}</span>
            <div>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
            </div>
            <span className="role-badge">{user.role}</span>
          </div>
          <form onSubmit={save}>
            <div className="profile-grid">
              {[
                ['name', 'Full name'],
                ['email', 'Email address'],
                ['mobile_no', 'Mobile number'],
                ['address', 'Address'],
                ['role', 'Role'],
              ].map(([key, label]) => (
                <label key={key}>
                  {label}
                  {editing && ['name', 'mobile_no', 'address'].includes(key) ? (
                    <input
                      value={values[key]}
                      onChange={(e) =>
                        setValues({
                          ...values,
                          [key]: e.target.value,
                        })
                      }
                      required
                    />
                  ) : (
                    <div className="field-value">{user[key] || '—'}</div>
                  )}
                </label>
              ))}
            </div>
            {error && <div className="error-msg">{error}</div>}
            {saved && !editing && <div className="success-msg">Your profile has been updated.</div>}
            <div className="card-actions">
              {editing ? (
                <>
                  <button className="btn btn-dark" disabled={busy}>
                    Save changes
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setEditing(false);
                      setValues({
                        name: user.name,
                        mobile_no: user.mobile_no,
                        address: user.address,
                      });
                      setError('');
                    }}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => {
                    setSaved(false);
                    setEditing(true);
                  }}
                >
                  <Pencil size={15} /> Update profile
                </button>
              )}
            </div>
          </form>
        </div>
      </main>
    </Shell>
  );
}

export default Profile;

import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Auth } from '../auth/AuthContext';
import api from '../api/client';
import Brand from '../components/Brand';

function AuthPage({ mode }) {
  const { signin } = useContext(Auth);
  const nav = useNavigate();
  const signup = mode === 'signup';
  const admin = mode === 'admin';
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    mobile_no: '',
    address: '',
  });
  const [role, setRole] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const change = (e) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const payload = signup
        ? {
            ...form,
            ...(role
              ? {
                  preferred_role: role,
                }
              : {}),
          }
        : {
            email: form.email,
            password: form.password,
          };
      const d = await api('/api/auth/' + (signup ? 'signup' : 'login'), {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      if (signup && !d.token) {
        setNotice('Your request has been submitted for admin approval. You can log in once it has been approved.');
        return;
      }
      if (admin && d.user.role !== 'admin') {
        setError('This account does not have admin access.');
        return;
      }
      signin(d);
      nav(d.user.role === 'admin' ? '/admin-dashboard' : '/dashboard');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-page">
      <div className="auth-top">
        <Brand />
        <Link to="/">← Back to home</Link>
      </div>
      <div className="auth-layout">
        <div className="auth-aside">
          <div className="eyebrow">
            <span /> WELCOME TO FOLIOSENSE
          </div>
          <h2>{admin ? 'A good library starts with good people.' : 'Your next chapter starts here.'}</h2>
          <p>A thoughtfully connected space for your library community.</p>
          <div className="aside-note">
            ✳{' '}
            <span>
              Make space for
              <br />
              <b>more stories.</b>
            </span>
          </div>
        </div>
        <div className="auth-form-wrap">
          <div className="auth-form">
            <span className="section-kicker">
              {admin ? 'ADMIN PORTAL' : signup ? 'JOIN THE COMMUNITY' : 'WELCOME BACK'}
            </span>
            <h1>{admin ? 'Admin access' : signup ? 'Create an account' : 'Good to see you again'}</h1>
            <p>
              {admin
                ? 'Sign in with your administrator account.'
                : signup
                  ? 'A little more room for your reading life.'
                  : 'Sign in to continue your story.'}
            </p>
            {notice ? (
              <div className="success-msg">
                {notice}
                <p>
                  <Link to="/login">Back to login →</Link>
                </p>
              </div>
            ) : (
              <form onSubmit={submit}>
                {signup && (
                  <label>
                    Full name
                    <input name="name" value={form.name} onChange={change} placeholder="Your full name" required />
                  </label>
                )}
                <label>
                  Email address
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={change}
                    placeholder="you@example.com"
                    required
                  />
                </label>
                {signup && (
                  <>
                    <label>
                      Mobile number
                      <input
                        name="mobile_no"
                        type="tel"
                        value={form.mobile_no}
                        onChange={change}
                        placeholder="Your phone number"
                        required
                      />
                    </label>
                    <label>
                      Address
                      <input
                        name="address"
                        value={form.address}
                        onChange={change}
                        placeholder="Your address"
                        required
                      />
                    </label>
                  </>
                )}
                <label>
                  Password
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={change}
                    placeholder="At least 8 characters"
                    minLength={8}
                    required
                  />
                </label>
                {signup && (
                  <div className="role-box">
                    <b>
                      Request a specific role <span>OPTIONAL</span>
                    </b>
                    <p>Want to help manage a library? Select one.</p>
                    <div className="role-options">
                      {['admin', 'owner'].map((r) => (
                        <label key={r}>
                          <input type="checkbox" checked={role === r} onChange={() => setRole(role === r ? '' : r)} />
                          {r[0].toUpperCase() + r.slice(1)}
                        </label>
                      ))}
                    </div>
                    <small>
                      Normal users can sign up and start right away. Admin and owner requests need approval.
                    </small>
                  </div>
                )}
                {error && (
                  <div className="error-msg" role="alert">
                    {error}
                  </div>
                )}
                <button className="btn btn-dark form-submit" disabled={busy}>
                  {busy ? 'Please wait…' : admin ? 'Sign in as admin' : signup ? 'Create account' : 'Sign in'}{' '}
                  <ArrowRight size={17} />
                </button>
              </form>
            )}
            <div className="auth-switch">
              {signup ? (
                <>
                  Already have an account? <Link to="/login">Log in</Link>
                </>
              ) : (
                <>
                  New to FolioSense? <Link to="/signup">Create an account</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;

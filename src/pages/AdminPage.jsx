import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, Pencil, Search, Trash2, Users, X } from 'lucide-react';
import { Auth } from '../auth/AuthContext';
import api from '../api/client';
import Shell from '../components/Shell';

function Admin() {
  const { user, setUser, logout } = useContext(Auth);
  const navigate = useNavigate();
  const [tab, setTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [edit, setEdit] = useState(null);
  const [busy, setBusy] = useState(false);
  async function load() {
    setError('');
    try {
      const [u, r] = await Promise.all([api('/admin/users'), api('/api/signin-requests')]);
      setUsers(u.users);
      setRequests(r.requests);
    } catch (e) {
      setError(e.message);
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function decide(id, decision) {
    setBusy(true);
    try {
      await api('/api/signin-requests/decision', {
        method: 'PATCH',
        body: JSON.stringify({
          user_id: id,
          decision,
        }),
      });
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function remove(u) {
    if (!window.confirm(`Delete ${u.name}? This cannot be undone.`)) return;
    try {
      await api('/admin/users/' + u._id, {
        method: 'DELETE',
      });
      await load();
    } catch (e) {
      setError(e.message);
    }
  }
  async function save(e) {
    e.preventDefault();
    setError('');
    try {
      const result = await api('/admin/users/' + edit._id, {
        method: 'PATCH',
        body: JSON.stringify({
          name: edit.name,
          mobile_no: edit.mobile_no,
          address: edit.address,
          role: edit.role,
          status: edit.status,
        }),
      });
      setEdit(null);
      if (edit._id === user._id) {
        if (result.user.status !== 'active') {
          await logout();
          navigate('/login');
          return;
        }
        setUser(result.user);
        if (result.user.role !== 'admin') {
          navigate('/dashboard');
          return;
        }
      }
      await load();
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <Shell>
      <main className="content">
        <div className="page-heading">
          <div>
            <span className="section-kicker">ADMIN WORKSPACE</span>
            <h1>
              Welcome back, {user.name.split(' ')[0]}
              <span>.</span>
            </h1>
            <p>Here's what's happening in your community.</p>
          </div>
          <span className="date-pill">✳ &nbsp; LIBRARY OVERVIEW</span>
        </div>
        <div className="stats">
          <div>
            <span>TOTAL MEMBERS</span>
            <b>{users.length.toString().padStart(2, '0')}</b>
            <small>People in your community</small>
            <Users size={19} />
          </div>
          <div>
            <span>PENDING REQUESTS</span>
            <b>{requests.length.toString().padStart(2, '0')}</b>
            <small>Awaiting your review</small>
            <ClipboardList size={19} />
          </div>
          <div className="stats-dark">
            <span>YOUR WORKSPACE</span>
            <b>In good hands.</b>
            <small>Manage your community with care.</small>
            <span className="stat-star">✳</span>
          </div>
        </div>
        <div className="panel">
          <div className="panel-top">
            <div>
              <h2>Community management</h2>
              <p>Keep your people and requests in one place.</p>
            </div>
            <div className="search">
              <Search size={16} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email" />
            </div>
          </div>
          <div className="tabs">
            <button className={tab === 'users' ? 'active' : ''} onClick={() => setTab('users')}>
              Users <span>{users.length}</span>
            </button>
            <button className={tab === 'requests' ? 'active' : ''} onClick={() => setTab('requests')}>
              Requests <span>{requests.length}</span>
            </button>
          </div>
          {error && <div className="error-msg panel-error">{error}</div>}
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {(tab === 'users'
                    ? ['NAME', 'CONTACT', 'ROLE', 'STATUS', 'ACTIONS']
                    : ['NAME', 'EMAIL', 'REQUESTED ROLE', 'STATUS', 'ACTIONS']
                  ).map((x) => (
                    <th key={x}>{x}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(tab === 'users' ? users : requests)
                  .filter((x) => `${x.name || x.user_name} ${x.email}`.toLowerCase().includes(search.toLowerCase()))
                  .map((x) => (
                    <tr key={x._id}>
                      <td>
                        <div className="person">
                          <span className="table-avatar">{(x.name || x.user_name)?.[0]?.toUpperCase()}</span>
                          <div>
                            <b>{x.name || x.user_name}</b>
                            {tab === 'users' && <small>{x.email}</small>}
                          </div>
                        </div>
                      </td>
                      <td>{tab === 'users' ? x.mobile_no : x.email}</td>
                      <td>
                        <span className="table-role">{x.role || x.requested_role}</span>
                      </td>
                      <td>
                        <span className="status">● &nbsp;{x.status}</span>
                      </td>
                      <td>
                        {tab === 'users' ? (
                          <div className="row-actions">
                            <button
                              aria-label={'Edit ' + x.name}
                              onClick={() =>
                                setEdit({
                                  ...x,
                                })
                              }
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              aria-label={'Delete ' + x.name}
                              disabled={x._id === user._id}
                              onClick={() => remove(x)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        ) : (
                          <div className="row-actions">
                            <button disabled={busy} onClick={() => decide(x._id, 'approved')}>
                              Approve
                            </button>
                            <button disabled={busy} onClick={() => decide(x._id, 'rejected')}>
                              Reject
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            {!(tab === 'users' ? users : requests).length && (
              <p className="empty">{tab === 'users' ? 'No users yet.' : 'No pending requests. All caught up!'}</p>
            )}
          </div>
        </div>
      </main>
      {edit && (
        <div className="modal-backdrop">
          <div className="modal">
            <div className="modal-head">
              <h2>Edit user</h2>
              <button aria-label="Close" onClick={() => setEdit(null)}>
                <X />
              </button>
            </div>
            <form onSubmit={save}>
              {[
                ['name', 'Full name'],
                ['mobile_no', 'Mobile number'],
                ['address', 'Address'],
              ].map(([key, label]) => (
                <label key={key}>
                  {label}
                  <input
                    value={edit[key] || ''}
                    onChange={(e) =>
                      setEdit({
                        ...edit,
                        [key]: e.target.value,
                      })
                    }
                    required
                  />
                </label>
              ))}
              <label>
                Role
                <select value={edit.role} onChange={(e) => setEdit({ ...edit, role: e.target.value })}>
                  <option value="user">User</option>
                  <option value="owner">Owner</option>
                  <option value="admin">Admin</option>
                </select>
              </label>
              <label>
                Status
                <select value={edit.status} onChange={(e) => setEdit({ ...edit, status: e.target.value })}>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="inactive">Inactive</option>
                  <option value="rejected">Rejected</option>
                </select>
              </label>
              {error && (
                <div className="error-msg" role="alert">
                  {error}
                </div>
              )}
              <button className="btn btn-dark">Save changes</button>
            </form>
          </div>
        </div>
      )}
    </Shell>
  );
}

export default Admin;

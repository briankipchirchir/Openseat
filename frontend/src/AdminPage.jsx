import { useState } from 'react';
import './AdminPage.css';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

export default function AdminPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState({ loading: false, error: '' });

  async function handleLogin(e) {
    e.preventDefault();
    setStatus({ loading: true, error: '' });

    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus({ loading: false, error: data.message || 'Could not log in.' });
        return;
      }

      setUsers(data.users || []);
      setRequests(data.requests || []);
      setUnlocked(true);
      setStatus({ loading: false, error: '' });
    } catch (err) {
      setStatus({ loading: false, error: 'Could not reach the server.' });
    }
  }

  if (!unlocked) {
    return (
      <div className="admin-page">
        <form className="admin-unlock" onSubmit={handleLogin}>
          <h1>Admin</h1>
          <p className="admin-unlock-sub">
            Log in with an account that's been flagged admin in Supabase.
          </p>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          {status.error && <p className="admin-error">{status.error}</p>}
          <button type="submit" disabled={status.loading}>
            {status.loading ? 'Checking…' : 'Log in'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-page admin-page--wide">
      <h1>Admin dashboard</h1>

      <section className="admin-section">
        <h2>Users ({users.length})</h2>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Password (plaintext)</th>
                <th>Admin</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.username}</td>
                  <td className="admin-mono">{u.password}</td>
                  <td>{u.admin ? 'Yes' : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin-section">
        <h2>Requests ({requests.length})</h2>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Event</th>
                <th>Venue</th>
                <th>Country</th>
                <th>Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Submitted</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.username}</td>
                  <td>{r.eventName}</td>
                  <td>{r.venue}</td>
                  <td>{r.country}</td>
                  <td>{r.eventDate}</td>
                  <td className="admin-reason">{r.reason}</td>
                  <td>{r.status}</td>
                  <td>{new Date(r.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

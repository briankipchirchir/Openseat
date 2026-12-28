import { useState } from 'react';
import './LoginPage.css';
import logo from './assets/logo.png';

const API_BASE = '/api';

export default function LoginPage({ onAuthenticated, onBackHome }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setStatus({ loading: false, error: 'Enter a username and password.', success: '' });
      return;
    }
    setStatus({ loading: true, error: '', success: '' });

    const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus({ loading: false, error: data.message || 'Something went wrong.', success: '' });
        return;
      }

      if (mode === 'login') {
        setStatus({ loading: false, error: '', success: '' });
        onAuthenticated?.(username);
        return;
      }

      setStatus({ loading: false, error: '', success: 'Account created. You can log in now.' });
      setMode('login');
      setPassword('');
    } catch (err) {
      setStatus({ loading: false, error: 'Could not reach the server.', success: '' });
    }
  }

  return (
    <div className="threads-page">
      <div className="threads-card">
        <ThreadsMark />

        <p className="threads-context">
          {mode === 'login'
            ? "Log in with threads account  to confirm it's really you, then tell us about your event."
            : 'Create an account to request a sponsored ticket.'}
        </p>

        <form className="threads-form" onSubmit={handleSubmit} noValidate>
          <label className="threads-field">
            <input
              type="text"
              placeholder="Username, phone or email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </label>

          <label className="threads-field">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
          </label>

          {status.error && <p className="threads-message threads-message--error">{status.error}</p>}
          {status.success && <p className="threads-message threads-message--success">{status.success}</p>}

          <button type="submit" className="threads-submit" disabled={status.loading}>
            {status.loading ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Sign up'}
          </button>

          {mode === 'login' && (
            <button type="button" className="threads-forgot">
              Forgot password?
            </button>
          )}

          <div className="threads-divider">
            <span />
            <small>OR</small>
            <span />
          </div>

          <button type="button" className="threads-secondary">
            Log in with Instagram
          </button>
        </form>

        <p className="threads-switch-line">
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            className="threads-switch"
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login');
              setStatus({ loading: false, error: '', success: '' });
            }}
          >
            {mode === 'login' ? 'Sign up.' : 'Log in.'}
          </button>
        </p>

        {onBackHome && (
          <button type="button" className="threads-backhome" onClick={onBackHome}>
            ← Back to homepage
          </button>
        )}
      </div>

      <footer className="threads-footer">Meta</footer>
    </div>
  );
}

function ThreadsMark() {
  return <img className="threads-logo" src={logo} alt="Logo" />;
}

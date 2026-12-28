import { useState } from 'react';
import './LoginPage.css';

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
            ? "Log in to confirm it's really you, then tell us about your event."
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

// Original stand-in glyph — not a reproduction of Meta's Threads logo artwork.
// Swap in your own asset here if you want the real mark for a private/local project.
function ThreadsMark() {
  return (
    <svg className="threads-logo" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M24 4C13 4 6 12 6 24s7 20 18 20c9 0 15-5 15-12 0-5.5-3.5-9-9-9-3.5 0-6 1.7-6 4.3 0 1.8 1.2 3 3 3 1 0 1.7-.5 1.7-1.3 0-.5-.3-.8-.3-1.2 0-.5.4-.8 1-.8 1.6 0 2.6 1.6 2.6 3.7 0 3.3-2.8 5.6-7.2 5.6-5.8 0-9.8-4.3-9.8-11.3 0-8 4.6-13.2 11.5-13.2 6 0 10.3 3.6 11.3 9.3"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

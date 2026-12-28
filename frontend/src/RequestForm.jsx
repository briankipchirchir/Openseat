import { useState } from 'react';
import './RequestForm.css';

const API_BASE = '/api';

export default function RequestForm({ username, onBackHome }) {
  const [eventName, setEventName] = useState('');
  const [venue, setVenue] = useState('');
  const [country, setCountry] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [reason, setReason] = useState('');
  const [status, setStatus] = useState({ loading: false, error: '', submitted: false });

  async function handleSubmit(e) {
    e.preventDefault();
    if (!eventName.trim() || !venue.trim() || !country.trim() || !eventDate || !reason.trim()) {
      setStatus({
        loading: false,
        error: 'Fill in the event, venue, country, date, and why you want to go.',
        submitted: false
      });
      return;
    }
    setStatus({ loading: true, error: '', submitted: false });

    try {
      const res = await fetch(`${API_BASE}/requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, eventName, venue, country, eventDate, reason })
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus({ loading: false, error: data.message || 'Could not send your request.', submitted: false });
        return;
      }

      setStatus({ loading: false, error: '', submitted: true });
    } catch (err) {
      setStatus({ loading: false, error: 'Could not reach the server.', submitted: false });
    }
  }

  if (status.submitted) {
    return (
      <div className="request-page">
        <div className="request-card">
          <h1>Request sent</h1>
          <p className="request-sub">
            Thanks, {username}. Your request for <strong>{eventName}</strong> is in. If it's a
            fit, you'll hear back directly — there's nothing else to do in the meantime.
          </p>
          <p className="request-sub">
            If approved, we buy the ticket itself and issue it in your name — never cash, and
            it isn't transferable to anyone else.
          </p>
          <button className="request-back" onClick={onBackHome}>
            Back to homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="request-page">
      <div className="request-card">
        <h1>Tell us about the event</h1>
        <p className="request-sub">
          Logged in as <strong>{username}</strong>. Give us the details and we'll take it from here.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <label className="request-field">
            <span>Event name</span>
            <input
              type="text"
              placeholder="e.g. Local jazz quartet show"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
            />
          </label>

          <label className="request-field">
            <span>Venue</span>
            <input
              type="text"
              placeholder="e.g. Madison Square Garden"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
            />
          </label>

          <div className="request-row">
            <label className="request-field">
              <span>Country</span>
              <input
                type="text"
                placeholder="e.g. United States"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              />
            </label>

            <label className="request-field">
              <span>Date</span>
              <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
            </label>
          </div>

          <label className="request-field">
            <span>Why do you want to attend this event?</span>
            <textarea
              placeholder="This is what we use to decide who's the best fit for a limited number of tickets — be as specific as you'd like."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={4}
            />
          </label>

          {status.error && <p className="request-error">{status.error}</p>}

          <button type="submit" className="request-submit" disabled={status.loading}>
            {status.loading ? 'Sending…' : 'Send request'}
          </button>
        </form>

        <button className="request-back request-back--text" onClick={onBackHome}>
          Back to homepage
        </button>
      </div>
    </div>
  );
}

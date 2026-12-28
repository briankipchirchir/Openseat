import { useState } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

export default function HomePage({ onStartRequest }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="home">
      <header className="home-nav">
        <span className="home-logo">OpenSeat</span>
        <nav className="home-nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>
        <button
          className="home-menu-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <button className="home-nav-cta" onClick={onStartRequest}>
          Request a ticket
        </button>
      </header>

      {menuOpen && (
        <div className="home-mobile-menu">
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
            How it works
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </div>
      )}

      <main>
        <section className="home-hero">
          <h1>
            Someone, somewhere,
            <br />
            wants you at the show.
          </h1>
          <p className="home-hero-sub">
            In short: OpenSeat buys people tickets to events — concerts, matches, shows — purely
            to make their day better. It's funded personally by one person, with no sponsors and
            no affiliation with the artists, venues, or organizers putting on the event.
          </p>
          <p className="home-hero-caveat">
            Sending a request doesn't guarantee a ticket — only some requests can be funded.
          </p>
          <div className="home-hero-actions">
            <button className="home-cta-primary" onClick={onStartRequest}>
              Request a sponsored ticket
            </button>
            <a href="#how-it-works" className="home-cta-secondary">
              See how it works
            </a>
          </div>

          <ul className="home-chip-row">
            <li>Concerts</li>
            <li>Football matches</li>
            <li>Theatre</li>
            <li>Festivals</li>
            <li>Local shows</li>
          </ul>
        </section>

        <div className="perforation" aria-hidden="true" />

        <section className="home-mission" id="about">
          <h2>Why this exists</h2>
          <p>
            Most people never get asked what would make them happy. OpenSeat is a small,
            personally funded effort to change that for a few people at a time — covering
            the cost of a ticket to a show, a match, or a performance in your own country,
            so saying yes is the easy part.
          </p>
        </section>

        <div className="perforation" aria-hidden="true" />

        <section className="home-examples">
          <h2>The kind of thing people ask about</h2>
          <p className="home-examples-sub">
            A few examples of the kind of request that fits — not a record of actual tickets funded.
          </p>
          <div className="home-stub-row">
            <article className="home-stub">
              <span className="home-stub-kind">Concert</span>
              <h3>Afrobeats night</h3>
              <p>Lagos, Nigeria</p>
            </article>
            <article className="home-stub">
              <span className="home-stub-kind">Sport</span>
              <h3>League match</h3>
              <p>Manchester, UK</p>
            </article>
            <article className="home-stub">
              <span className="home-stub-kind">Festival</span>
              <h3>Community festival</h3>
              <p>São Paulo, Brazil</p>
            </article>
          </div>
        </section>

        <div className="perforation" aria-hidden="true" />

        <section className="home-steps" id="how-it-works">
          <h2>How it works</h2>
          <ol className="home-steps-list">
            <li>
              <span className="home-step-index">1</span>
              <div>
                <h3>Tell us the event</h3>
                <p>The event, venue, country, and date — whatever you've got your eye on.</p>
              </div>
            </li>
            <li>
              <span className="home-step-index">2</span>
              <div>
                <h3>Log in to confirm it's really you</h3>
                <p>A quick account check, nothing more. One request per person.</p>
              </div>
            </li>
            <li>
              <span className="home-step-index">3</span>
              <div>
                <h3>We review, and let you know</h3>
                <p>
                  If it's a fit, we buy the ticket directly in your name — never cash, and it's
                  yours alone to use.
                </p>
              </div>
            </li>
          </ol>
          <p className="home-steps-caveat">
            Not every request can be funded — sending one is the start of a conversation, not a promise.
          </p>
        </section>

        <div className="perforation" aria-hidden="true" />

        <section className="home-note">
          <p>
            "I don't have a grand plan here — just the means to pick up the cost of a ticket now
            and then, for people who'd genuinely enjoy the event but wouldn't otherwise go. If
            that's you, I'd like to hear about it."
          </p>
          <span>— the person behind OpenSeat</span>
        </section>

        <div className="perforation" aria-hidden="true" />

        <section className="home-faq">
          <h2>Before you ask</h2>
          <details>
            <summary>Is this actually free?</summary>
            <p>
              Yes. If a request is approved, the ticket itself gets paid for directly. No fees,
              no card details to enter upfront, nothing to unlock later.
            </p>
          </details>
          <details>
            <summary>Who can apply?</summary>
            <p>
              Anyone, for an event happening in their own country. There's no quota tied to a
              specific country, genre, or type of event.
            </p>
          </details>
          <details>
            <summary>How do you decide who gets picked?</summary>
            <p>
              There's no formula — requests are read and reviewed by hand, a few at a time, by
              one person doing this independently.
            </p>
          </details>
          <details>
            <summary>Is this linked to the event, artist, or venue?</summary>
            <p>Not at all. See "Independent, and not affiliated with anyone" just below.</p>
          </details>
          <details>
            <summary>Do I get cash, or the ticket itself?</summary>
            <p>
              The ticket itself — never cash. An approved request gets the ticket bought and
              issued directly in your name, and it isn't transferable to anyone else. It's meant
              for the person who asked for it to actually go.
            </p>
          </details>
        </section>

        <div className="perforation" aria-hidden="true" />

        <section className="home-disclaimer">
          <h2>Independent, and not affiliated with anyone</h2>
          <p>
            OpenSeat isn't run by, endorsed by, or connected to any artist, team, venue,
            promoter, or ticketing company. It's funded personally and operates independently
            of the events it helps people attend. Think of it as a private act of goodwill,
            not a partnership.
          </p>
          <p className="home-disclaimer-privacy">
            Your request is reviewed privately and isn't shared with anyone else.
          </p>
          <p className="home-disclaimer-privacy">
            If approved, the ticket is issued in your name only and isn't transferable to
            anyone else.
          </p>
        </section>

        <section className="home-final-cta">
          <h2>Got an event in mind?</h2>
          <button className="home-cta-primary" onClick={onStartRequest}>
            Request a sponsored ticket
          </button>
        </section>
      </main>

      <footer className="home-footer">
        <Link to="/admin" className="home-footer-link">
          OpenSeat — funded by one person, for anyone.
        </Link>
      </footer>
    </div>
  );
}


import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

/* =========================
   ARTIST INFORMATION
========================= */

const artist = {
  name: 'toxi',
  email: 'alterating@proton.me',
  spotify:
    'https://open.spotify.com/artist/3WQMmEo6fDylX4cQOTsQVb?si=GWteyLylR4WAjB7Axqrn3Q&utm_source=copy-link'
};

/* =========================
   RELEASES
========================= */

const releases = [
  {
    number: '01',
    title: 'LATEST RELEASE',
    subtitle: 'MOST RECENT',
    url: ''
  },
  {
    number: '02',
    title: 'PREVIOUS RELEASE',
    subtitle: 'PREVIOUSLY RELEASED',
    url: ''
  }
];

/* =========================
   SNOWFALL
========================= */

function Snowflake() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="snowflake-svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 1.5v21" />
      <path d="M2.9 6.75l18.2 10.5" />
      <path d="M2.9 17.25l18.2-10.5" />

      <path d="M12 1.5l-2 2" />
      <path d="M12 1.5l2 2" />
      <path d="M12 22.5l-2-2" />
      <path d="M12 22.5l2-2" />

      <path d="M2.9 6.75l2.8.1" />
      <path d="M2.9 6.75l1-2.5" />
      <path d="M21.1 17.25l-2.8-.1" />
      <path d="M21.1 17.25l-1 2.5" />

      <path d="M2.9 17.25l2.8-.1" />
      <path d="M2.9 17.25l1 2.5" />
      <path d="M21.1 6.75l-2.8.1" />
      <path d="M21.1 6.75l-1-2.5" />
    </svg>
  );
}

function Snowfall() {
  const flakes = Array.from({ length: 45 }, (_, i) => i);

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake) => {
        const size = 7 + (flake % 9) * 1.4;

        return (
          <span
            className="snow-particle"
            key={flake}
            style={{
              left: `${(flake * 37) % 100}%`,
              width: `${size}px`,
              height: `${size}px`,
              animationDuration: `${10 + (flake % 12)}s`,
              animationDelay: `${-(flake % 19)}s`,
              opacity: 0.35 + (flake % 6) * 0.1,
              '--drift': `${(flake % 2 === 0 ? 1 : -1) * (12 + flake % 25)}px`
            }}
          >
            <Snowflake />
          </span>
        );
      })}
    </div>
  );
}

/* =========================
   SPOTIFY ICON
========================= */

function SpotifyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="23"
      height="23"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.5 17.3a.75.75 0 0 1-1.03.25c-2.83-1.73-6.39-2.12-10.58-1.16a.75.75 0 1 1-.34-1.46c4.59-1.05 8.53-.6 11.7 1.34a.75.75 0 0 1 .25 1.03zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.24-1.99-8.19-2.56-12.03-1.4a.94.94 0 1 1-.54-1.8c4.38-1.33 9.83-.69 13.55 1.6.44.27.58.85.31 1.29zm.13-3.4C15.21 8.33 8.8 8.12 5.1 9.24a1.13 1.13 0 1 1-.66-2.16c4.25-1.29 11.3-1.04 15.76 1.61a1.13 1.13 0 0 1-1.1 1.97z" />
    </svg>
  );
}

/* =========================
   RELEASES
========================= */

function Releases() {
  return (
    <section className="releases">
      <h2 className="section-title">
        Discography
      </h2>

      <div className="release-list">
        {releases.map((release) => (
          <a
            className="release"
            href={release.url || artist.spotify}
            target="_blank"
            rel="noopener noreferrer"
            key={release.number}
          >
            <span className="release-number">
              {release.number}
            </span>

            <div className="release-info">
              <h3>{release.title}</h3>
              <span>{release.subtitle}</span>
            </div>

            <span className="release-arrow">
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* =========================
   ARTIST PAGE
========================= */

function ArtistPage() {
  return (
    <div className="app">
      <Snowfall />

      <main id="top" className="main-content">

        <header className="header">
          <a href="#top" className="header-logo">
            toxi<span>.</span>
          </a>
        </header>

        <section className="hero">
          <h1>
            toxi<span>.</span>
          </h1>

          <div className="hero-divider" />

          <a
            className="spotify-button"
            href={artist.spotify}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Listen to toxi on Spotify"
          >
            <SpotifyIcon />
            <span>Listen on Spotify</span>
          </a>
        </section>

        <Releases />

        <section className="contact">
          <h2 className="section-title">
            Contact
          </h2>

          <a
            href={`mailto:${artist.email}`}
            className="email-link"
          >
            {artist.email}
          </a>
        </section>

        <footer className="footer">
          <span>toxi © 2026</span>

          <a
            href={artist.spotify}
            target="_blank"
            rel="noopener noreferrer"
          >
            Spotify
          </a>
        </footer>

      </main>
    </div>
  );
}

/* =========================
   START APPLICATION
========================= */

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ArtistPage />
  </React.StrictMode>
);

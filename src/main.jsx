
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
   LATEST RELEASES

   Replace the titles and URLs
   with your two latest Spotify
   track links.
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

function Snowfall() {
  const snowflakes = Array.from(
    { length: 55 },
    (_, i) => i
  );

  return (
    <div
      className="snowfall"
      aria-hidden="true"
    >
      {snowflakes.map((flake) => (
        <span
          className="snowflake"
          key={flake}
          style={{
            left: `${(flake * 37) % 100}%`,
            animationDuration: `${8 + (flake % 9)}s`,
            animationDelay: `${-(flake % 15)}s`,
            opacity: 0.3 + (flake % 6) * 0.1,
            fontSize: `${4 + (flake % 5)}px`
          }}
        >
          ❄
        </span>
      ))}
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
      width="21"
      height="21"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.5 17.3a.75.75 0 0 1-1.03.25c-2.83-1.73-6.39-2.12-10.58-1.16a.75.75 0 1 1-.34-1.46c4.59-1.05 8.53-.6 11.7 1.34a.75.75 0 0 1 .25 1.03zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.24-1.99-8.19-2.56-12.03-1.4a.94.94 0 1 1-.54-1.8c4.38-1.33 9.83-.69 13.55 1.6.44.27.58.85.31 1.29zm.13-3.4C15.21 8.33 8.8 8.12 5.1 9.24a1.13 1.13 0 1 1-.66-2.16c4.25-1.29 11.3-1.04 15.76 1.61a1.13 1.13 0 0 1-1.1 1.97z" />
    </svg>
  );
}

/* =========================
   RELEASE BUTTONS
========================= */

function Releases() {
  return (
    <section className="releases">

      <div className="section-heading">
        <span>DISCOGRAPHY</span>
        <span>SELECT A RELEASE</span>
      </div>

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

              <h2>
                {release.title}
              </h2>

              <span>
                {release.subtitle}
              </span>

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
   MAIN ARTIST PAGE
========================= */

function ArtistPage() {
  return (
    <div className="app">

      <Snowfall />

      <header className="header">

        <a
          href="#top"
          className="header-logo"
        >
          toxi<span>.</span>
        </a>

        <span className="header-label">
          INDEPENDENT ARTIST
        </span>

      </header>

      <main id="top">

        {/* ARTIST HERO */}

        <section className="hero">

          <div className="artist-label">
            <span className="status-dot" />
            AVAILABLE ON SPOTIFY
          </div>

          <h1>
            toxi<span>.</span>
          </h1>

          <p className="hero-description">
            OFFICIAL ARTIST PAGE
          </p>

          <div className="hero-divider" />

          <a
            className="spotify-button"
            href={artist.spotify}
            target="_blank"
            rel="noopener noreferrer"
          >

            <SpotifyIcon />

            <span>
              LISTEN ON SPOTIFY
            </span>

            <span className="button-arrow">
              ↗
            </span>

          </a>

        </section>

        {/* LATEST RELEASES */}

        <Releases />

        {/* CONTACT */}

        <section className="contact">

          <div className="section-heading">
            <span>CONTACT</span>
            <span>GET IN TOUCH</span>
          </div>

          <a
            href={`mailto:${artist.email}`}
            className="email-link"
          >
            {artist.email}

            <span>↗</span>
          </a>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <span>
          toxi © 2026
        </span>

        <a
          href={artist.spotify}
          target="_blank"
          rel="noopener noreferrer"
        >
          SPOTIFY ↗
        </a>

      </footer>

    </div>
  );
}

/* =========================
   START APPLICATION
========================= */

createRoot(
  document.getElementById('root')
).render(
  <React.StrictMode>
    <ArtistPage />
  </React.StrictMode>
);

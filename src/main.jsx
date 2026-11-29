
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

function Snowfall() {
  const particles = Array.from({ length: 65 }, (_, i) => i);

  return (
    <div className="snowfall" aria-hidden="true">
      {particles.map((particle) => {
        const size = 2 + (particle % 5);

        return (
          <span
            className="snow-particle"
            key={particle}
            style={{
              left: `${(particle * 37) % 100}%`,
              width: `${size}px`,
              height: `${size}px`,
              animationDuration: `${9 + (particle % 12)}s`,
              animationDelay: `${-(particle % 18)}s`,
              opacity: 0.35 + (particle % 6) * 0.1,
              '--drift': `${(particle % 2 === 0 ? 1 : -1) * (10 + particle % 25)}px`
            }}
          />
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
      width="20"
      height="20"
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
      <div className="section-heading">
        <span>DISCOGRAPHY</span>
        <span>02 ENTRIES</span>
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
              <h2>{release.title}</h2>
              <span>{release.subtitle}</span>
            </div>

            <span className="release-link">
              OPEN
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

      <div className="page-wrapper">

        {/* HEADER */}

        <header className="header">
          <a href="#top" className="header-logo">
            TOXI<span>.</span>
          </a>

          <div className="header-label">
            OFFICIAL ARTIST PROFILE
          </div>
        </header>

        <main id="top">

          {/* RETRO TICKER */}

          <div className="ticker">
            <div className="ticker-track">
              <span>
                WELCOME TO THE OFFICIAL TOXI PAGE
                {'  *  '}
                INDEPENDENT MUSIC
                {'  *  '}
                LISTEN ON SPOTIFY
                {'  *  '}
                WELCOME TO THE OFFICIAL TOXI PAGE
                {'  *  '}
                INDEPENDENT MUSIC
                {'  *  '}
              </span>
            </div>
          </div>

          {/* ARTIST PROFILE */}

          <section className="hero">

            <div className="profile-top">
              <span>PROFILE</span>
              <span>EST. 2026</span>
            </div>

            <div className="artist-label">
              <span className="status-dot" />
              INDEPENDENT ARTIST
            </div>

            <h1>
              <span className="name-highlight">
                toxi
              </span>
              <span className="name-period">.</span>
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

              <span>LISTEN ON SPOTIFY</span>

              <span className="button-arrow">OPEN</span>
            </a>

            <div className="profile-caption">
              THANK YOU FOR VISITING
            </div>

          </section>

          {/* RELEASES */}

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
            </a>

          </section>

          {/* PROFILE FOOTER */}

          <div className="profile-footer">
            <span>END OF PROFILE</span>
            <span>TOXI // 2026</span>
          </div>

        </main>

        {/* FOOTER */}

        <footer className="footer">
          <span>TOXI © 2026</span>

          <a
            href={artist.spotify}
            target="_blank"
            rel="noopener noreferrer"
          >
            SPOTIFY
          </a>

          <a href={`mailto:${artist.email}`}>
            EMAIL
          </a>
        </footer>

      </div>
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

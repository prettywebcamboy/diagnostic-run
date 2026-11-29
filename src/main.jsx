
import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const artist = {
  name: 'toxi',
  email: 'alterating@proton.me',
  spotify:
    'https://open.spotify.com/artist/3WQMmEo6fDylX4cQOTsQVb?si=GWteyLylR4WAjB7Axqrn3Q&utm_source=copy-link',
};

const releases = [
  {
    title: 'LATEST RELEASE',
    subtitle: 'MOST RECENT',
    url: 'https://open.spotify.com/track/5Rpx3fq86W3REbHsgGyKQj?si=rxspi-51TLSUw9H6wPWwbQ&utm_source=copy-link',
  },
  {
    title: 'PREVIOUS RELEASE',
    subtitle: 'PREVIOUSLY RELEASED',
    url: 'https://open.spotify.com/track/03yjq1g5Mwh3HpiNWkUmdd?si=BhlLwHZDSMi-cUKX_k0xzg&utm_source=copy-link',
  },
];

function Snowflake() {
  return (
    <svg
      className="snowflake-svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M12 2v20M3.34 7l17.32 10M3.34 17L20.66 7" />
        <path d="M12 2l-2 2m2-2l2 2M12 22l-2-2m2 2l2-2" />
        <path d="M3.34 7l2.7.2m-2.7-.2l.7 2.6M20.66 17l-2.7-.2m2.7.2l-.7-2.6" />
        <path d="M3.34 17l.7-2.6m-.7 2.6l2.7-.2M20.66 7l-.7 2.6m.7-2.6l-2.7.2" />
      </g>
    </svg>
  );
}

function Snowfall() {
  const flakes = Array.from({ length: 45 }, (_, i) => ({
    id: i,
    left: `${(i * 37.7) % 100}%`,
    size: 9 + ((i * 13) % 15),
    duration: 9 + ((i * 7) % 15),
    delay: -((i * 3) % 20),
    opacity: 0.25 + ((i * 11) % 65) / 100,
    drift: `${((i * 17) % 100) - 50}px`,
  }));

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          className="snow-particle"
          key={flake.id}
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            opacity: flake.opacity,
            '--drift': flake.drift,
          }}
        >
          <Snowflake />
        </span>
      ))}
    </div>
  );
}

function SpotifyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="spotify-icon"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.504 17.308a.75.75 0 0 1-1.032.248c-2.826-1.727-6.385-2.117-10.58-1.16a.75.75 0 1 1-.334-1.463c4.59-1.048 8.528-.598 11.698 1.343a.75.75 0 0 1 .248 1.032zm1.472-3.274a.94.94 0 0 1-1.292.31c-3.235-1.989-8.168-2.564-11.994-1.403a.94.94 0 1 1-.546-1.799c4.37-1.325 9.8-.683 13.522 1.6a.94.94 0 0 1 .31 1.292zm.126-3.409c-3.88-2.305-10.284-2.517-13.995-1.39a1.13 1.13 0 1 1-.656-2.162c4.26-1.293 11.342-1.043 15.81 1.61a1.13 1.13 0 0 1-1.159 1.942z"
      />
    </svg>
  );
}

function Releases() {
  return (
    <section className="releases" id="releases">
      <h2 className="section-title">Discography</h2>

      <div className="release-list">
        {releases.map((release) => (
          <a
            className="release-link"
            href={release.url || artist.spotify}
            target="_blank"
            rel="noopener noreferrer"
            key={release.title}
          >
            <span className="release-title">{release.title}</span>
            <span className="release-subtitle">
              {release.subtitle}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function ArtistPage() {
  return (
    <div className="app">
      <Snowfall />

      <main className="main-content" id="top">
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
          >
            <SpotifyIcon />
            <span>Spotify</span>
          </a>
        </section>

        <Releases />

        <section className="contact" id="contact">
          <h2 className="section-title">Contact</h2>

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

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ArtistPage />
  </React.StrictMode>
);

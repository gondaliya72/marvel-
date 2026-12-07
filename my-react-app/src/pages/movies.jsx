import React, { useState, useEffect } from "react";
import {
  MARVEL_MOVIES,
  OTHER_MOVIES,
  SPOTIFY_TRACKS,
  APPLE_TRACKS,
} from "../data/marvelData";

const HERO_SLIDES = [
  {
    image:
      "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
    title: "AVENGERS",
    subtitle: "DOOMSDAY",
    description: "Get your tickets for 'Avengers: Doomsday' now.",
    button1: "GET TICKETS NOW",
    button2: "WATCH D23 SPECIAL LOOK",
  },
  {
    image:
      "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
    title: "COUNTDOWN",
    subtitle: "TO DOOMSDAY",
    description: "Listen to the official Avengers: Doomsday podcast.",
    button1: "LISTEN NOW",
    button2: "EXPLORE MORE",
  },
  {
    image: "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    title: "MARVEL",
    subtitle: "STUDIOS",
    description: "Discover more from Marvel Studios.",
    button1: "EXPLORE NOW",
    button2: "DISCOVER MORE",
  },
];

const FEATURED_MOVIES = [
  {
    image: "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp",
    alt: "Avengers Doomsday",
    title: "Avengers: Doomsday",
    release: "DEC 18, 2026",
  },
  {
    image:
      "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
    alt: "Spider-Man Brand New Day",
    title: "Spider-Man: Brand New Day",
    release: "2026",
  },
  {
    image:
      "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
    alt: "The Fantastic Four",
    title: "The Fantastic Four: First Steps",
    release: "2025",
  },
  {
    image: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    alt: "Thunderbolts",
    title: "Thunderbolts*",
    release: "2025",
  },
  {
    image:
      "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
    alt: "Captain America",
    title: "Captain America: Brave New World",
    release: "2025",
  },
  {
    image:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    alt: "Deadpool and Wolverine",
    title: "Deadpool & Wolverine",
    release: "2024",
  },
];

const NEWS_PAGES = {
  1: [
    {
      image:
        "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
      category: "MOVIES",
      title: "Watch the Final 'Avengers: Doomsday' Trailer",
      url: "https://www.marvel.com/movies",
    },
    {
      image:
        "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
      category: "COMICS",
      title: "November 18's New Marvel Comics: The Full List",
      url: "https://www.marvel.com/comics",
    },
    {
      image:
        "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
      category: "MOVIES",
      title:
        "Countdown to 'Avengers: Doomsday' with Marvel Movies and Shows on Disney+",
      url: "https://www.marvel.com/movies",
    },
    {
      image: "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
      category: "MOVIES",
      title: "Everything to Know About 'Avengers: Doomsday'",
      url: "https://www.marvel.com/movies",
    },
  ],
  2: [
    {
      image:
        "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
      category: "MOVIES",
      title: "'Spider-Man: Brand New Day' First Look & Release Details",
      url: "https://www.marvel.com/movies",
    },
    {
      image:
        "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
      category: "MOVIES",
      title:
        "Inside 'The Fantastic Four: First Steps' Retro-Futuristic World",
      url: "https://www.marvel.com/movies",
    },
    {
      image: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
      category: "MOVIES",
      title: "Meet the Team Behind 'Thunderbolts*'",
      url: "https://www.marvel.com/movies",
    },
    {
      image:
        "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
      category: "MOVIES",
      title: "Sam Wilson Takes Flight in 'Captain America: Brave New World'",
      url: "https://www.marvel.com/movies",
    },
  ],
  3: [
    {
      image:
        "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
      category: "MOVIES",
      title: "'Deadpool & Wolverine' Now Streaming on Disney+",
      url: "https://www.marvel.com/movies",
    },
    {
      image: "https://cdn.marvel.com/content/1x/blackpanther3_lob_crd_01.webp",
      category: "MOVIES",
      title: "Black Panther 3 Announced for December 2028",
      url: "https://www.marvel.com/movies",
    },
    {
      image:
        "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
      category: "MOVIES",
      title: "Tickets Now On Sale for 'Avengers: Doomsday'",
      url: "https://www.marvel.com/movies",
    },
    {
      image:
        "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
      category: "PODCASTS",
      title: "Listen to the Official Avengers: Doomsday Podcast",
      url: "https://www.marvel.com/movies",
    },
  ],
};

const MoviesPage = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [newsPage, setNewsPage] = useState(1);
  const [showAllMovies, setShowAllMovies] = useState(false);
  const [activeSpotifyTrack, setActiveSpotifyTrack] = useState(1);
  const [activeAppleTrack, setActiveAppleTrack] = useState(0);

  const pageNumbers = [1, 2, 3, 4, 5];
  const activeNews =
    NEWS_PAGES[newsPage] || NEWS_PAGES[((newsPage - 1) % 3) + 1];

  const visibleMarvelMovies = showAllMovies
    ? MARVEL_MOVIES
    : MARVEL_MOVIES.slice(0, 24);

  const handleNextNewsPage = () => {
    setNewsPage((prev) => (prev >= 325 ? 1 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = HERO_SLIDES[currentImage];

  return (
    <>
      {/* Hero Slider */}
      <section className="hero">
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.image}
            src={slide.image}
            alt={slide.title}
            className={`hero-image ${currentImage === index ? "active" : ""}`}
          />
        ))}

        {/* Content changes with the background */}
        <div className="hero-content" key={currentImage}>
          <div className="hero-logo">
            <span className="marvel-label">
              <span>MARVEL</span> STUDIOS
            </span>

            <div className="avengers-word">{currentSlide.title}</div>

            <div className="doomsday-word">{currentSlide.subtitle}</div>
          </div>

          <p className="hero-description">{currentSlide.description}</p>

          <div className="hero-buttons">
            <a href="#movies" className="hero-btn">
              {currentSlide.button1}
            </a>

            <a
              href="#movies"
              className="hero-btn"
            >
              {currentSlide.button2}
            </a>
          </div>
        </div>
      </section>

      {/* Featured Movies */}
      <div className="div1" id="movies">
        {FEATURED_MOVIES.map((movie) => (
          <div className="div2" key={movie.title}>
            <img className="img1 im" src={movie.image} alt={movie.alt} />
            <h2 className="h2">{movie.title}</h2>
            <p className="p1">{movie.release}</p>
          </div>
        ))}
      </div>

      {/* Disney+ Banner */}
      <section className="div3" aria-label="Disney Plus Marvel Streaming">
        <img
          className="img2"
          src="https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp"
          alt="Marvel Universe on Disney Plus"
        />
        <div className="disney-overlay" aria-hidden="true" />
        <div className="disney-content">
          <div className="disney-logo">
            <svg
              viewBox="0 0 210 96"
              className="disney-svg"
              role="img"
              aria-label="Disney+"
            >
              <defs>
                <linearGradient
                  id="disneyArcGrad"
                  x1="0%"
                  y1="50%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#0063e5" stopOpacity="0" />
                  <stop offset="45%" stopColor="#0a84ff" />
                  <stop offset="100%" stopColor="#4de1ff" />
                </linearGradient>
              </defs>
              <path
                d="M 42 38 C 70 6, 138 4, 166 40"
                fill="none"
                stroke="url(#disneyArcGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <text
                x="14"
                y="72"
                fill="#ffffff"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontSize="40"
                fontWeight="700"
                letterSpacing="0.5"
              >
                Disney
              </text>
              <path
                d="M 164 48 V 72 M 152 60 H 176"
                stroke="#ffffff"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h2 className="disney-title">A UNIVERSE OF SUPER HEROES</h2>
          <p className="disney-subtitle">
            All Your Favorite Stories and More. Start Streaming Now.
          </p>

          <a
            href="https://www.disneyplus.com/brand/marvel"
            className="disney-btn"
            target="_blank"
            rel="noreferrer"
          >
            STREAM NOW
          </a>
        </div>
      </section>

      <div className="banner-social-row" aria-label="Marvel Social Links">
        <a
          href="https://www.facebook.com/Marvel"
          target="_blank"
          rel="noreferrer"
          aria-label="Marvel on Facebook"
          className="banner-social-link"
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2a10 10 0 0 0-1.56 19.88v-7h-2.54v-2.88h2.54v-2.2c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.77l-.44 2.88h-2.33v7A10 10 0 0 0 12 2z" />
          </svg>
        </a>
        <a
          href="https://x.com/Marvel"
          target="_blank"
          rel="noreferrer"
          aria-label="Marvel on X"
          className="banner-social-link"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
        <a
          href="https://www.instagram.com/marvel"
          target="_blank"
          rel="noreferrer"
          aria-label="Marvel on Instagram"
          className="banner-social-link"
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle
              cx="17.5"
              cy="6.5"
              r="1"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </a>
      </div>

      {/* Latest News */}
      <section
        id="latest-news"
        className="div4"
        aria-label="Latest Movies News"
      >
        <h3>LATEST MOVIES NEWS</h3>
      </section>

      <section className="div5">
        <div className="news-grid">
          {activeNews.map((item) => (
            <a
              key={item.title}
              href="#latest-news"
              className="news-card"
              onClick={(e) => e.preventDefault()}
            >
              <div className="news-thumb-wrap">
                <img
                  src={item.image}
                  alt={item.title}
                  className="news-thumb"
                />
              </div>
              <p className="news-category">{item.category}</p>
              <h4 className="news-title">{item.title}</h4>
            </a>
          ))}
        </div>

        <nav className="news-pagination" aria-label="News pagination">
          {pageNumbers.map((page) => (
            <button
              key={page}
              type="button"
              className={`news-page-btn ${newsPage === page ? "active" : ""}`}
              onClick={() => setNewsPage(page)}
              aria-current={newsPage === page ? "page" : undefined}
            >
              {page}
            </button>
          ))}

          <span className="news-ellipsis" aria-hidden="true">
            ...
          </span>

          <button
            type="button"
            className={`news-page-btn ${newsPage === 325 ? "active" : ""}`}
            onClick={() => setNewsPage(325)}
            aria-current={newsPage === 325 ? "page" : undefined}
          >
            325
          </button>

          <button
            type="button"
            className="news-next-btn"
            onClick={handleNextNewsPage}
          >
            NEXT <span aria-hidden="true">&rsaquo;</span>
          </button>
        </nav>
      </section>

      {/* Marvel Movies */}
      <div className="div6">
        <h4>MARVEL MOVIES</h4>
      </div>

      <div className="div7">
        {visibleMarvelMovies.map((movie) => (
          <a
            key={movie.title}
            href="#movies"
            className="div2 marvel-movie-card"
            onClick={(e) => e.preventDefault()}
          >
            <img className="img3 im" src={movie.image} alt={movie.title} />
            <h2 className="h2">{movie.title}</h2>
            <p className="p1">{movie.release}</p>
          </a>
        ))}
      </div>

      <div className="load-more-wrap">
        <button
          type="button"
          className="load-more-btn"
          onClick={() => setShowAllMovies((prev) => !prev)}
        >
          {showAllMovies ? "SHOW LESS" : "LOAD MORE"}
        </button>
      </div>

      {/* Other Movies */}
      <div className="div6">
        <h4>OTHER MOVIES</h4>
      </div>

      <div className="div7">
        {OTHER_MOVIES.map((movie) => (
          <a
            key={movie.title}
            href="#movies"
            className="div2 marvel-movie-card"
            onClick={(e) => e.preventDefault()}
          >
            <img className="img3 im" src={movie.image} alt={movie.title} />
            <h2 className="h2">{movie.title}</h2>
            <p className="p1">{movie.release}</p>
          </a>
        ))}
      </div>

      {/* Marvel Music Playlist */}
      <section className="music-section" aria-label="Marvel Music Playlist">
        <h4 className="music-heading">MARVEL MUSIC PLAYLIST</h4>

        <div className="music-grid">
          {/* Spotify-style Card */}
          <div className="spotify-card">
            <div className="spotify-top-area">
              <div className="spotify-header">
                <div className="spotify-cover">
                  <span className="spotify-cover-marvel">MARVEL</span>
                  <span className="spotify-cover-music">MUSIC</span>
                </div>

                <div className="spotify-meta">
                  <div className="spotify-title-row">
                    <h3>Marvel Music</h3>
                    <svg
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      fill="#ffffff"
                      aria-label="Spotify"
                    >
                      <path d="M12 1.5A10.5 10.5 0 1 0 22.5 12 10.51 10.51 0 0 0 12 1.5zm4.81 15.14a.66.66 0 0 1-.91.22c-2.49-1.52-5.63-1.87-9.32-1.02a.66.66 0 1 1-.3-1.28c4.04-.93 7.51-.53 10.31 1.18a.66.66 0 0 1 .22.9zm1.29-2.87a.82.82 0 0 1-1.13.27c-2.85-1.75-7.2-2.26-10.58-1.24a.82.82 0 1 1-.48-1.57c3.86-1.17 8.65-.6 11.92 1.41a.82.82 0 0 1 .27 1.13zm.11-2.99c-3.42-2.03-9.06-2.22-12.33-1.23a.98.98 0 1 1-.57-1.88c3.75-1.14 9.98-.92 13.92 1.42a.98.98 0 0 1-1.02 1.69z" />
                    </svg>
                  </div>
                  <p className="spotify-sub">
                    <span className="spotify-preview-pill">Preview</span>
                    Marvel Music
                  </p>
                  <a
                    href="https://open.spotify.com"
                    target="_blank"
                    rel="noreferrer"
                    className="spotify-save-link"
                  >
                    <span className="spotify-plus-circle">+</span>
                    Save on Spotify
                  </a>
                </div>
              </div>

              <div className="spotify-controls">
                <span className="spotify-ctrl">&#9198;</span>
                <span className="spotify-ctrl">&#9197;</span>
                <span className="spotify-ctrl">&bull;&bull;&bull;</span>
                <a
                  href="https://open.spotify.com"
                  target="_blank"
                  rel="noreferrer"
                  className="spotify-play-circle"
                  aria-label="Play on Spotify"
                >
                  &#9654;
                </a>
              </div>
            </div>

            <div className="spotify-track-list">
              {SPOTIFY_TRACKS.map((track) => {
                const isActive = activeSpotifyTrack === track.num;
                return (
                  <button
                    key={track.num}
                    type="button"
                    className={`spotify-track-row ${isActive ? "active" : ""}`}
                    onClick={() => setActiveSpotifyTrack(track.num)}
                  >
                    <span className="spotify-track-num">
                      {isActive ? "\u25B6" : track.num}
                    </span>
                    <span className="spotify-track-info">
                      <strong>{track.title}</strong>
                      <small>{track.artist}</small>
                    </span>
                    <span className="spotify-track-dur">{track.duration}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Apple Music-style Card */}
          <div className="apple-card">
            <div className="apple-left-panel">
              <span className="apple-brand">&#63743;music</span>

              <div className="apple-cover-wrap">
                <img
                  src="https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp"
                  alt="Marvel Music Cover"
                  className="apple-cover-img"
                />
                <span className="apple-cover-top-text">MARVEL MUSIC</span>
                <span className="apple-cover-corner">MARVEL</span>
              </div>

              <div className="apple-meta-row">
                <div>
                  <h3 className="apple-title">Marvel Music</h3>
                  <p className="apple-artist">Disney</p>
                </div>
                <span className="apple-more-circle" aria-hidden="true">
                  &bull;&bull;&bull;
                </span>
              </div>

              <a
                href="https://music.apple.com"
                target="_blank"
                rel="noreferrer"
                className="apple-play-btn"
              >
                &#9654; Play
              </a>
              <a
                href="https://music.apple.com"
                target="_blank"
                rel="noreferrer"
                className="apple-view-link"
              >
                View in Apple Music &#8599;
              </a>
            </div>

            <div className="apple-right-panel">
              <div className="apple-signin-row">
                <a
                  href="https://music.apple.com"
                  target="_blank"
                  rel="noreferrer"
                  className="apple-signin-btn"
                >
                  Sign In
                </a>
              </div>

              <div className="apple-track-list">
                {APPLE_TRACKS.map((track, idx) => (
                  <button
                    key={track.title}
                    type="button"
                    className={`apple-track-row ${
                      activeAppleTrack === idx ? "active" : ""
                    } ${idx === APPLE_TRACKS.length - 1 ? "faded" : ""}`}
                    onClick={() => setActiveAppleTrack(idx)}
                  >
                    <img
                      src={track.image}
                      alt={track.title}
                      className="apple-track-thumb"
                    />
                    <span className="apple-track-text">
                      <strong>{track.title}</strong>
                      <small>{track.artist}</small>
                    </span>
                  </button>
                ))}
              </div>

              <p className="apple-privacy-note">
                See how your data is managed...
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MoviesPage;

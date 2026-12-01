
import React, { useState, useEffect } from "react";
import "./App.css";
import AuthModal from "./components/AuthModal";
import SearchPage from "./components/SearchPage";
import NewsPage from "./pages/news";
import ComicsPage from "./pages/comics";
import CharactersPage from "./pages/characters";
import GamesPage from "./pages/games";
import {
  MARVEL_MOVIES,
  OTHER_MOVIES,
  SPOTIFY_TRACKS,
  APPLE_TRACKS,
  NAV_ITEMS,
  NAV_MEGA_MENUS,
} from "./data/marvelData";

const App = () => {
  const slides = [
    {
      image:
        "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
      title: "AVENGERS",
      subtitle: "DOOMSDAY",
      description:
        "Get your tickets for 'Avengers: Doomsday' now.",
      button1: "GET TICKETS NOW",
      button2: "WATCH D23 SPECIAL LOOK",
    },
    {
      image:
        "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
      title: "COUNTDOWN",
      subtitle: "TO DOOMSDAY",
      description:
        "Listen to the official Avengers: Doomsday podcast.",
      button1: "LISTEN NOW",
      button2: "EXPLORE MORE",
    },
    {
      image:
        "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
      title: "MARVEL",
      subtitle: "STUDIOS",
      description:
        "Discover more from Marvel Studios.",
      button1: "EXPLORE NOW",
      button2: "DISCOVER MORE",
    },
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [newsPage, setNewsPage] = useState(1);
  const [authMode, setAuthMode] = useState(null);
  const [signedInEmail, setSignedInEmail] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const [activeNavMenu, setActiveNavMenu] = useState(null);

  const currentMegaMenu = activeNavMenu ? NAV_MEGA_MENUS[activeNavMenu] : null;

  const newsPages = {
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
        image:
          "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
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
        title: "Inside 'The Fantastic Four: First Steps' Retro-Futuristic World",
        url: "https://www.marvel.com/movies",
      },
      {
        image:
          "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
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
        image:
          "https://cdn.marvel.com/content/1x/blackpanther3_lob_crd_01.webp",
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

  const pageNumbers = [1, 2, 3, 4, 5];
  const activeNews = newsPages[newsPage] || newsPages[((newsPage - 1) % 3) + 1];

  const [showAllMovies, setShowAllMovies] = useState(false);
  const [activeSpotifyTrack, setActiveSpotifyTrack] = useState(1);
  const [activeAppleTrack, setActiveAppleTrack] = useState(0);

  const visibleMarvelMovies = showAllMovies
    ? MARVEL_MOVIES
    : MARVEL_MOVIES.slice(0, 24);

  const handleNextNewsPage = () => {
    setNewsPage((prev) => (prev >= 325 ? 1 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = slides[currentImage];

  return (
    <>
      {/* Header */}
      <header className="hello">
        <div className="auth-buttons">
          {signedInEmail ? (
            <>
              <span className="auth-user-email" title={signedInEmail}>
                {signedInEmail}
              </span>
              <button
                type="button"
                className="auth-btn login-btn"
                onClick={() => setSignedInEmail("")}
              >
                LOG OUT
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="auth-btn login-btn"
                onClick={() => setAuthMode("login")}
              >
                LOG IN
              </button>
              <button
                type="button"
                className="auth-btn signup-btn"
                onClick={() => setAuthMode("signup")}
              >
                SIGN UP
              </button>
            </>
          )}
        </div>

        <img
          className="image1"
          src="https://www.marvel.com/assets/svg/marvel-logo.svg"
          alt="Marvel"
          onClick={() => {
            setIsSearchOpen(false);
            setActivePage("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={{ cursor: "pointer" }}
        />

        <div className="header-right">
          <a
            href="https://www.marvel.com/comics"
            target="_blank"
            rel="noreferrer"
            className="comics-promo"
          >
            <svg
              viewBox="0 0 96 62"
              className="comics-burst-svg"
              role="img"
              aria-label="Marvel Comics"
            >
              <polygon
                points="14,18 28,6 42,14 58,2 66,15 84,8 78,24 94,30 80,40 88,54 68,48 56,60 44,48 26,58 24,43 6,46 16,32 4,22"
                fill="#ffffff"
              />
              <rect x="6" y="4" width="38" height="15" fill="#e62429" />
              <text
                x="25"
                y="15"
                textAnchor="middle"
                fill="#ffffff"
                fontFamily="Impact, 'Arial Black', sans-serif"
                fontSize="11"
                fontWeight="900"
              >
                MARVEL
              </text>
              <text
                x="48"
                y="45"
                textAnchor="middle"
                fill="#161616"
                fontFamily="Impact, 'Arial Black', sans-serif"
                fontSize="24"
                fontWeight="900"
                transform="rotate(-9 48 40)"
              >
                COMICS
              </text>
            </svg>

            <div className="comics-promo-text">
              <span className="comics-promo-title">DOWNLOAD THE APP</span>
              <span className="comics-promo-sub">
                Powered by
                <span className="webtoon-badge">
                  <span>WEB</span>
                  <span>TOON</span>
                </span>
              </span>
            </div>
          </a>

          <button
            type="button"
            className={`header-search-btn ${isSearchOpen ? "active" : ""}`}
            aria-label={isSearchOpen ? "Close search" : "Search Marvel"}
            aria-expanded={isSearchOpen}
            onClick={() => setIsSearchOpen((prev) => !prev)}
          >
            <svg
              viewBox="0 0 24 24"
              className="header-search-icon"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
          </button>
        </div>
      </header>

      {/* Navbar */}
      <nav
        className="navbar-wrapper"
        onMouseLeave={() => setActiveNavMenu(null)}
      >
        <div
          className="navebar"
          onClick={() => isSearchOpen && setIsSearchOpen(false)}
        >
          {NAV_ITEMS.map((item) => (
            <h2
              key={item}
              className={`home ${
                activeNavMenu === item ||
                (item === "NEWS" && activePage === "news") ||
                (item === "COMICS" && activePage === "comics") ||
                (item === "CHARACTERS" && activePage === "characters") ||
                (item === "GAMES" && activePage === "games")
                  ? "nav-active"
                  : ""
              }`}
              onMouseEnter={() => setActiveNavMenu(item)}
              onClick={() => {
                if (item === "NEWS") {
                  setActivePage("news");
                  setActiveNavMenu(null);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else if (item === "COMICS") {
                  setActivePage("comics");
                  setActiveNavMenu(null);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else if (item === "CHARACTERS") {
                  setActivePage("characters");
                  setActiveNavMenu(null);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else if (item === "GAMES") {
                  setActivePage("games");
                  setActiveNavMenu(null);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  setActiveNavMenu((prev) => (prev === item ? null : item));
                }
              }}
            >
              {item}
            </h2>
          ))}
        </div>

        {currentMegaMenu && (
          <div
            className="news-megamenu"
            role="region"
            aria-label={currentMegaMenu.heading}
          >
            <div className="megamenu-top-links">
              {currentMegaMenu.topLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}
                  onClick={(e) => {
                    if (link.href === "#latest-news") {
                      e.preventDefault();
                      setActivePage("news");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                    setActiveNavMenu(null);
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <h3 className="megamenu-heading">{currentMegaMenu.heading}</h3>

            <div className="megamenu-grid">
              {currentMegaMenu.cards.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="megamenu-card"
                  onClick={(e) => {
                    if (link.href === "#latest-news") {
                      e.preventDefault();
                      setActivePage("news");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                    setActiveNavMenu(null);
                  }}
                >
                  <div className="megamenu-thumb-wrap">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="megamenu-thumb"
                    />
                  </div>
                  <p className="megamenu-cat">{item.category}</p>
                  <h4 className="megamenu-title">{item.title}</h4>
                </a>
              ))}
            </div>

            <div className="megamenu-search-by">
              <span className="megamenu-search-label">SEARCH BY</span>
              {currentMegaMenu.searchBy.map((cat) => (
                <a
                  key={cat}
                  href={currentMegaMenu.searchUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => {
                    if (link.href === "#latest-news") {
                      e.preventDefault();
                      setActivePage("news");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                    setActiveNavMenu(null);
                  }}
                >
                  {cat}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {isSearchOpen ? (
        <SearchPage onClose={() => setIsSearchOpen(false)} />
      ) : (
        <>
          {activePage === "news" ? (
            <NewsPage />
          ) : activePage === "comics" ? (
            <ComicsPage />
          ) : activePage === "characters" ? (
            <CharactersPage />
          ) : activePage === "games" ? (
            <GamesPage />
          ) : (
            <>
          {/* Hero Slider */}
          <section className="hero">
            {slides.map((slide, index) => (
              <img
                key={slide.image}
                src={slide.image}
                alt={slide.title}
                className={`hero-image ${currentImage === index ? "active" : ""
                  }`}
              />
            ))}

            {/* Content changes with the background */}
            <div className="hero-content" key={currentImage}>
              <div className="hero-logo">
                <span className="marvel-label">
                  <span>MARVEL</span> STUDIOS
                </span>

                <div className="avengers-word">
                  {currentSlide.title}
                </div>

                <div className="doomsday-word">
                  {currentSlide.subtitle}
                </div>
              </div>

              <p className="hero-description">
                {currentSlide.description}
              </p>

              <div className="hero-buttons">
                <a href="#movies" className="hero-btn">
                  {currentSlide.button1}
                </a>

                <a
                  href="https://www.marvel.com"
                  className="hero-btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  {currentSlide.button2}
                </a>
              </div>
            </div>
          </section>

          {/* Movies */}
          <div className="div1" id="movies">
            <div className="div2">
              <img
                className="img1 im"
                src="https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp"
                alt="Avengers Doomsday"
              />
              <h2 className="h2">Avengers: Doomsday</h2>
              <p className="p1">DEC 18, 2026</p>
            </div>

            <div className="div2">
              <img
                className="img1 im"
                src="https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp"
                alt="Spider-Man Brand New Day"
              />
              <h2 className="h2">Spider-Man: Brand New Day</h2>
              <p className="p1">2026</p>
            </div>

            <div className="div2">
              <img
                className="img1 im"
                src="https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp"
                alt="The Fantastic Four"
              />
              <h2 className="h2">The Fantastic Four: First Steps</h2>
              <p className="p1">2025</p>
            </div>

            <div className="div2">
              <img
                className="img1 im"
                src="https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp"
                alt="Thunderbolts"
              />
              <h2 className="h2">Thunderbolts*</h2>
              <p className="p1">2025</p>
            </div>

            <div className="div2">
              <img
                className="img1 im"
                src="https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp"
                alt="Captain America"
              />
              <h2 className="h2">Captain America: Brave New World</h2>
              <p className="p1">2025</p>
            </div>

            <div className="div2">
              <img
                className="img1 im"
                src="https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp"
                alt="Deadpool and Wolverine"
              />
              <h2 className="h2">Deadpool & Wolverine</h2>
              <p className="p1">2024</p>
            </div>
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
                <svg viewBox="0 0 210 96" className="disney-svg" role="img" aria-label="Disney+">
                  <defs>
                    <linearGradient id="disneyArcGrad" x1="0%" y1="50%" x2="100%" y2="0%">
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
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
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
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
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
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>

          {/* Latest News */}
          <section id="latest-news" className="div4" aria-label="Latest Movies News">
            <h3>LATEST MOVIES NEWS</h3>
          </section>

          <section className="div5">
            <div className="news-grid">
              {activeNews.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  className="news-card"
                  target="_blank"
                  rel="noreferrer"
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
                href="https://www.marvel.com/movies"
                className="div2 marvel-movie-card"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  className="img3 im"
                  src={movie.image}
                  alt={movie.title}
                />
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
                href="https://www.marvel.com/movies"
                className="div2 marvel-movie-card"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  className="img3 im"
                  src={movie.image}
                  alt={movie.title}
                />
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
                        className={`apple-track-row ${activeAppleTrack === idx ? "active" : ""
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

          {/* Marvel Comics App Banner */}
          <section className="mu-banner comics-app-banner" aria-label="Marvel Comics App">
            <div className="mu-collage">
              <img
                src="https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp"
                alt="Marvel Comics App"
                className="mu-collage-img"
              />
              <div className="comics-app-badge-overlay">
                <svg
                  viewBox="0 0 96 62"
                  className="comics-app-burst-lg"
                  role="img"
                  aria-label="Marvel Comics"
                >
                  <polygon
                    points="14,18 28,6 42,14 58,2 66,15 84,8 78,24 94,30 80,40 88,54 68,48 56,60 44,48 26,58 24,43 6,46 16,32 4,22"
                    fill="#ffffff"
                  />
                  <rect x="6" y="4" width="38" height="15" fill="#e62429" />
                  <text
                    x="25"
                    y="15"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontFamily="Impact, 'Arial Black', sans-serif"
                    fontSize="11"
                    fontWeight="900"
                  >
                    MARVEL
                  </text>
                  <text
                    x="48"
                    y="45"
                    textAnchor="middle"
                    fill="#161616"
                    fontFamily="Impact, 'Arial Black', sans-serif"
                    fontSize="24"
                    fontWeight="900"
                    transform="rotate(-9 48 40)"
                  >
                    COMICS
                  </text>
                </svg>
                <span className="comics-app-powered">
                  Powered by
                  <span className="webtoon-badge">
                    <span>WEB</span>
                    <span>TOON</span>
                  </span>
                </span>
              </div>
            </div>

            <div className="mu-content">
              <p className="mu-eyebrow">MARVEL COMICS APP</p>
              <h2 className="mu-title">Unlock The Marvel Digital Library</h2>
              <p className="mu-copy">
                Access 35k+ Marvel Digital Comics as soon as 30 days after release.
              </p>
              <a
                href="https://www.marvel.com/comics"
                target="_blank"
                rel="noreferrer"
                className="mu-join-btn"
              >
                LEARN MORE
              </a>
              <p className="mu-disclaimer">
                Clicking &ldquo;Learn More&rdquo; will take you to a WEBTOON operated
                landing page where their terms of use and privacy policy apply.
              </p>
            </div>
          </section>
            </>
          )}

          {/* Marvel Footer */}
          <footer className="marvel-footer">
            <div className="marvel-footer-main">
              <div className="footer-left">
                <div className="footer-m-badge" aria-label="Marvel">
                  M
                </div>

                <div className="footer-links-col">
                  <a href="https://www.marvel.com/corporate/about" target="_blank" rel="noreferrer">
                    ABOUT MARVEL
                  </a>
                  <a href="https://help.marvel.com" target="_blank" rel="noreferrer">
                    HELP/FAQS
                  </a>
                  <a href="https://jobs.disneycareers.com/marvel" target="_blank" rel="noreferrer">
                    CAREERS
                  </a>
                  <a href="https://www.marvel.com/corporate/interns" target="_blank" rel="noreferrer">
                    INTERNSHIPS
                  </a>
                </div>

                <div className="footer-links-col">
                  <a href="https://www.marvel.com/corporate/advertising" target="_blank" rel="noreferrer">
                    ADVERTISING
                  </a>
                  <a href="https://www.disneyplus.com/brand/marvel" target="_blank" rel="noreferrer">
                    DISNEY+
                  </a>
                  <a href="https://www.marvelhq.com" target="_blank" rel="noreferrer">
                    MARVELHQ.COM
                  </a>
                  <a href="https://www.marvel.com/redeem" target="_blank" rel="noreferrer">
                    REDEEM DIGITAL COMICS
                  </a>
                </div>
              </div>

              <a
                href="https://www.marvel.com/comics"
                target="_blank"
                rel="noreferrer"
                className="footer-comics-promo"
              >
                <svg
                  viewBox="0 0 96 62"
                  className="comics-burst-svg"
                  role="img"
                  aria-label="Marvel Comics"
                >
                  <polygon
                    points="14,18 28,6 42,14 58,2 66,15 84,8 78,24 94,30 80,40 88,54 68,48 56,60 44,48 26,58 24,43 6,46 16,32 4,22"
                    fill="#ffffff"
                  />
                  <rect x="6" y="4" width="38" height="15" fill="#e62429" />
                  <text
                    x="25"
                    y="15"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontFamily="Impact, 'Arial Black', sans-serif"
                    fontSize="11"
                    fontWeight="900"
                  >
                    MARVEL
                  </text>
                  <text
                    x="48"
                    y="45"
                    textAnchor="middle"
                    fill="#161616"
                    fontFamily="Impact, 'Arial Black', sans-serif"
                    fontSize="24"
                    fontWeight="900"
                    transform="rotate(-9 48 40)"
                  >
                    COMICS
                  </text>
                </svg>
                <div className="comics-promo-text">
                  <span className="comics-promo-title">DOWNLOAD THE APP</span>
                  <span className="comics-promo-sub">
                    Powered by
                    <span className="webtoon-badge">
                      <span>WEB</span>
                      <span>TOON</span>
                    </span>
                  </span>
                </div>
              </a>

              <div className="footer-social">
                <p className="footer-social-heading">FOLLOW MARVEL</p>
                <div className="footer-social-icons" aria-label="Marvel social links">
                  <a href="https://www.facebook.com/Marvel" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
                  <a href="https://x.com/Marvel" target="_blank" rel="noreferrer" aria-label="X">X</a>
                  <a href="https://www.instagram.com/marvel" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
                  <a href="https://marvelentertainment.tumblr.com" target="_blank" rel="noreferrer" aria-label="Tumblr">t</a>
                  <a href="https://www.youtube.com/marvel" target="_blank" rel="noreferrer" aria-label="YouTube">&#9654;</a>
                  <a href="https://www.pinterest.com/marvelofficial" target="_blank" rel="noreferrer" aria-label="Pinterest">P</a>
                  <a href="https://www.tiktok.com/@marvel" target="_blank" rel="noreferrer" aria-label="TikTok">&#9835;</a>
                </div>
              </div>
            </div>

            <div className="marvel-footer-legal">
              <a href="https://disneytermsofuse.com" target="_blank" rel="noreferrer">Terms of Use</a>
              <a href="https://privacy.thewaltdisneycompany.com" target="_blank" rel="noreferrer">Privacy Policy</a>
              <a href="https://privacy.thewaltdisneycompany.com/en/current-privacy-policy/" target="_blank" rel="noreferrer">
                Addendum to the Global Privacy Policy
              </a>
              <a href="https://preferences-mgr.truste.com" target="_blank" rel="noreferrer">Interest-Based Ads</a>
              <a href="https://www.marvel.com/corporate/license_tou" target="_blank" rel="noreferrer">License Agreement</a>
              <span>&copy;2026 MARVEL</span>
            </div>
          </footer>
        </>
      )}

      {authMode && (
        <AuthModal
          key={authMode}
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onSwitchMode={(nextMode) => setAuthMode(nextMode)}
          onSuccess={(userEmail) => {
            setSignedInEmail(userEmail);
            setAuthMode(null);
          }}
        />
      )}
    </>
  );
};

export default App;

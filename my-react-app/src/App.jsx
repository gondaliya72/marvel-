
import React, { useState, useEffect } from "react";
import "./App.css";
import AuthModal from "./components/AuthModal";
import SearchPage from "./components/SearchPage";
import NewsPage from "./pages/news";
import ComicsPage from "./pages/comics";
import CharactersPage from "./pages/characters";
import GamesPage from "./pages/games";
import MoviesPage from "./pages/movies";
import TvShowsPage from "./pages/tvshows";
import VideosPage from "./pages/videos";
import { NAV_ITEMS, NAV_MEGA_MENUS } from "./data/marvelData";

const App = () => {
  const [authMode, setAuthMode] = useState(null);
  const [signedInEmail, setSignedInEmail] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const [activeNavMenu, setActiveNavMenu] = useState(null);

  const currentMegaMenu = activeNavMenu ? NAV_MEGA_MENUS[activeNavMenu] : null;

  useEffect(() => {
    const handleBlockMarvelExternal = (e) => {
      const anchor = e.target.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (/^https?:\/\/([^/]+\.)?(marvel\.com|marvelhq\.com)/i.test(href)) {
        e.preventDefault();
      }
    };
    document.addEventListener("click", handleBlockMarvelExternal, true);
    return () =>
      document.removeEventListener("click", handleBlockMarvelExternal, true);
  }, []);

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
            href="#comics"
            onClick={(e) => {
              e.preventDefault();
              setIsSearchOpen(false);
              setActivePage("comics");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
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
              className={`home ${activeNavMenu === item ||
                (item === "NEWS" && activePage === "news") ||
                (item === "COMICS" && activePage === "comics") ||
                (item === "CHARACTERS" && activePage === "characters") ||
                (item === "GAMES" && activePage === "games") ||
                (item === "MOVIES" && activePage === "movies") ||
                (item === "TV SHOWS" && activePage === "tvshows") ||
                (item === "VIDEOS" && activePage === "videos")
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
                } else if (item === "MOVIES") {
                  setActivePage("movies");
                  setActiveNavMenu(null);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else if (item === "TV SHOWS") {
                  setActivePage("tvshows");
                  setActiveNavMenu(null);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else if (item === "VIDEOS") {
                  setActivePage("videos");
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
            className={`news-megamenu ${
              currentMegaMenu.isSimpleMore ? "news-megamenu--more" : ""
            }`}
            role="region"
            aria-label={currentMegaMenu.heading}
          >
            {currentMegaMenu.isSimpleMore ? (
              <>
                <div className="more-megamenu-links">
                  {currentMegaMenu.topLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                      onClick={() => setActiveNavMenu(null)}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                <div className="more-megamenu-socials" aria-label="Marvel social links">
                  <a href="https://www.facebook.com/Marvel" target="_blank" rel="noreferrer" aria-label="Facebook">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.19 2.24.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99C18.34 21.13 22 16.99 22 12c0-5.52-4.48-10-10-10z" />
                    </svg>
                  </a>
                  <a href="https://x.com/Marvel" target="_blank" rel="noreferrer" aria-label="X">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a href="https://www.instagram.com/marvel" target="_blank" rel="noreferrer" aria-label="Instagram">
                    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a href="https://marvelentertainment.tumblr.com" target="_blank" rel="noreferrer" aria-label="Tumblr">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                      <path d="M14.56 17.85c-.76 0-1.43-.42-1.43-1.46V11.2h3V8.6h-3V4.5h-2.25c-.12 2.2-1.18 3.65-3.13 4.25v2.45h1.68v5.5c0 2.13 1.46 3.3 3.74 3.3 1.04 0 1.98-.22 2.57-.55l-.55-1.93c-.45.22-.97.33-1.63.33z" />
                    </svg>
                  </a>
                  <a href="https://www.youtube.com/marvel" target="_blank" rel="noreferrer" aria-label="YouTube">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.19 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                    </svg>
                  </a>
                  <a href="https://www.snapchat.com/add/marvel" target="_blank" rel="noreferrer" aria-label="Snapchat">
                    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                      <path d="M12 2.5c-2.75 0-4.7 1.85-4.7 4.75v1.6c-.45.1-.95-.05-1.25-.25-.3-.2-.7-.1-.85.2-.15.3-.05.7.25.85.55.3 1.2.45 1.85.45v.55c-.45 1.15-1.5 2.15-2.85 2.6-.35.1-.55.45-.45.8.08.28.32.45.6.45.25 0 .7.1 1.15.35.25.15.35.45.25.75-.1.3.1.65.45.75.6.15 1.3.3 1.85.65.7.45 1.7.95 3.7.95s3-.5 3.7-.95c.55-.35 1.25-.5 1.85-.65.35-.1.55-.45.45-.75-.1-.3 0-.6.25-.75.45-.25.9-.35 1.15-.35.28 0 .52-.17.6-.45.1-.35-.1-.7-.45-.8-1.35-.45-2.4-1.45-2.85-2.6v-.55c.65 0 1.3-.15 1.85-.45.3-.15.4-.55.25-.85-.15-.3-.55-.4-.85-.2-.3.2-.8.35-1.25.25V7.25C16.7 4.35 14.75 2.5 12 2.5z" />
                    </svg>
                  </a>
                  <a href="https://www.pinterest.com/marvelofficial" target="_blank" rel="noreferrer" aria-label="Pinterest">
                    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.84 3.35-.24 1 .5 1.82 1.49 1.82 1.79 0 3.16-1.89 3.16-4.61 0-2.41-1.73-4.1-4.21-4.1-2.87 0-4.55 2.15-4.55 4.37 0 .87.33 1.8.75 2.3.08.1.09.19.07.29-.08.31-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.3-6.06 6.63-6.06 3.48 0 6.18 2.48 6.18 5.79 0 3.45-2.18 6.23-5.2 6.23-1.02 0-1.97-.53-2.3-1.15l-.63 2.39c-.23.87-.84 1.97-1.25 2.64.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                    </svg>
                  </a>
                  <a href="https://www.twitch.tv/marvel" target="_blank" rel="noreferrer" aria-label="Twitch">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                      <path d="M4.26 2L2.5 5.5v14h5v2.5h2.5l2.5-2.5h4l4.5-4.5V2H4.26zm14.74 12l-2.5 2.5h-4.5l-2.5 2.5v-2.5H6V4h13v10zm-4.5-7h2v5h-2V7zm-4.5 0h2v5h-2V7z" />
                    </svg>
                  </a>
                  <a href="https://www.tiktok.com/@marvel" target="_blank" rel="noreferrer" aria-label="TikTok">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16z" />
                    </svg>
                  </a>
                </div>
              </>
            ) : (
              <>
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
                      onClick={() => setActiveNavMenu(null)}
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
                      onClick={() => setActiveNavMenu(null)}
                    >
                      {cat}
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </nav>

      {isSearchOpen ? (
        <SearchPage
          onClose={() => setIsSearchOpen(false)}
          onNavigate={(page) => {
            setActivePage(page);
            setIsSearchOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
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
          ) : activePage === "tvshows" ? (
            <TvShowsPage />
          ) : activePage === "videos" ? (
            <VideosPage />
          ) : activePage === "movies" ? (
            <MoviesPage />
          ) : (
            <MoviesPage />
          )}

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
                href="#comics"
                onClick={(e) => {
                  e.preventDefault();
                  setIsSearchOpen(false);
                  setActivePage("comics");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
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

          {/* Marvel Footer */}
          <footer className="marvel-footer">
            <div className="marvel-footer-main">
              <div className="footer-left">
                <div className="footer-m-badge" aria-label="Marvel">
                  M
                </div>

                <div className="footer-links-col">
                  <a href="#about" onClick={(e) => e.preventDefault()}>
                    ABOUT MARVEL
                  </a>
                  <a href="#help" onClick={(e) => e.preventDefault()}>
                    HELP/FAQS
                  </a>
                  <a href="https://jobs.disneycareers.com/marvel" target="_blank" rel="noreferrer">
                    CAREERS
                  </a>
                  <a href="#internships" onClick={(e) => e.preventDefault()}>
                    INTERNSHIPS
                  </a>
                </div>

                <div className="footer-links-col">
                  <a href="#advertising" onClick={(e) => e.preventDefault()}>
                    ADVERTISING
                  </a>
                  <a href="https://www.disneyplus.com/brand/marvel" target="_blank" rel="noreferrer">
                    DISNEY+
                  </a>
                  <a href="#marvelhq" onClick={(e) => e.preventDefault()}>
                    MARVELHQ.COM
                  </a>
                  <a href="#redeem" onClick={(e) => e.preventDefault()}>
                    REDEEM DIGITAL COMICS
                  </a>
                </div>
              </div>

              <a
                href="#comics"
                onClick={(e) => {
                  e.preventDefault();
                  setIsSearchOpen(false);
                  setActivePage("comics");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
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

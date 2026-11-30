import React, { useState, useEffect } from "react";

const FILTER_TABS = [
  "ALL",
  "CHARACTERS",
  "GROUPS",
  "COMICS",
  "VIDEOS",
  "ARTICLES",
  "MOVIES",
  "TV",
  "GAMES",
];

const SEARCH_CATALOG = [
  {
    type: "COMICS",
    category: "COMIC SERIES",
    title: "STAN LEE MEETS DR. DOOM (2006)",
    url: "https://www.marvel.com/comics",
  },
  {
    type: "COMICS",
    category: "COMIC SERIES",
    title: "TRUE BELIEVERS: WHAT IF DR. DOOM HAD BECOME A HERO? (2018)",
    url: "https://www.marvel.com/comics",
  },
  {
    type: "COMICS",
    category: "COMIC ISSUE",
    title: "STAN LEE MEETS DR. DOOM (2006) #1",
    url: "https://www.marvel.com/comics",
  },
  {
    type: "ARTICLES",
    category: "LANDING PAGE",
    title: "MU DR. DOOM SELL PAGE 2026 - 50% OFF FIRST MONTH BACK",
    url: "https://www.marvel.com/unlimited",
  },
  {
    type: "MOVIES",
    category: "MOVIE",
    title: "AVENGERS: DOOMSDAY (2026)",
    url: "https://www.marvel.com/movies",
  },
  {
    type: "MOVIES",
    category: "MOVIE",
    title: "AVENGERS: SECRET WARS (2027)",
    url: "https://www.marvel.com/movies",
  },
  {
    type: "MOVIES",
    category: "MOVIE",
    title: "SPIDER-MAN: BRAND NEW DAY (2026)",
    url: "https://www.marvel.com/movies",
  },
  {
    type: "MOVIES",
    category: "MOVIE",
    title: "THE FANTASTIC FOUR: FIRST STEPS (2025)",
    url: "https://www.marvel.com/movies",
  },
  {
    type: "MOVIES",
    category: "MOVIE",
    title: "BLACK PANTHER 3 (2028)",
    url: "https://www.marvel.com/movies",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "DOCTOR DOOM (VICTOR VON DOOM)",
    url: "https://www.marvel.com/characters",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "SPIDER-MAN (PETER PARKER)",
    url: "https://www.marvel.com/characters",
  },
  {
    type: "GROUPS",
    category: "GROUP",
    title: "AVENGERS",
    url: "https://www.marvel.com/characters",
  },
  {
    type: "TV",
    category: "TV SHOW",
    title: "VISIONQUEST",
    url: "https://www.marvel.com/tv-shows",
  },
  {
    type: "GAMES",
    category: "GAME",
    title: "MARVEL RIVALS",
    url: "https://www.marvel.com/games",
  },
  {
    type: "VIDEOS",
    category: "VIDEO",
    title: "BEST OF MARVEL COSPLAY AT NYCC 2026",
    url: "https://www.marvel.com/watch",
  },
];

const DAILY_BUGLE_ITEMS = [
  {
    category: "Movies",
    title: "Watch the Final 'Avengers: Doomsday' Trailer",
    image:
      "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
    url: "https://www.marvel.com/movies",
  },
  {
    category: "Comics",
    title: "WEBTOON and Marvel Announce New Marvel Comics App at New Yor...",
    image:
      "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    url: "https://www.marvel.com/comics",
  },
  {
    category: "Movies",
    title: "Marvel Studios Remembers Patrick Stewart, Our Professor X",
    image:
      "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
    url: "https://www.marvel.com/movies",
  },
  {
    category: "TV Shows",
    title: "'VisionQuest' Creator Terry Matalas Breaks Down That Emotional...",
    image:
      "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
    url: "https://www.marvel.com/tv-shows",
  },
  {
    category: "Comics",
    title: "November 25's New Marvel Comics: The Full List",
    image:
      "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    url: "https://www.marvel.com/comics",
  },
];

const LATEST_VIDEOS = [
  {
    category: "MARVEL LIVE",
    title: "Best of Marvel Cosplay at NYCC 2026",
    duration: "6:42",
    image:
      "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    url: "https://www.marvel.com/watch",
  },
  {
    category: "TRAILERS & EXTRAS",
    title: "Avengers #1 | Official Trailer | Marvel Comics",
    duration: "1:18",
    image:
      "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
    url: "https://www.marvel.com/watch",
  },
  {
    category: "MARVEL LIVE",
    title: "The Cast of Marvel Television's VisionQuest and more! | NYCC 2026",
    duration: "2:09",
    image:
      "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
    url: "https://www.marvel.com/watch",
  },
  {
    category: "MARVEL LIVE",
    title:
      "Everything Announced at the Marvel Television and Marvel Animation Panel | NYCC 2026",
    duration: "1:27",
    image:
      "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
    url: "https://www.marvel.com/watch",
  },
];

const highlightMatch = (text, query) => {
  const tokens = query
    .trim()
    .split(/\s+/)
    .filter((t) => t.length > 1);
  if (tokens.length === 0) return text;

  const escaped = tokens.map((t) =>
    t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  );
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, idx) =>
    regex.test(part) ? (
      <strong key={idx} className="search-match-bold">
        {part}
      </strong>
    ) : (
      part
    ),
  );
};

const SearchPage = ({ onClose }) => {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("ALL");
  const [videoOffset, setVideoOffset] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const trimmed = query.trim().toLowerCase();
  const filteredResults = trimmed
    ? SEARCH_CATALOG.filter((item) => {
        if (activeTab !== "ALL" && item.type !== activeTab) return false;
        const haystack = `${item.category} ${item.title}`.toLowerCase();
        return trimmed
          .split(/\s+/)
          .every(
            (word) =>
              haystack.includes(word) ||
              (word === "dr" && haystack.includes("dr.")),
          );
      }).slice(0, 6)
    : [];

  const orderedVideos = [
    ...LATEST_VIDEOS.slice(videoOffset),
    ...LATEST_VIDEOS.slice(0, videoOffset),
  ];

  return (
    <main className="search-page" aria-label="Search Marvel">
      <div className="search-container">
        <div className="search-input-box">
          <svg
            viewBox="0 0 24 24"
            className="search-input-icon"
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

          <input
            type="text"
            className="search-field"
            placeholder="SEARCH"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            aria-label="Search Marvel"
          />

          {query && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              &times;
            </button>
          )}
        </div>

        <nav className="search-filter-tabs" aria-label="Search categories">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`search-tab-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="search-results-layout">
          <div className="search-main-col">
            {trimmed ? (
              <div
                className="search-suggestions"
                role="region"
                aria-label="Search results"
              >
                {filteredResults.length > 0 ? (
                  filteredResults.map((item, idx) => (
                    <a
                      key={`${item.category}-${item.title}-${idx}`}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="search-suggestion-row"
                    >
                      <span className="search-suggestion-cat">
                        {item.category}
                      </span>
                      <span className="search-suggestion-title">
                        {highlightMatch(item.title, query)}
                      </span>
                    </a>
                  ))
                ) : (
                  <div className="search-no-results">
                    No results found for &ldquo;{query}&rdquo; in {activeTab}.
                  </div>
                )}
              </div>
            ) : null}
          </div>

          <aside className="daily-bugle-box" aria-label="The Daily Bugle">
            <h2 className="daily-bugle-heading">THE DAILY BUGLE</h2>
            <p className="daily-bugle-sub">
              Can&apos;t-miss news and updates from across the Marvel Universe!
            </p>

            <div className="daily-bugle-list">
              {DAILY_BUGLE_ITEMS.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="search-sidebar-card"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="search-sidebar-thumb"
                  />
                  <div className="search-sidebar-info">
                    <span className="search-sidebar-cat">{item.category}</span>
                    <h3 className="search-sidebar-title">{item.title}</h3>
                  </div>
                </a>
              ))}
            </div>
          </aside>
        </div>

        {/* Latest Videos */}
        <section className="latest-videos-section" aria-label="Latest Videos">
          <h2 className="latest-videos-heading">LATEST VIDEOS</h2>

          <div className="latest-videos-wrap">
            <div className="latest-videos-grid">
              {orderedVideos.map((video) => (
                <a
                  key={video.title}
                  href={video.url}
                  target="_blank"
                  rel="noreferrer"
                  className="video-card"
                >
                  <div className="video-thumb-wrap">
                    <img
                      src={video.image}
                      alt={video.title}
                      className="video-thumb"
                    />
                    <span className="video-play-badge" aria-hidden="true">
                      &#9654;
                    </span>
                    <span className="video-duration">{video.duration}</span>
                  </div>
                  <p className="video-category">{video.category}</p>
                  <h3 className="video-title">{video.title}</h3>
                </a>
              ))}
            </div>

            <button
              type="button"
              className="videos-next-arrow"
              aria-label="Next videos"
              onClick={() =>
                setVideoOffset((prev) => (prev + 1) % LATEST_VIDEOS.length)
              }
            >
              &rsaquo;
            </button>
          </div>
        </section>
      </div>

      {/* Marvel Unlimited Banner */}
      <section className="mu-banner" aria-label="Marvel Unlimited">
        <div className="mu-collage">
          <img
            src="https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp"
            alt="Marvel Unlimited Comics"
            className="mu-collage-img"
          />
          <div className="mu-logo-badge">
            <span className="mu-logo-marvel">MARVEL</span>
            <span className="mu-logo-u">U</span>
            <span className="mu-logo-sub">UNLIMITED</span>
          </div>
        </div>

        <div className="mu-content">
          <p className="mu-eyebrow">MARVEL UNLIMITED</p>
          <h2 className="mu-title">Unlock the Universe</h2>
          <p className="mu-copy">
            Get instant access to 30,000+ digital comics on the web &amp; mobile
            devices, exclusive deals, and more member-only benefits with Marvel
            Unlimited!
          </p>
          <a
            href="https://www.marvel.com/unlimited"
            target="_blank"
            rel="noreferrer"
            className="mu-join-btn"
          >
            JOIN NOW!
          </a>
          <p className="mu-disclaimer">
            Auto-renewal and other terms apply. See marvel.com/unlimited for
            additional details.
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
    </main>
  );
};

export default SearchPage;

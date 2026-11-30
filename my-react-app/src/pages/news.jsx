import React, { useState } from "react";
import "./news.css";

const HERO_COLLAGE_TILES = [
  {
    src: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
    alt: "Captain Marvel",
    span: "span-2-col",
  },
  {
    src: "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    alt: "Deadpool & Wolverine",
    span: "",
  },
  {
    src: "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
    alt: "Avengers: Doomsday",
    span: "span-2-col",
  },
  {
    src: "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
    alt: "Spider-Man: Brand New Day",
    span: "",
  },
  {
    src: "https://cdn.marvel.com/content/1x/ant-manandthewasp_lob_crd_01.webp",
    alt: "Ant-Man and the Wasp",
    span: "span-2-col",
  },
  {
    src: "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
    alt: "The Fantastic Four: First Steps",
    span: "",
  },
  {
    src: "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    alt: "Doctor Strange in the Multiverse of Madness",
    span: "span-2-col",
  },
  {
    src: "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
    alt: "Black Panther: Wakanda Forever",
    span: "",
  },
  {
    src: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    alt: "Thunderbolts",
    span: "",
  },
  {
    src: "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    alt: "Avengers: Endgame",
    span: "span-2-col",
  },
  {
    src: "https://cdn.marvel.com/content/1x/thorloveandthunder_lob_crd_04.webp",
    alt: "Thor: Love and Thunder",
    span: "",
  },
  {
    src: "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
    alt: "Captain America: Brave New World",
    span: "span-2-col",
  },
];

const NEWS_PAGES = {
  1: {
    featured: {
      image:
        "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
      category: "MOVIES",
      title: "Watch the Final 'Avengers: Doomsday' Trailer",
      timeAgo: "6 DAYS AGO",
      url: "https://www.marvel.com/movies",
    },
    articles: [
      {
        image:
          "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
        category: "MOVIES",
        title:
          "Countdown to 'Avengers: Doomsday' with Marvel Movies and Shows on Disney+",
        timeAgo: "3 WEEKS AGO",
        url: "https://www.marvel.com/movies",
      },
      {
        image:
          "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
        category: "MOVIES",
        title: "Everything to Know About 'Avengers: Doomsday'",
        timeAgo: "3 WEEKS AGO",
        url: "https://www.marvel.com/movies",
      },
      {
        image:
          "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
        fallbackImage:
          "https://cdn.marvel.com/content/1x/avengersinfinitywar_lob_crd_02_1.webp",
        category: "MOVIES",
        title: "Marvel Studios Remembers Patrick Stewart, Our Professor X",
        timeAgo: "1 MONTH AGO",
        url: "https://www.marvel.com/movies",
      },
    ],
  },
  2: {
    featured: {
      image:
        "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
      category: "MOVIES",
      title: "'Spider-Man: Brand New Day' First Look & Release Details",
      timeAgo: "1 MONTH AGO",
      url: "https://www.marvel.com/movies",
    },
    articles: [
      {
        image:
          "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
        category: "MOVIES",
        title: "Inside 'The Fantastic Four: First Steps' Retro-Futuristic World",
        timeAgo: "1 MONTH AGO",
        url: "https://www.marvel.com/movies",
      },
      {
        image:
          "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
        category: "MOVIES",
        title: "Meet the Team Behind 'Thunderbolts*'",
        timeAgo: "2 MONTHS AGO",
        url: "https://www.marvel.com/movies",
      },
      {
        image:
          "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
        category: "MOVIES",
        title: "Sam Wilson Takes Flight in 'Captain America: Brave New World'",
        timeAgo: "2 MONTHS AGO",
        url: "https://www.marvel.com/movies",
      },
    ],
  },
  3: {
    featured: {
      image:
        "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
      category: "MOVIES",
      title: "'Deadpool & Wolverine' Now Streaming on Disney+",
      timeAgo: "2 MONTHS AGO",
      url: "https://www.marvel.com/movies",
    },
    articles: [
      {
        image:
          "https://cdn.marvel.com/content/1x/blackpanther3_lob_crd_01.webp",
        category: "MOVIES",
        title: "Black Panther 3 Announced for December 2028",
        timeAgo: "3 MONTHS AGO",
        url: "https://www.marvel.com/movies",
      },
      {
        image:
          "https://cdn.marvel.com/content/1x/avengerssecretwars_lob_crd_02.webp",
        category: "MOVIES",
        title: "Looking Ahead to 'Avengers: Secret Wars'",
        timeAgo: "3 MONTHS AGO",
        url: "https://www.marvel.com/movies",
      },
      {
        image:
          "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
        category: "MOVIES",
        title: "Updates from Marvel Studios on Upcoming Theatrical Slate",
        timeAgo: "4 MONTHS AGO",
        url: "https://www.marvel.com/movies",
      },
    ],
  },
};

const PAGINATION_NUMBERS = [1, 2, 3, 4, 5];
const LAST_PAGE = 271;

const NewsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const pageData =
    NEWS_PAGES[currentPage] || NEWS_PAGES[((currentPage - 1) % 3) + 1];

  const handleNext = () => {
    setCurrentPage((prev) => (prev >= LAST_PAGE ? 1 : prev + 1));
  };

  return (
    <main className="news-page">
      {/* Hero Banner */}
      <section className="news-hero" aria-label="Marvel News">
        <div className="news-hero-collage" aria-hidden="true">
          {HERO_COLLAGE_TILES.map((tile, idx) => (
            <div key={idx} className={`news-hero-tile ${tile.span}`}>
              <img src={tile.src} alt="" />
            </div>
          ))}
        </div>
        <div className="news-hero-overlay" aria-hidden="true" />
        <h1 className="news-hero-title">MARVEL NEWS</h1>
        <div className="news-hero-slant" aria-hidden="true" />
      </section>

      {/* Marvel Movies Strip */}
      <section className="news-strip-section" aria-label="Featured News Category">
        <div className="news-container">
          <a
            href="#latest-movies-news"
            className="news-promo-bar"
          >
            <div className="news-promo-thumb">
              <img
                src="https://cdn.marvel.com/content/1x/spider-mannowayhome_lob_crd_03.webp"
                alt="Marvel Movies"
              />
            </div>
            <span className="news-promo-label">Marvel Movies</span>
          </a>
        </div>
      </section>

      {/* Latest Movies News */}
      <section
        id="latest-movies-news"
        className="news-latest-section"
        aria-label="Latest Movies News"
      >
        <div className="news-container">
          <h2 className="news-section-heading">LATEST MOVIES NEWS</h2>

          {/* Featured Top Article */}
          <a
            href={pageData.featured.url}
            target="_blank"
            rel="noreferrer"
            className="news-featured-card"
          >
            <div className="news-featured-media">
              <img
                src={pageData.featured.image}
                alt={pageData.featured.title}
              />
            </div>
            <div className="news-featured-body">
              <p className="news-card-category">{pageData.featured.category}</p>
              <h3 className="news-featured-title">{pageData.featured.title}</h3>
              <p className="news-card-time">{pageData.featured.timeAgo}</p>
            </div>
          </a>

          {/* 3-Column News Cards */}
          <div className="news-cards-grid">
            {pageData.articles.map((article) => (
              <a
                key={article.title}
                href={article.url}
                target="_blank"
                rel="noreferrer"
                className="news-article-card"
              >
                <div className="news-article-media">
                  <img
                    src={article.image}
                    alt={article.title}
                    onError={(e) => {
                      if (article.fallbackImage) {
                        e.currentTarget.src = article.fallbackImage;
                      }
                    }}
                  />
                </div>
                <p className="news-card-category">{article.category}</p>
                <h3 className="news-article-title">{article.title}</h3>
                <p className="news-card-time">{article.timeAgo}</p>
              </a>
            ))}
          </div>

          {/* Pagination */}
          <nav className="news-page-pagination" aria-label="News pagination">
            {PAGINATION_NUMBERS.map((page) => (
              <button
                key={page}
                type="button"
                className={`news-page-num ${currentPage === page ? "active" : ""}`}
                onClick={() => setCurrentPage(page)}
                aria-current={currentPage === page ? "page" : undefined}
              >
                {page}
              </button>
            ))}
            <span className="news-page-dots" aria-hidden="true">
              ...
            </span>
            <button
              type="button"
              className={`news-page-num ${currentPage === LAST_PAGE ? "active" : ""}`}
              onClick={() => setCurrentPage(LAST_PAGE)}
              aria-current={currentPage === LAST_PAGE ? "page" : undefined}
            >
              {LAST_PAGE}
            </button>
            <button
              type="button"
              className="news-page-next"
              onClick={handleNext}
            >
              NEXT &gt;
            </button>
          </nav>
        </div>
      </section>
    </main>
  );
};

export default NewsPage;

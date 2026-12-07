import React, { useState, useRef, useEffect } from "react";
import "./comics.css";

const HERO_SLIDES = [
  {
    tag: "X-MEN '97 EXPLAINED",
    title: "CLAN ASKANI AND CABLE'S PROPHECY",
    image:
      "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    cta: "READ NOW!",
    url: "https://www.marvel.com/comics",
  },
  {
    tag: "X-MEN '97 EXPLAINED",
    title: "APOCALYPSE'S RISE TO POWER IN EGYPT",
    image:
      "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
    cta: "READ NOW!",
    url: "https://www.marvel.com/comics",
  },
  {
    tag: "X-MEN '97 EXPLAINED",
    title: "X-FORCE'S TEAM HISTORY IN THE COMICS",
    image:
      "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
    cta: "READ NOW!",
    url: "https://www.marvel.com/comics",
  },
  {
    tag: "NEW THIS WEEK",
    title: "JEAN GREY & VENOM LEAD THIS WEEK'S RELEASES",
    image:
      "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
    cta: "READ NOW!",
    url: "https://www.marvel.com/comics",
  },
  {
    tag: "MARVEL UNLIMITED",
    title: "ACCESS 35,000+ DIGITAL COMICS ON DEMAND",
    image:
      "https://cdn.marvel.com/content/1x/darkphoenix_lob_crd_01.webp",
    cta: "READ NOW!",
    url: "https://www.marvel.com/comics",
  },
];

const NEW_THIS_WEEK = [
  {
    title: "JEAN GREY (2026) #1",
    creators: "Mackay, Antonio, Jones",
    image: "https://cdn.marvel.com/content/1x/darkphoenix_lob_crd_01.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "VENOM (2026) #2",
    creators: "Soule, Bianchi, Pecoraro",
    image: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "GAMBIT (2026) #3",
    creators: "Orlando, Guidice, Masi",
    image: "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "THE AMAZING VENOM (2026) #3",
    creators: "Morris, Ortiz, Casseli",
    image: "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "ALIEN VS. X-MEN (2026) #3",
    creators: "Claremont, Borges, Segovia",
    image: "https://cdn.marvel.com/content/1x/avengerssecretwars_lob_crd_02.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "MARVEL ZOMBIES: WAR ZONE (2026) #3",
    creators: "Waltz, Gristina, Parker",
    image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "SPIDER-MAN/HULK: FIRE AND BRIMSTONE (2026) #4",
    creators: "Smith, Silva",
    image: "https://cdn.marvel.com/content/1x/spider-mannowayhome_lob_crd_03.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "PREDATOR VS. THE PLANET OF THE APES (2026) #5",
    creators: "Gischler, Richman, Stonehouse",
    image: "https://cdn.marvel.com/content/1x/ghostrider_lob_crd_01.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "STAR WARS: THE BOOK OF BOBA FETT (2026) #9",
    creators: "Barnes, Sliney, Noto",
    image: "https://cdn.marvel.com/content/1x/shangchi_lob_crd_07.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "SPECTACULAR SPIDER-MAN (2026) #5",
    creators: "Slott, Caselli",
    image: "https://cdn.marvel.com/content/1x/spider-manfarfromhome_lob_crd_04_3.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "X-MEN ANNUAL FACSIMILE EDITION (2026) #8",
    creators: "Claremont",
    image: "https://cdn.marvel.com/content/1x/logan_lob_crd_02.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "UNCANNY X-MEN (2026) #19",
    creators: "Simone, Frigeri",
    image: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "THOR (2026) #803",
    creators: "Ewing, Ferry",
    image: "https://cdn.marvel.com/content/1x/thorloveandthunder_lob_crd_04.webp",
    section: "NEW THIS WEEK",
  },
  {
    title: "THE AMAZING SPIDER-MAN (2026) #1004",
    creators: "Kelly, Hanna, Spears",
    image: "https://cdn.marvel.com/content/1x/spider-manhomecoming_lob_crd_01_3.webp",
    section: "NEW THIS WEEK",
  },
];

const BEST_SELLING_DIGITAL = [
  {
    title: "X-MEN: AGE OF REVELATION (2025)",
    creators: "Mackay, Stegman",
    image: "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp",
    section: "BEST SELLING DIGITAL COMICS",
  },
  {
    title: "MOON KNIGHT: FIST OF KHONSHU (2024)",
    creators: "Mackay, Cappuccio, Eltaeb",
    image: "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    section: "BEST SELLING DIGITAL COMICS",
  },
  {
    title: "CAPTAIN AMERICA (2018)",
    creators: "Kelly, Noto",
    image: "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
    section: "BEST SELLING DIGITAL COMICS",
  },
  {
    title: "MIRACLEMAN (2022)",
    creators: "Templeton, Davis",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
    section: "BEST SELLING DIGITAL COMICS",
  },
  {
    title: "IMMORTAL HULK (2018)",
    creators: "Ewing, Joe",
    image: "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    section: "BEST SELLING DIGITAL COMICS",
  },
  {
    title: "BLACK PANTHER (2023)",
    creators: "Ewing, Cabal",
    image: "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
    section: "BEST SELLING DIGITAL COMICS",
  },
  {
    title: "FANTASTIC FOUR (2022)",
    creators: "North, Coello",
    image: "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
    section: "BEST SELLING DIGITAL COMICS",
  },
];

const READ_FOR_FREE = [
  {
    title: "CHEE'ILTH (2023) #1",
    creators: "Roanhorse, Terry",
    image: "https://cdn.marvel.com/content/1x/eternals_lob_crd_06.webp",
    section: "READ FOR FREE",
  },
  {
    title: "G.O.D.S. PREVIEW DIGITAL COMIC (2023) #1",
    creators: "Hickman, Schiti",
    image: "https://cdn.marvel.com/content/1x/doctorstrange_lob_crd_01_6.webp",
    section: "READ FOR FREE",
  },
  {
    title: "MARVEL'S SPIDER-MAN 2 (2023) #1",
    creators: "Gage, Guara, Welch",
    image: "https://cdn.marvel.com/content/1x/theamazingspider-man_lob_crd_01.webp",
    section: "READ FOR FREE",
  },
  {
    title: "75/91 25TH ANNIVERSARY TRIBUTE: THE FOUR FIVES",
    creators: "Quesada, Palmiotti",
    image: "https://cdn.marvel.com/content/1x/guardiansofthegalaxy_lob_crd_03.webp",
    section: "READ FOR FREE",
  },
];

const ComicsPage = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedComic, setSelectedComic] = useState(null);
  const carouselRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedComic(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const prevSlide = () => {
    setHeroIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setHeroIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const scrollDigitalCarousel = (direction) => {
    if (!carouselRef.current) return;
    const width = carouselRef.current.clientWidth;
    carouselRef.current.scrollBy({
      left: direction * (width * 0.65),
      behavior: "smooth",
    });
  };

  return (
    <div className="comics-page">
      {/* Hero Carousel */}
      <section className="comics-hero" aria-label="Featured Comics">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.title}
            className={`comics-hero-slide ${idx === heroIndex ? "active" : ""}`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="comics-hero-bg"
            />
            <div className="comics-hero-overlay" />
            <div className="comics-hero-content">
              <span className="comics-hero-tag">{slide.tag}</span>
              <h1 className="comics-hero-title">{slide.title}</h1>
              <button
                type="button"
                className="comics-hero-btn"
                onClick={() =>
                  setSelectedComic({
                    title: slide.title,
                    creators: slide.tag,
                    image: slide.image,
                    section: "FEATURED STORY",
                  })
                }
              >
                {slide.cta}
              </button>
            </div>
          </div>
        ))}

        <button
          type="button"
          className="comics-hero-arrow prev"
          aria-label="Previous slide"
          onClick={prevSlide}
        >
          &#8249;
        </button>
        <button
          type="button"
          className="comics-hero-arrow next"
          aria-label="Next slide"
          onClick={nextSlide}
        >
          &#8250;
        </button>

        <div className="comics-hero-dots" role="tablist" aria-label="Slide selector">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.title}
              type="button"
              className={`comics-hero-dot ${idx === heroIndex ? "active" : ""}`}
              aria-label={`Go to slide ${idx + 1}`}
              aria-selected={idx === heroIndex}
              onClick={() => setHeroIndex(idx)}
            />
          ))}
        </div>
      </section>

      {/* NEW THIS WEEK */}
      <section className="comics-section" aria-labelledby="new-this-week-heading">
        <h2 id="new-this-week-heading" className="comics-section-heading">
          NEW THIS WEEK
        </h2>
        <div className="comics-grid">
          {NEW_THIS_WEEK.map((comic) => (
            <button
              key={comic.title}
              type="button"
              className="comic-card"
              onClick={() => setSelectedComic(comic)}
            >
              <div className="comic-cover-wrap">
                <img
                  src={comic.image}
                  alt={comic.title}
                  className="comic-cover-img"
                  loading="lazy"
                />
              </div>
              <h3 className="comic-card-title">{comic.title}</h3>
              <p className="comic-card-creators">{comic.creators}</p>
            </button>
          ))}
        </div>
      </section>

      {/* BEST SELLING DIGITAL COMICS */}
      <section className="comics-section" aria-labelledby="best-selling-heading">
        <h2 id="best-selling-heading" className="comics-section-heading">
          BEST SELLING DIGITAL COMICS
        </h2>
        <div className="comics-carousel-wrap">
          <button
            type="button"
            className="comics-carousel-btn prev"
            aria-label="Scroll best selling digital comics left"
            onClick={() => scrollDigitalCarousel(-1)}
          >
            &#8249;
          </button>
          <div className="comics-carousel-track" ref={carouselRef}>
            {BEST_SELLING_DIGITAL.map((comic) => (
              <button
                key={comic.title}
                type="button"
                className="comic-card"
                onClick={() => setSelectedComic(comic)}
              >
                <div className="comic-cover-wrap">
                  <img
                    src={comic.image}
                    alt={comic.title}
                    className="comic-cover-img"
                    loading="lazy"
                  />
                </div>
                <h3 className="comic-card-title">{comic.title}</h3>
                <p className="comic-card-creators">{comic.creators}</p>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="comics-carousel-btn next"
            aria-label="Scroll best selling digital comics right"
            onClick={() => scrollDigitalCarousel(1)}
          >
            &#8250;
          </button>
        </div>
      </section>

      {/* READ FOR FREE */}
      <section className="comics-section" aria-labelledby="read-for-free-heading">
        <h2 id="read-for-free-heading" className="comics-section-heading">
          READ FOR FREE
        </h2>
        <div className="comics-grid">
          {READ_FOR_FREE.map((comic) => (
            <button
              key={comic.title}
              type="button"
              className="comic-card"
              onClick={() => setSelectedComic(comic)}
            >
              <div className="comic-cover-wrap">
                <img
                  src={comic.image}
                  alt={comic.title}
                  className="comic-cover-img"
                  loading="lazy"
                />
              </div>
              <h3 className="comic-card-title">{comic.title}</h3>
              <p className="comic-card-creators">{comic.creators}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Comic Detail Modal */}
      {selectedComic && (
        <div
          className="comic-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedComic.title}
          onClick={() => setSelectedComic(null)}
        >
          <div className="comic-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="comic-modal-close"
              aria-label="Close comic details"
              onClick={() => setSelectedComic(null)}
            >
              &times;
            </button>
            <img
              src={selectedComic.image}
              alt={selectedComic.title}
              className="comic-modal-cover"
            />
            <div className="comic-modal-info">
              <span className="comic-modal-badge">{selectedComic.section}</span>
              <h2 className="comic-modal-title">{selectedComic.title}</h2>
              <p className="comic-modal-creators">
                Creators: {selectedComic.creators}
              </p>
              <p className="comic-modal-desc">
                Dive into the latest issue from the Marvel Universe. Read
                digital editions, explore creator credits, and follow the story
                on Marvel Unlimited.
              </p>
              <a
                href="https://www.marvel.com/comics"
                target="_blank"
                rel="noreferrer"
                className="comic-modal-cta"
              >
                OPEN ON MARVEL.COM
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComicsPage;

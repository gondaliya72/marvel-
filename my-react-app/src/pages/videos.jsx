import React, { useState, useRef } from "react";
import "./videos.css";

const FALLBACK_IMAGE =
  "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp";

const HERO_VIDEOS = [
  {
    id: "avengers-armageddon",
    title: "AVENGERS: ARMAGEDDON",
    cardTitle: "Avengers Armageddon | Official Trailer | Marvel Comics",
    description:
      "ARMAGEDDON, a five-issue event series by acclaimed writer Chip Zdarsky, and rising star artists Delio Diaz and Frank Alpizar, transforms Earth's Mightiest Heroes in a way not seen since Avengers: Disassembled. Watch the official trailer now!",
    category: "TRAILERS & EXTRAS",
    duration: "1:14",
    heroImage:
      "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
    thumb:
      "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
  },
  {
    id: "wolverine-story",
    title: "MARVEL'S WOLVERINE",
    cardTitle: "Marvel's Wolverine | Story Trailer",
    description:
      "Uncover the mystery of Logan's past in this intense new story trailer for Marvel's Wolverine.",
    category: "GAMES",
    duration: "2:08",
    heroImage:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    thumb:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "nycc-recap",
    title: "EVERYTHING MARVEL ANNOUNCED AT NYCC",
    cardTitle:
      "Everything Marvel Announced at San Diego Comic-Con 2026!",
    description:
      "Catch all the biggest reveals, trailers, and surprise guests from the Marvel Television & Animation panel.",
    category: "MARVEL LIVE",
    duration: "3:42",
    heroImage:
      "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    thumb:
      "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "doomsday-cast",
    title: "AVENGERS: DOOMSDAY CAST AT COMIC-CON",
    cardTitle: "Avengers: Doomsday Cast at San Diego Comic-Con 2026",
    description:
      "The cast of Avengers: Doomsday takes the Hall H stage to discuss the next monumental chapter of the MCU.",
    category: "MARVEL LIVE",
    duration: "6:15",
    heroImage:
      "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
    thumb:
      "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "tokon-fighting-souls",
    title: "MARVEL TOKON: FIGHTING SOULS",
    cardTitle: "MARVEL Tokon: Fighting Souls | Opening Movie",
    description:
      "Witness the high-octane opening cinematic for MARVEL Tokon: Fighting Souls featuring iconic Marvel Super Heroes.",
    category: "GAMES",
    duration: "1:48",
    heroImage:
      "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    thumb:
      "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "games-lounge",
    title: "MARVEL GAMES LOUNGE",
    cardTitle: "Marvel Games Lounge | San Diego Comic-Con 2026",
    description:
      "Step inside the Marvel Games Lounge for hands-on gameplay, developer interviews, and exclusive reveals.",
    category: "MARVEL LIVE",
    duration: "2:30",
    heroImage: "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
    thumb: "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
];

const LATEST_VIDEOS = [
  {
    id: "lv-1",
    category: "MARVEL LIVE",
    title: "Best of Marvel Cosplay at NYCC 2026",
    duration: "1:27",
    image:
      "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "lv-2",
    category: "MARVEL LIVE",
    title:
      "The Cast of Marvel Television's VisionQuest and more! | NYCC 2026",
    duration: "8:35",
    image:
      "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "lv-3",
    category: "MARVEL LIVE",
    title:
      "Everything Announced at the Marvel Television and Marvel Animation Panel | NYCC 2026",
    duration: "1:59",
    image: "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "lv-4",
    category: "MARVEL LIVE",
    title: "Marvel Booth Tour | New York Comic Con (NYCC) 2026",
    duration: "0:24",
    image:
      "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "lv-5",
    category: "MARVEL LIVE",
    title: "Inside the Marvel Comics: Next Big Thing Panel | NYCC 2026",
    duration: "4:12",
    image:
      "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "lv-6",
    category: "MARVEL LIVE",
    title: "Marvel Animation First Looks & Creator Q&A | NYCC 2026",
    duration: "5:45",
    image:
      "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
];

const TRAILERS_EXTRAS = [
  {
    id: "te-1",
    category: "TRAILERS & EXTRAS",
    title: "Avengers #1 | Official Trailer | Marvel Comics",
    duration: "1:02",
    image:
      "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "te-2",
    category: "TRAILERS & EXTRAS",
    title: "Marvel's Wolverine | Live Action Trailer",
    duration: "1:00",
    image:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "te-3",
    category: "TRAILERS & EXTRAS",
    title:
      "Marvel's Guardians of the Galaxy: Encore Edition | Reveal Trailer",
    duration: "1:32",
    image:
      "https://cdn.marvel.com/content/1x/thorloveandthunder_lob_crd_04.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "te-4",
    category: "TRAILERS & EXTRAS",
    title: "Marvel's Wolverine | The Best There Is Trailer",
    duration: "1:09",
    image: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "te-5",
    category: "TRAILERS & EXTRAS",
    title: "The Fantastic Four: First Steps | Official Teaser Trailer",
    duration: "1:45",
    image:
      "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "te-6",
    category: "TRAILERS & EXTRAS",
    title: "Captain America: Brave New World | Final Trailer",
    duration: "2:18",
    image:
      "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
];

const LATEST_NEWS_PAGES = {
  1: [
    {
      id: "ln-1",
      category: "MOVIES",
      title: "Everything to Know About 'Avengers: Doomsday'",
      image:
        "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-2",
      category: "PODCASTS",
      title: "Count Down to 'Avengers: Doomsday' with the Official Podcast",
      image:
        "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-3",
      category: "DIGITAL SERIES",
      title:
        "'Marvel Super Heroes: What The--?!' Returns with 'Dancing with the Mutants'",
      image: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-4",
      category: "TV SHOWS",
      title:
        "How the 'Daredevil: Born Again' Team Crafted That Explosive Season 2 Premiere",
      image:
        "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
  ],
  2: [
    {
      id: "ln-5",
      category: "MOVIES",
      title: "'Spider-Man: Brand New Day' First Look & Release Details",
      image:
        "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-6",
      category: "COMICS",
      title: "Chip Zdarsky Talks 'Avengers: Armageddon' Five-Issue Event",
      image:
        "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-7",
      category: "GAMES",
      title: "Inside the Combat System of 'MARVEL Tokon: Fighting Souls'",
      image:
        "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-8",
      category: "TV SHOWS",
      title: "Inside 'VisionQuest': New Details on White Vision's Journey",
      image: "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
  ],
  3: [
    {
      id: "ln-9",
      category: "MOVIES",
      title:
        "The Fantastic Four: First Steps Cast Reflects on Bringing the First Family to Life",
      image:
        "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-10",
      category: "CULTURE & LIFESTYLE",
      title: "Best Marvel Cosplay Moments from New York Comic Con 2026",
      image:
        "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-11",
      category: "MOVIES",
      title:
        "Thunderbolts* Director Breaks Down the Team's Unlikely Chemistry",
      image:
        "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-12",
      category: "COMICS",
      title: "Celebrating 85 Years of Marvel Storytelling with New Releases",
      image:
        "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
  ],
  4: [
    {
      id: "ln-13",
      category: "PODCASTS",
      title: "Daredevil: Born Again Official Podcast: Behind Episode 1",
      image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-14",
      category: "ANIMATION",
      title: "X-Men '97 Season 2: Everything Revealed at NYCC",
      image: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-15",
      category: "GAMES",
      title: "Marvel's Wolverine: Meet the Creative Team Behind the Game",
      image:
        "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-16",
      category: "MOVIES",
      title: "Avengers: Secret Wars Announced for December 2027",
      image:
        "https://cdn.marvel.com/content/1x/avengerssecretwars_lob_crd_02.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
  ],
  5: [
    {
      id: "ln-17",
      category: "DIGITAL SERIES",
      title: "How 'Marvel Quickdraw' Brings Iconic Covers to Life",
      image:
        "https://cdn.marvel.com/content/1x/spidermannowayhome_lob_crd_03.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-18",
      category: "TV SHOWS",
      title: "Wonder Man: Simon Williams Steps Into the Spotlight",
      image:
        "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-19",
      category: "MOVIES",
      title: "Black Panther 3 Set for December 2028 Release",
      image:
        "https://cdn.marvel.com/content/1x/blackpanther3_lob_crd_01.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
    {
      id: "ln-20",
      category: "COMICS",
      title: "New Marvel Unlimited Exclusive Series Launching This Month",
      image:
        "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
      fallbackImage: FALLBACK_IMAGE,
    },
  ],
};

const DIGITAL_SERIES = [
  {
    id: "ds-1",
    title: "Ask Marvel",
    episodes: "58 EPISODES",
    image:
      "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "ds-2",
    title: "Countdown to Avengers: Doomsday Official Podcast",
    episodes: "5 EPISODES",
    image:
      "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "ds-3",
    title: "Daredevil: Born Again Official Podcast",
    episodes: "5 EPISODES",
    image: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "ds-4",
    title: "Earth's Mightiest Show",
    episodes: "269 EPISODES",
    image:
      "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "ds-5",
    title: "Eat the Universe",
    episodes: "31 EPISODES",
    image: "https://cdn.marvel.com/content/1x/themarvels_lob_crd_05.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "ds-6",
    title: "Edge of Venomverse",
    episodes: "13 EPISODES",
    image: "https://cdn.marvel.com/content/1x/ghostrider_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "ds-7",
    title: "Marvel 101",
    episodes: "276 EPISODES",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "ds-8",
    title: "Marvel Becoming",
    episodes: "75 EPISODES",
    image: "https://cdn.marvel.com/content/1x/blackwidow_lob_crd_06.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "ds-9",
    title: "Marvel By The Numbers",
    episodes: "7 EPISODES",
    image:
      "https://cdn.marvel.com/content/1x/avengersinfinitywar_lob_crd_02_1.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "ds-10",
    title: "Marvel Culture & Lifestyle",
    episodes: "19 EPISODES",
    image:
      "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "ds-11",
    title: "Marvel Gaming: Let's Play",
    episodes: "57 EPISODES",
    image:
      "https://cdn.marvel.com/content/1x/spider-manfarfromhome_lob_crd_04_3.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "ds-12",
    title: "Marvel Live",
    episodes: "641 EPISODES",
    image: "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
];

const MARVEL_BECOMING = [
  {
    id: "mb-1",
    category: "MARVEL BECOMING",
    title: "Becoming Yelena | Marvel Studios' Black Widow",
    duration: "4:08",
    image: "https://cdn.marvel.com/content/1x/blackwidow_lob_crd_06.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "mb-2",
    category: "MARVEL BECOMING",
    title: "Making Black Widow's Snow Suit | Marvel Becoming",
    duration: "3:55",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "mb-3",
    category: "MARVEL BECOMING",
    title: "Becoming Black Widow | Marvel Studios' Black Widow",
    duration: "4:11",
    image: "https://cdn.marvel.com/content/1x/eternals_lob_crd_06.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "mb-4",
    category: "MARVEL BECOMING",
    title: "Kitty Pryde from Marvel's Strike Force | Marvel Becoming",
    duration: "3:21",
    image: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "mb-5",
    category: "MARVEL BECOMING",
    title: "Becoming Scarlet Witch | WandaVision",
    duration: "4:36",
    image:
      "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
];

const QUICKDRAW_VIDEOS = [
  {
    id: "qd-1",
    category: "MARVEL QUICKDRAW",
    title: "Captain Marvel with Terry and Rachel Dodson | Marvel Quickdraw",
    duration: "2:57",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "qd-2",
    category: "MARVEL QUICKDRAW",
    title: "Old Man Logan by Mike Henderson | Marvel Quickdraw",
    duration: "3:53",
    image:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "qd-3",
    category: "MARVEL QUICKDRAW",
    title: "How To Draw Carnage with Ryan Stegman | Marvel Quickdraw",
    duration: "1:55",
    image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "qd-4",
    category: "MARVEL BECOMING",
    title:
      "Venom #2 Young Guns Variant Cover w/ Mike Del Mundo | Marvel Quickdraw",
    duration: "2:59",
    image: "https://cdn.marvel.com/content/1x/ghostrider_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "qd-5",
    category: "MARVEL QUICKDRAW",
    title: "Drawing the '80s X-Men with Todd Nauck | Marvel Quickdraw",
    duration: "4:57",
    image: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "qd-6",
    category: "MARVEL QUICKDRAW",
    title: "Learn How to Draw Squirrel Girl | Marvel Quickdraw How-To",
    duration: "3:16",
    image:
      "https://cdn.marvel.com/content/1x/ant-manandthewasp_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "qd-7",
    category: "MARVEL QUICKDRAW",
    title: "Spider-Man #605 w/ Rachelle Rosenberg | Marvel Quickdraw",
    duration: "3:24",
    image:
      "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
  {
    id: "qd-8",
    category: "MARVEL QUICKDRAW",
    title: "Learn How to Draw Ironheart! | Marvel Quickdraw",
    duration: "4:03",
    image:
      "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
    fallbackImage: FALLBACK_IMAGE,
  },
];

const VideoCarouselSection = ({ title, items, onSelectVideo }) => {
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.85, 320);
    el.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="videos-section">
      <div className="videos-container">
        <h2 className="videos-section-heading">{title}</h2>
        <div className="videos-carousel-wrap">
          {canScrollLeft && (
            <button
              type="button"
              className="videos-carousel-arrow left"
              aria-label={`Previous ${title}`}
              onClick={() => scrollTrack("left")}
            >
              &#8249;
            </button>
          )}

          <div
            className="videos-carousel-track"
            ref={trackRef}
            onScroll={updateScrollState}
          >
            {items.map((video) => (
              <article
                key={video.id}
                className="video-card"
                onClick={() => onSelectVideo(video)}
              >
                <div className="video-card-thumb-wrap">
                  <img
                    src={video.image}
                    alt={video.title}
                    className="video-card-thumb"
                    onError={(e) => {
                      if (e.currentTarget.src !== video.fallbackImage) {
                        e.currentTarget.src = video.fallbackImage;
                      }
                    }}
                  />
                  <span className="video-card-play" aria-hidden="true">
                    &#9654;
                  </span>
                  <span className="video-card-duration">{video.duration}</span>
                </div>
                <p className="video-card-category">{video.category}</p>
                <h3 className="video-card-title">{video.title}</h3>
              </article>
            ))}
          </div>

          {canScrollRight && (
            <button
              type="button"
              className="videos-carousel-arrow right"
              aria-label={`Next ${title}`}
              onClick={() => scrollTrack("right")}
            >
              &#8250;
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

const VideosPage = () => {
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [newsPage, setNewsPage] = useState(1);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const seriesTrackRef = useRef(null);
  const [seriesScrollLeft, setSeriesScrollLeft] = useState(false);
  const [seriesScrollRight, setSeriesScrollRight] = useState(true);

  const activeHero = HERO_VIDEOS[activeHeroIndex];
  const currentNews = LATEST_NEWS_PAGES[newsPage] || LATEST_NEWS_PAGES[1];

  const updateSeriesScroll = () => {
    const el = seriesTrackRef.current;
    if (!el) return;
    setSeriesScrollLeft(el.scrollLeft > 8);
    setSeriesScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scrollSeries = (direction) => {
    const el = seriesTrackRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.85, 320);
    el.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <main className="videos-page">
      {/* HERO BANNER */}
      <section className="videos-hero" aria-label="Featured Video">
        <img
          src={activeHero.heroImage}
          alt={activeHero.title}
          className="videos-hero-bg"
          onError={(e) => {
            if (e.currentTarget.src !== activeHero.fallbackImage) {
              e.currentTarget.src = activeHero.fallbackImage;
            }
          }}
        />
        <div className="videos-hero-overlay" />

        <div className="videos-hero-inner">
          <div className="videos-hero-content">
            <h1 className="videos-hero-title">{activeHero.title}</h1>
            <p className="videos-hero-desc">{activeHero.description}</p>
            <button
              type="button"
              className="videos-hero-play-btn"
              aria-label={`Play ${activeHero.title}`}
              onClick={() =>
                setSelectedVideo({
                  title: activeHero.cardTitle,
                  category: activeHero.category,
                  duration: activeHero.duration,
                  image: activeHero.heroImage,
                  fallbackImage: activeHero.fallbackImage,
                  description: activeHero.description,
                })
              }
            >
              <span className="videos-hero-play-icon">&#9654;</span>
            </button>
          </div>

          {/* HERO BOTTOM 6-CARD STRIP */}
          <div className="videos-hero-strip" role="tablist" aria-label="Featured Videos">
            {HERO_VIDEOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeHeroIndex}
                className={`videos-hero-strip-card ${
                  idx === activeHeroIndex ? "active" : ""
                }`}
                onClick={() => setActiveHeroIndex(idx)}
              >
                <div className="videos-hero-strip-thumb-wrap">
                  <img
                    src={item.thumb}
                    alt={item.cardTitle}
                    className="videos-hero-strip-thumb"
                    onError={(e) => {
                      if (e.currentTarget.src !== item.fallbackImage) {
                        e.currentTarget.src = item.fallbackImage;
                      }
                    }}
                  />
                  <span className="videos-hero-strip-play" aria-hidden="true">
                    &#9654;
                  </span>
                </div>
                <span className="videos-hero-strip-title">{item.cardTitle}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST VIDEOS */}
      <VideoCarouselSection
        title="LATEST VIDEOS"
        items={LATEST_VIDEOS}
        onSelectVideo={setSelectedVideo}
      />

      {/* TRAILERS & EXTRAS */}
      <VideoCarouselSection
        title="TRAILERS & EXTRAS"
        items={TRAILERS_EXTRAS}
        onSelectVideo={setSelectedVideo}
      />

      {/* LATEST NEWS */}
      <section className="videos-section videos-news-section">
        <div className="videos-container">
          <h2 className="videos-section-heading">LATEST NEWS</h2>
          <div className="videos-news-grid">
            {currentNews.map((item) => (
              <article key={item.id} className="videos-news-card">
                <div className="videos-news-thumb-wrap">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="videos-news-thumb"
                    onError={(e) => {
                      if (e.currentTarget.src !== item.fallbackImage) {
                        e.currentTarget.src = item.fallbackImage;
                      }
                    }}
                  />
                </div>
                <p className="videos-news-cat">{item.category}</p>
                <h3 className="videos-news-title">{item.title}</h3>
              </article>
            ))}
          </div>

          <div className="videos-news-pagination" aria-label="Latest News Pagination">
            {newsPage > 1 && (
              <button
                type="button"
                className="videos-page-nav"
                onClick={() => setNewsPage((p) => Math.max(1, p - 1))}
              >
                &#8249; PREV
              </button>
            )}
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                className={`videos-page-num ${newsPage === num ? "active" : ""}`}
                onClick={() => setNewsPage(num)}
              >
                {num}
              </button>
            ))}
            <span className="videos-page-ellipsis">&hellip;</span>
            <button
              type="button"
              className="videos-page-num"
              onClick={() => setNewsPage(5)}
            >
              255
            </button>
            <button
              type="button"
              className="videos-page-nav"
              onClick={() => setNewsPage((p) => (p < 5 ? p + 1 : 1))}
            >
              NEXT &#8250;
            </button>
          </div>
        </div>
      </section>

      {/* MORE DIGITAL SERIES */}
      <section className="videos-section videos-series-section">
        <div className="videos-container">
          <div className="videos-section-header-row">
            <h2 className="videos-section-heading">MORE DIGITAL SERIES</h2>
            <a
              href="#more-digital-series"
              className="videos-see-all"
              onClick={(e) => {
                e.preventDefault();
                scrollSeries("right");
              }}
            >
              SEE ALL
            </a>
          </div>

          <div className="videos-carousel-wrap">
            {seriesScrollLeft && (
              <button
                type="button"
                className="videos-carousel-arrow left series-arrow"
                aria-label="Previous Digital Series"
                onClick={() => scrollSeries("left")}
              >
                &#8249;
              </button>
            )}

            <div
              className="videos-series-track"
              ref={seriesTrackRef}
              onScroll={updateSeriesScroll}
            >
              {DIGITAL_SERIES.map((series) => (
                <article
                  key={series.id}
                  className="videos-series-card"
                  onClick={() =>
                    setSelectedVideo({
                      title: series.title,
                      category: "DIGITAL SERIES",
                      duration: series.episodes,
                      image: series.image,
                      fallbackImage: series.fallbackImage,
                    })
                  }
                >
                  <div className="videos-series-thumb-wrap">
                    <img
                      src={series.image}
                      alt={series.title}
                      className="videos-series-thumb"
                      onError={(e) => {
                        if (e.currentTarget.src !== series.fallbackImage) {
                          e.currentTarget.src = series.fallbackImage;
                        }
                      }}
                    />
                  </div>
                  <h3 className="videos-series-title">{series.title}</h3>
                  <p className="videos-series-episodes">{series.episodes}</p>
                </article>
              ))}
            </div>

            {seriesScrollRight && (
              <button
                type="button"
                className="videos-carousel-arrow right series-arrow"
                aria-label="Next Digital Series"
                onClick={() => scrollSeries("right")}
              >
                &#8250;
              </button>
            )}
          </div>
        </div>
      </section>

      {/* MARVEL BECOMING */}
      <VideoCarouselSection
        title="MARVEL BECOMING"
        items={MARVEL_BECOMING}
        onSelectVideo={setSelectedVideo}
      />

      {/* QUICKDRAW */}
      <VideoCarouselSection
        title="QUICKDRAW"
        items={QUICKDRAW_VIDEOS}
        onSelectVideo={setSelectedVideo}
      />

      {/* VIDEO PLAYER MODAL */}
      {selectedVideo && (
        <div
          className="videos-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="videos-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="videos-modal-close"
              aria-label="Close video player"
              onClick={() => setSelectedVideo(null)}
            >
              &times;
            </button>
            <div className="videos-modal-player">
              <img
                src={selectedVideo.image}
                alt={selectedVideo.title}
                className="videos-modal-poster"
                onError={(e) => {
                  if (
                    selectedVideo.fallbackImage &&
                    e.currentTarget.src !== selectedVideo.fallbackImage
                  ) {
                    e.currentTarget.src = selectedVideo.fallbackImage;
                  }
                }}
              />
              <div className="videos-modal-play-overlay">
                <span className="videos-modal-play-badge">&#9654;</span>
                <span className="videos-modal-status">NOW PLAYING PREVIEW</span>
              </div>
            </div>
            <div className="videos-modal-info">
              <div className="videos-modal-meta">
                <span className="videos-modal-cat">{selectedVideo.category}</span>
                {selectedVideo.duration && (
                  <span className="videos-modal-dur">{selectedVideo.duration}</span>
                )}
              </div>
              <h3 className="videos-modal-title">{selectedVideo.title}</h3>
              {selectedVideo.description && (
                <p className="videos-modal-desc">{selectedVideo.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default VideosPage;

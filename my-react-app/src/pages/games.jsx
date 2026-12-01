import React, { useState } from "react";
import "./games.css";

const FALLBACK_GAME_IMAGE =
  "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp";

const HERO_IMAGE =
  "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_mas_dsk_01.webp";
const HERO_FALLBACK =
  "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp";

const FEATURED_GAMES = [
  {
    id: "wolverine",
    title: "Marvel's Wolverine",
    year: "2026",
    developer: "Insomniac Games",
    platforms: "PlayStation 5",
    image: "https://cdn.marvel.com/content/1x/marvelswolverine_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    description:
      "An original, mature-rated action-adventure starring Logan, developed by Insomniac Games in collaboration with Marvel Games.",
    url: "https://www.marvel.com/games/marvels-wolverine",
  },
  {
    id: "marvel-rivals",
    title: "Marvel Rivals",
    year: "2024",
    developer: "NetEase Games",
    platforms: "PC, PS5, Xbox Series X|S",
    image: "https://cdn.marvel.com/content/1x/marvelrivals_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    description:
      "A Super Hero Team-Based PvP Shooter! Assemble an all-star Marvel squad, devise countless strategies by combining powers to form unique Team-Up skills.",
    url: "https://www.marvel.com/games/marvel-rivals",
  },
  {
    id: "cosmic-invasion",
    title: "MARVEL Cosmic Invasion",
    year: "2025",
    developer: "Tribute Games / Dotemu",
    platforms: "PC, Consoles",
    image:
      "https://cdn.marvel.com/content/1x/marvelcosmicinvasion_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/guardiansofthegalaxyvol3_lob_crd_03.webp",
    description:
      "A cosmic-spanning arcade beat 'em up featuring iconic Marvel heroes battling the Annihilation Wave across the galaxy.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "tokon-fighting-souls",
    title: "MARVEL Tōkon: Fighting Souls",
    year: "2026",
    developer: "Arc System Works",
    platforms: "PS5, PC",
    image:
      "https://cdn.marvel.com/content/1x/marveltokonfightingsouls_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    description:
      "A high-octane 4v4 tag-team fighting game crafted by Arc System Works, Sony Interactive Entertainment, and Marvel Games.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "marvel-1943",
    title: "Marvel 1943: Rise of Hydra",
    year: "2026",
    developer: "Skydance New Media",
    platforms: "PC, PS5, Xbox Series X|S",
    image:
      "https://cdn.marvel.com/content/1x/marvel1943riseofhydra_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
    description:
      "In the chaos of war, worlds collide. Captain America and Azzuri, the Black Panther of 1943, must overcome their differences to confront Hydra.",
    url: "https://www.marvel.com/games/marvel-1943-rise-of-hydra",
  },
  {
    id: "deadpool-vr",
    title: "Marvel's Deadpool VR",
    year: "2025",
    developer: "Twisted Pixel",
    platforms: "Meta Quest 3",
    image:
      "https://cdn.marvel.com/content/1x/marvelsdeadpoolvr_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    description:
      "Step into the Merc with a Mouth's boots in an over-the-top virtual reality action-comedy adventure.",
    url: "https://www.marvel.com/games",
  },
];

const NEWS_PAGES = {
  1: [
    {
      id: "news-1",
      category: "GAMES",
      title: "'Marvel's Wolverine' Comic Book Easter Eggs and References",
      image:
        "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_mas_dsk_01.webp",
      fallbackImage:
        "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
      isVideo: false,
      url: "https://www.marvel.com/games",
    },
    {
      id: "news-2",
      category: "TRAILERS & EXTRAS",
      title: "Marvel's Wolverine | Live Action Trailer",
      image:
        "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
      fallbackImage:
        "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
      isVideo: true,
      duration: "1:08",
      url: "https://www.marvel.com/games",
    },
    {
      id: "news-3",
      category: "TRAILERS & EXTRAS",
      title: "Marvel's Guardians of the Galaxy: Encore Edition | Reveal Trailer",
      image:
        "https://cdn.marvel.com/content/1x/guardiansofthegalaxyvol3_lob_crd_03.webp",
      fallbackImage:
        "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
      isVideo: true,
      duration: "1:31",
      url: "https://www.marvel.com/games",
    },
    {
      id: "news-4",
      category: "TRAILERS & EXTRAS",
      title: "Marvel's Wolverine | The Best There Is Trailer",
      image:
        "https://cdn.marvel.com/content/1x/logan_lob_crd_01.webp",
      fallbackImage:
        "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
      isVideo: true,
      duration: "1:08",
      url: "https://www.marvel.com/games",
    },
  ],
  2: [
    {
      id: "news-5",
      category: "GAMES",
      title: "Marvel Rivals Season Update Introduces New Heroes & Map",
      image:
        "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
      fallbackImage: FALLBACK_GAME_IMAGE,
      isVideo: false,
      url: "https://www.marvel.com/games/marvel-rivals",
    },
    {
      id: "news-6",
      category: "TRAILERS & EXTRAS",
      title: "Marvel 1943: Rise of Hydra | Official Story Trailer",
      image:
        "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
      fallbackImage: FALLBACK_GAME_IMAGE,
      isVideo: true,
      duration: "2:15",
      url: "https://www.marvel.com/games/marvel-1943-rise-of-hydra",
    },
    {
      id: "news-7",
      category: "GAMES",
      title: "Inside the Combat Design of MARVEL Tōkon: Fighting Souls",
      image:
        "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
      fallbackImage: FALLBACK_GAME_IMAGE,
      isVideo: false,
      url: "https://www.marvel.com/games",
    },
    {
      id: "news-8",
      category: "TRAILERS & EXTRAS",
      title: "Marvel's Spider-Man 2 | Launch Trailer",
      image:
        "https://cdn.marvel.com/content/1x/spider-mannowayhome_lob_crd_03.webp",
      fallbackImage: FALLBACK_GAME_IMAGE,
      isVideo: true,
      duration: "1:45",
      url: "https://www.marvel.com/games",
    },
  ],
  3: [
    {
      id: "news-9",
      category: "GAMES",
      title: "MARVEL Cosmic Invasion: Meet the Playable Roster",
      image:
        "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
      fallbackImage: FALLBACK_GAME_IMAGE,
      isVideo: false,
      url: "https://www.marvel.com/games",
    },
    {
      id: "news-10",
      category: "GAMES",
      title: "MARVEL SNAP: New Season Cards & Locations Revealed",
      image:
        "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
      fallbackImage: FALLBACK_GAME_IMAGE,
      isVideo: false,
      url: "https://www.marvel.com/games",
    },
    {
      id: "news-11",
      category: "TRAILERS & EXTRAS",
      title: "Marvel's Blade | Announcement Teaser",
      image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
      fallbackImage: FALLBACK_GAME_IMAGE,
      isVideo: true,
      duration: "1:20",
      url: "https://www.marvel.com/games",
    },
    {
      id: "news-12",
      category: "GAMES",
      title: "Celebrating Classic Arcade Action in MARVEL vs. CAPCOM Fighting Collection",
      image:
        "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
      fallbackImage: FALLBACK_GAME_IMAGE,
      isVideo: false,
      url: "https://www.marvel.com/games",
    },
  ],
};

const ALL_GAMES = [
  {
    id: "blade",
    title: "Marvel's Blade",
    year: "",
    developer: "Arkane Lyon",
    platforms: "TBA",
    image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "A mature, single-player, third-person game set in the heart of Paris, developed by Arkane Lyon in collaboration with Marvel Games.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "all-1943",
    title: "Marvel 1943: Rise of Hydra",
    year: "2026",
    developer: "Skydance New Media",
    platforms: "PC, PS5, Xbox Series X|S",
    image:
      "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Set in occupied Paris during World War II, four heroes must unite to stop a sinister Hydra conspiracy.",
    url: "https://www.marvel.com/games/marvel-1943-rise-of-hydra",
  },
  {
    id: "all-wolverine",
    title: "Marvel's Wolverine",
    year: "2026",
    developer: "Insomniac Games",
    platforms: "PlayStation 5",
    image:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "An original standalone Wolverine adventure from the acclaimed team at Insomniac Games.",
    url: "https://www.marvel.com/games/marvels-wolverine",
  },
  {
    id: "all-tokon",
    title: "MARVEL Tōkon: Fighting Souls",
    year: "2026",
    developer: "Arc System Works",
    platforms: "PS5, PC",
    image: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Fast-paced 4v4 tag-team fighting action starring Marvel's greatest heroes and villains.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "all-deadpool-vr",
    title: "Marvel's Deadpool VR",
    year: "2025",
    developer: "Twisted Pixel",
    platforms: "Meta Quest 3",
    image:
      "https://cdn.marvel.com/content/1x/deadpool2_lob_crd_02.webp",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    description:
      "Dual-wield katanas and blasters in first-person VR mayhem as Deadpool.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "all-cosmic-invasion",
    title: "MARVEL Cosmic Invasion",
    year: "2025",
    developer: "Tribute Games",
    platforms: "PC, Consoles",
    image:
      "https://cdn.marvel.com/content/1x/guardiansofthegalaxyvol3_lob_crd_03.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Retro-inspired cosmic arcade brawler featuring 15 playable Marvel Super Heroes.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "mystic-mayhem",
    title: "MARVEL Mystic Mayhem",
    year: "2025",
    developer: "NetEase Games",
    platforms: "iOS, Android",
    image:
      "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "A team-based tactical RPG set in the Dream Dimension where heroes battle Nightmare.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "all-rivals",
    title: "Marvel Rivals",
    year: "2024",
    developer: "NetEase Games",
    platforms: "PC, PS5, Xbox Series X|S",
    image:
      "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "6v6 Super Hero team-based PvP shooter with destructible environments and Team-Up abilities.",
    url: "https://www.marvel.com/games/marvel-rivals",
  },
  {
    id: "mvc-collection",
    title: "MARVEL vs. CAPCOM Fighting Collection: Arcade Classics",
    year: "2024",
    developer: "Capcom",
    platforms: "PC, PS4, Switch, Xbox One",
    image: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Seven legendary arcade crossovers return with online rollback netcode and museum features.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "spider-man-2",
    title: "Marvel's Spider-Man 2",
    year: "2023",
    developer: "Insomniac Games",
    platforms: "PS5, PC",
    image:
      "https://cdn.marvel.com/content/1x/spider-mannowayhome_lob_crd_03.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Peter Parker and Miles Morales face the ultimate test of strength inside and outside the mask as Venom threatens New York.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "midnight-suns",
    title: "Marvel's Midnight Suns",
    year: "2022",
    developer: "Firaxis Games",
    platforms: "PC, PS5, Xbox Series X|S",
    image: "https://cdn.marvel.com/content/1x/ghostrider_lob_crd_01.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "A tactical RPG set in the darker side of the Marvel Universe, teaming up with supernatural heroes against Lilith.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "marvel-snap",
    title: "MARVEL SNAP",
    year: "2022",
    developer: "Second Dinner",
    platforms: "iOS, Android, PC",
    image:
      "https://cdn.marvel.com/content/1x/avengerssecretwars_lob_crd_02.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Fast-paced, adrenaline-pumping collectible card battler featuring hundreds of iconic Marvel characters.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "gotg",
    title: "Marvel's Guardians of the Galaxy",
    year: "2021",
    developer: "Eidos-Montréal",
    platforms: "PC, PS5, PS4, Xbox, Switch",
    image:
      "https://cdn.marvel.com/content/1x/guardiansofthegalaxy_lob_crd_03.webp",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/guardiansofthegalaxyvol3_lob_crd_03.webp",
    description:
      "Fire up Star-Lord's jet boots for a wild ride across the cosmos in this narrative action-adventure.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "future-revolution",
    title: "MARVEL Future Revolution",
    year: "2021",
    developer: "Netmarble",
    platforms: "iOS, Android",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Marvel's first open-world action RPG on mobile, uniting heroes across converging Earths.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "fortnite",
    title: "Fortnite",
    year: "2020",
    developer: "Epic Games",
    platforms: "Multi-platform",
    image:
      "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Iconic Marvel crossovers including Nexus War and Absolute Doom battle passes and island events.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "miles-morales",
    title: "Marvel's Spider-Man: Miles Morales",
    year: "2020",
    developer: "Insomniac Games",
    platforms: "PS5, PS4, PC",
    image:
      "https://cdn.marvel.com/content/1x/spider-manintothespider-verse_lob_crd_01.webp",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/spider-mannowayhome_lob_crd_03.webp",
    description:
      "Miles Morales discovers explosive powers that set him apart from his mentor, Peter Parker.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "avengers",
    title: "Marvel's Avengers",
    year: "2020",
    developer: "Crystal Dynamics",
    platforms: "PC, PS5, PS4, Xbox",
    image:
      "https://cdn.marvel.com/content/1x/avengersinfinitywar_lob_crd_02_1.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Assemble Earth's Mightiest Heroes in an original Avengers story and co-op warzone missions.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "iron-man-vr",
    title: "Marvel's Iron Man VR",
    year: "2020",
    developer: "Camouflaj",
    platforms: "PS VR, Meta Quest",
    image: "https://cdn.marvel.com/content/1x/ironman_lob_crd_01_3.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Don the PlayStation VR headset to suit up as the Armored Avenger in an original Iron Man adventure.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "lego-marvel-collection",
    title: "LEGO Marvel Collection",
    year: "2019",
    developer: "TT Games",
    platforms: "PS4, Xbox One",
    image: "https://cdn.marvel.com/content/1x/theavengers_lob_crd_03.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Three action-packed LEGO Marvel games in one collection: LEGO Marvel Super Heroes, Avengers, and Super Heroes 2.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "ultimate-alliance-3",
    title: "MARVEL ULTIMATE ALLIANCE 3: The Black Order",
    year: "2019",
    developer: "Team NINJA",
    platforms: "Nintendo Switch",
    image: "https://cdn.marvel.com/content/1x/thorloveandthunder_lob_crd_04.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Assemble your ultimate team of Marvel Super Heroes from a huge cast to stop Thanos and the Black Order.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "spider-man-2018",
    title: "Marvel's Spider-Man",
    year: "2018",
    developer: "Insomniac Games",
    platforms: "PS4, PS5, PC",
    image:
      "https://cdn.marvel.com/content/1x/spider-manhomecoming_lob_crd_01_3.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Experience the rise of an experienced Peter Parker fighting big crime and iconic villains in Marvel's New York.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "powers-united-vr",
    title: "MARVEL Powers United VR",
    year: "2018",
    developer: "Sanzaru Games",
    platforms: "Oculus Rift",
    image: "https://cdn.marvel.com/content/1x/blackpanther_lob_crd_01_4.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Suit up as your favorite Marvel Super Heroes in co-op virtual reality.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "strike-force",
    title: "MARVEL Strike Force",
    year: "2018",
    developer: "Scopely",
    platforms: "iOS, Android",
    image: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Squad-based RPG where heroes and villains unite to defend Earth from Ultimus.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "mvci",
    title: "Marvel vs. Capcom: Infinite",
    year: "2017",
    developer: "Capcom",
    platforms: "PC, PS4, Xbox One",
    image: "https://cdn.marvel.com/content/1x/shangchi_lob_crd_07.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Two storied universes collide in 2v2 tag-team battles powered by the Infinity Stones.",
    url: "https://www.marvel.com/games",
  },
  // Extra games revealed on LOAD MORE
  {
    id: "gotg-telltale",
    title: "Marvel's Guardians of the Galaxy: The Telltale Series",
    year: "2017",
    developer: "Telltale Games",
    platforms: "PC, PS4, Xbox One, iOS, Android",
    image:
      "https://cdn.marvel.com/content/1x/guardiansofthegalaxyvol2_lob_crd_01.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "A five-part episodic series following the ragtag band of unlikely heroes after discovering an artifact of unspeakable power.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "lego-marvel-2",
    title: "LEGO Marvel Super Heroes 2",
    year: "2017",
    developer: "TT Games",
    platforms: "PC, PS4, Xbox One, Switch",
    image: "https://cdn.marvel.com/content/1x/ant-manandthewasp_lob_crd_01.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Join your favorite Super Heroes and Super Villains from different eras and realities as they go head-to-head with Kang the Conqueror.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "future-fight",
    title: "MARVEL Future Fight",
    year: "2015",
    developer: "Netmarble",
    platforms: "iOS, Android",
    image:
      "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "An action RPG featuring over 200 Marvel characters in epic cinematic battles.",
    url: "https://www.marvel.com/games",
  },
  {
    id: "contest-of-champions",
    title: "MARVEL Contest of Champions",
    year: "2014",
    developer: "Kabam",
    platforms: "iOS, Android",
    image: "https://cdn.marvel.com/content/1x/themarvels_lob_crd_05.webp",
    fallbackImage: FALLBACK_GAME_IMAGE,
    description:
      "Prepare for epic versus-fighting action with your favorite Marvel Super Heroes & Super Villains in the ultimate cosmic showdown!",
    url: "https://www.marvel.com/games",
  },
];

const INITIAL_VISIBLE_COUNT = 24;
const LOAD_MORE_STEP = 4;

const GamesPage = () => {
  const [newsPage, setNewsPage] = useState(1);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [selectedGame, setSelectedGame] = useState(null);

  const pageNumbers = [1, 2, 3, 4, 5];
  const activeNews =
    NEWS_PAGES[newsPage] || NEWS_PAGES[((newsPage - 1) % 3) + 1];

  const handleNextNewsPage = () => {
    setNewsPage((prev) => (prev >= 400 ? 1 : prev + 1));
  };

  const visibleGames = ALL_GAMES.slice(0, visibleCount);
  const hasMoreGames = visibleCount < ALL_GAMES.length;

  return (
    <div className="games-page">
      {/* Hero Banner */}
      <section className="games-hero" aria-label="Marvel Games Hero">
        <img
          src={HERO_IMAGE}
          alt="Marvel Games - Wolverine"
          className="games-hero-bg"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = HERO_FALLBACK;
          }}
        />
        <div className="games-hero-overlay" />
        <div className="games-hero-content">
          <h1 className="games-hero-title">GAMES</h1>
          <p className="games-hero-subtitle">
            Plug into the pulse-pounding pursuits of Marvel Games!
          </p>
        </div>
      </section>

      {/* Featured Games Overlapping Row (6 cards) */}
      <section
        className="games-featured-section"
        aria-label="Featured Marvel Games"
      >
        <div className="games-featured-container">
          <div className="games-featured-grid">
            {FEATURED_GAMES.map((game) => (
              <button
                key={game.id}
                type="button"
                className="featured-game-card"
                onClick={() => setSelectedGame(game)}
              >
                <div className="featured-game-poster-wrap">
                  <img
                    src={game.image}
                    alt={game.title}
                    className="featured-game-poster"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        game.fallbackImage || FALLBACK_GAME_IMAGE;
                    }}
                  />
                </div>
                <h3 className="featured-game-title">{game.title}</h3>
                {game.year && (
                  <p className="featured-game-year">{game.year}</p>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Game News */}
      <section className="games-news-section" aria-label="Latest Game News">
        <div className="games-section-inner">
          <h2 className="games-section-heading">LATEST GAME NEWS</h2>

          <div className="games-news-grid">
            {activeNews.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="games-news-card"
              >
                <div className="games-news-thumb-wrap">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="games-news-thumb"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        item.fallbackImage || FALLBACK_GAME_IMAGE;
                    }}
                  />
                  {item.isVideo && (
                    <>
                      <span
                        className="games-video-play-btn"
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 24 24" width="18" height="18">
                          <polygon points="8,5 19,12 8,19" fill="#ffffff" />
                        </svg>
                      </span>
                      {item.duration && (
                        <span className="games-video-duration">
                          {item.duration}
                        </span>
                      )}
                    </>
                  )}
                </div>
                <p className="games-news-category">{item.category}</p>
                <h3 className="games-news-title">{item.title}</h3>
              </a>
            ))}
          </div>

          <nav
            className="games-news-pagination"
            aria-label="Game news pagination"
          >
            {pageNumbers.map((page) => (
              <button
                key={page}
                type="button"
                className={`games-page-btn ${
                  newsPage === page ? "active" : ""
                }`}
                onClick={() => setNewsPage(page)}
                aria-current={newsPage === page ? "page" : undefined}
              >
                {page}
              </button>
            ))}
            <span className="games-page-ellipsis" aria-hidden="true">
              ...
            </span>
            <button
              type="button"
              className={`games-page-btn ${newsPage === 400 ? "active" : ""}`}
              onClick={() => setNewsPage(400)}
              aria-current={newsPage === 400 ? "page" : undefined}
            >
              400
            </button>
            <button
              type="button"
              className="games-next-btn"
              onClick={handleNextNewsPage}
            >
              NEXT &rsaquo;
            </button>
          </nav>
        </div>
      </section>

      {/* All Games Grid */}
      <section className="all-games-section" aria-label="All Games">
        <div className="games-section-inner">
          <h2 className="games-section-heading">ALL GAMES</h2>

          <div className="all-games-grid">
            {visibleGames.map((game) => (
              <button
                key={game.id}
                type="button"
                className="all-game-card"
                onClick={() => setSelectedGame(game)}
              >
                <div className="all-game-cover-wrap">
                  <img
                    src={game.image}
                    alt={game.title}
                    className="all-game-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        game.fallbackImage || FALLBACK_GAME_IMAGE;
                    }}
                  />
                </div>
                <h3 className="all-game-title">{game.title}</h3>
                {game.year && <p className="all-game-year">{game.year}</p>}
              </button>
            ))}
          </div>

          {hasMoreGames && (
            <div className="all-games-load-more-wrap">
              <button
                type="button"
                className="all-games-load-more-btn"
                onClick={() =>
                  setVisibleCount((prev) =>
                    Math.min(prev + LOAD_MORE_STEP, ALL_GAMES.length)
                  )
                }
              >
                LOAD MORE
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Game Detail Modal */}
      {selectedGame && (
        <div
          className="game-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedGame.title}
          onClick={() => setSelectedGame(null)}
        >
          <div
            className="game-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="game-modal-close"
              aria-label="Close game details"
              onClick={() => setSelectedGame(null)}
            >
              &times;
            </button>
            <div className="game-modal-body">
              <div className="game-modal-poster-wrap">
                <img
                  src={selectedGame.image}
                  alt={selectedGame.title}
                  className="game-modal-poster"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      selectedGame.fallbackImage || FALLBACK_GAME_IMAGE;
                  }}
                />
              </div>
              <div className="game-modal-info">
                <span className="game-modal-eyebrow">MARVEL GAMES</span>
                <h3 className="game-modal-title">{selectedGame.title}</h3>
                <div className="game-modal-meta">
                  {selectedGame.year && (
                    <span>
                      <strong>Release:</strong> {selectedGame.year}
                    </span>
                  )}
                  {selectedGame.developer && (
                    <span>
                      <strong>Developer:</strong> {selectedGame.developer}
                    </span>
                  )}
                  {selectedGame.platforms && (
                    <span>
                      <strong>Platforms:</strong> {selectedGame.platforms}
                    </span>
                  )}
                </div>
                <p className="game-modal-desc">{selectedGame.description}</p>
                <a
                  href={selectedGame.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="game-modal-cta"
                >
                  VIEW ON MARVEL.COM
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamesPage;

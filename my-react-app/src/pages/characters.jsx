import React, { useMemo, useState } from "react";
import "./characters.css";

const FALLBACK_IMAGE =
  "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp";

const HERO_COLLAGE_TILES = [
  {
    src: "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
    alt: "Fantastic Four",
  },
  {
    src: "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
    alt: "Spider-Man",
  },
  {
    src: "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    alt: "Deadpool & Wolverine",
  },
  {
    src: "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
    alt: "Captain America",
  },
  {
    src: "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
    alt: "Black Panther",
  },
  {
    src: "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    alt: "Doctor Strange",
  },
  {
    src: "https://cdn.marvel.com/content/1x/thorloveandthunder_lob_crd_04.webp",
    alt: "Thor",
  },
  {
    src: "https://cdn.marvel.com/content/1x/themarvels_lob_crd_05.webp",
    alt: "The Marvels",
  },
  {
    src: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    alt: "Thunderbolts",
  },
  {
    src: "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    alt: "Avengers Endgame",
  },
  {
    src: "https://cdn.marvel.com/content/1x/shangchi_lob_crd_07.webp",
    alt: "Shang-Chi",
  },
  {
    src: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
    alt: "Venom",
  },
];

const FEATURED_CHARACTERS = [
  {
    id: "mister-fantastic",
    name: "MISTER FANTASTIC",
    alias: "REED RICHARDS",
    category: "HEROES",
    image:
      "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
  },
  {
    id: "invisible-woman",
    name: "INVISIBLE WOMAN",
    alias: "SUSAN STORM RICHARDS",
    category: "HEROES",
    image:
      "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
  },
  {
    id: "the-thing",
    name: "THE THING",
    alias: 'BENJAMIN "BEN" GRIMM',
    category: "HEROES",
    image:
      "https://cdn.marvel.com/content/1x/antmanandthewaspquantumania_lob_crd_03.webp",
  },
  {
    id: "human-torch",
    name: "HUMAN TORCH",
    alias: 'JONATHAN "JOHNNY" STORM',
    category: "HEROES",
    image:
      "https://cdn.marvel.com/content/1x/thorloveandthunder_lob_crd_04.webp",
  },
  {
    id: "herbie",
    name: "H.E.R.B.I.E.",
    alias: "HUMANOID EXPERIMENTAL ROBOT, B-TYPE INTEGRATED ELECTRONICS",
    category: "ALLIES",
    image:
      "https://cdn.marvel.com/content/1x/ant-manandthewasp_lob_crd_01.webp",
  },
  {
    id: "galactus",
    name: "GALACTUS",
    alias: "GALAN",
    category: "VILLAINS",
    image:
      "https://cdn.marvel.com/content/1x/eternals_lob_crd_06.webp",
  },
];

const SPOTLIGHT_ARTICLES = [
  {
    id: "galactus-planets",
    category: "COMICS",
    title: "Why Galactus Eats Planets",
    image:
      "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
    url: "https://www.marvel.com/characters",
  },
  {
    id: "reed-richards-guilt",
    category: "COMICS",
    title: "Ten Things Reed Richards Feels Guilty About",
    image:
      "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
    url: "https://www.marvel.com/characters",
  },
  {
    id: "johnny-storm-bonds",
    category: "COMICS",
    title: "Johnny Storm's Romantic Relationships and Beloved Bonds",
    image:
      "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    url: "https://www.marvel.com/characters",
  },
  {
    id: "herbie-new-adventures",
    category: "COMICS",
    title:
      "'H.E.R.B.I.E.': Nathan Stockman Sends the Fantastic Four's Robot on New Adventures",
    image:
      "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
    url: "https://www.marvel.com/characters",
  },
];

const SPOTLIGHT_CHARACTERS = [
  {
    id: "shalla-bal",
    name: "SHALLA-BAL",
    alias: "",
    category: "COSMIC",
    image:
      "https://cdn.marvel.com/content/1x/blackwidow_lob_crd_06.webp",
  },
  {
    id: "mole-man",
    name: "MOLE MAN",
    alias: "HARVEY RUPERT ELDER",
    category: "VILLAINS",
    image:
      "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
  },
  {
    id: "ironheart",
    name: "IRONHEART",
    alias: "RIRI WILLIAMS",
    category: "HEROES",
    image:
      "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
  },
  {
    id: "hood",
    name: "HOOD",
    alias: "PARKER ROBBINS",
    category: "VILLAINS",
    image:
      "https://cdn.marvel.com/content/1x/darkphoenix_lob_crd_01.webp",
  },
  {
    id: "zelma-stanton",
    name: "ZELMA STANTON",
    alias: "",
    category: "ALLIES",
    image:
      "https://cdn.marvel.com/content/1x/themarvels_lob_crd_05.webp",
  },
  {
    id: "mephisto",
    name: "MEPHISTO",
    alias: "",
    category: "VILLAINS",
    image:
      "https://cdn.marvel.com/content/1x/ghostrider_lob_crd_01.webp",
  },
];

const CHARACTERS_LIST = [
  // Page 1 (36 characters matching the recording)
  {
    id: "3d-man-chandler",
    name: "3-D MAN",
    alias: "CHARLES CHANDLER & HAL CHANDLER",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/spider-manhomecoming_lob_crd_01_3.webp",
  },
  {
    id: "3d-man-garrett",
    name: "3-D MAN",
    alias: "DELROY GARRETT, JR.",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
  },
  {
    id: "8-ball",
    name: "8-BALL",
    alias: "JEFF HAGEES",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
  },
  {
    id: "a-clair-moore",
    name: "A",
    alias: "CLAIR MOORE",
    category: "ALLIES",
    image: "https://cdn.marvel.com/content/1x/blackwidow_lob_crd_06.webp",
  },
  {
    id: "aamir-khan",
    name: "AAMIR KHAN",
    alias: "",
    category: "ALLIES",
    image: "https://cdn.marvel.com/content/1x/themarvels_lob_crd_05.webp",
  },
  {
    id: "aardwolf",
    name: "AARDWOLF",
    alias: "CHEN LI",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/logan_lob_crd_02.webp",
  },
  {
    id: "abdul-alhazred",
    name: "ABDUL ALHAZRED",
    alias: "ABD-EL-HAZRED",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
  },
  {
    id: "aberration",
    name: "ABERRATION",
    alias: "RANA PHILIPS",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
  },
  {
    id: "abigail-brand",
    name: "ABIGAIL BRAND",
    alias: "ABIGAIL THANRIAGUIAUIIUS",
    category: "ALLIES",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
  },
  {
    id: "abomination",
    name: "ABOMINATION",
    alias: "EMIL BLONSKY",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
  },
  {
    id: "dr-josef-reinstein",
    name: "DR. JOSEF REINSTEIN",
    alias: "ABRAHAM ERSKINE",
    category: "ALLIES",
    image: "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
  },
  {
    id: "abraxas",
    name: "ABRAXAS",
    alias: "ABRAXAS",
    category: "COSMIC",
    image: "https://cdn.marvel.com/content/1x/eternals_lob_crd_06.webp",
  },
  {
    id: "absorbing-man",
    name: "ABSORBING MAN",
    alias: 'CARL "CRUSHER" CREEL',
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/thorloveandthunder_lob_crd_04.webp",
  },
  {
    id: "abyss-nils",
    name: "ABYSS",
    alias: "NILS STYGER",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
  },
  {
    id: "abyss-alien",
    name: "ABYSS",
    alias: "ALIEN, NOVA VILLAIN",
    category: "COSMIC",
    image: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
  },
  {
    id: "abyss-age",
    name: "ABYSS",
    alias: "NILS STYGER",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/ghostrider_lob_crd_01.webp",
  },
  {
    id: "ace",
    name: "ACE",
    alias: "G.R.A.M.P.A.",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
  },
  {
    id: "achebe",
    name: "ACHEBE",
    alias: "UNKNOWN",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/blackpanther3_lob_crd_01.webp",
  },
  {
    id: "acrobat",
    name: "ACROBAT",
    alias: "CARL ZANTE",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/spider-manfarfromhome_lob_crd_04_3.webp",
  },
  {
    id: "adam-destine",
    name: "ADAM DESTINE",
    alias: "ADAM DESTINE",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/avengerssecretwars_lob_crd_02.webp",
  },
  {
    id: "adam-ii",
    name: "ADAM II",
    alias: "EARTH-8206",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/antmanandthewaspquantumania_lob_crd_03.webp",
  },
  {
    id: "adam-mann",
    name: "ADAM MANN",
    alias: "ADAM MANN",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/shangchi_lob_crd_07.webp",
  },
  {
    id: "adam-warlock",
    name: "ADAM WARLOCK",
    alias: "MAGUS",
    category: "COSMIC",
    image: "https://cdn.marvel.com/content/1x/eternals_lob_crd_06.webp",
  },
  {
    id: "adaptoid-enforcers",
    name: "ADAPTOID",
    alias: "NEW ENFORCERS",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp",
  },
  {
    id: "adaptoid-group",
    name: "ADAPTOID",
    alias: "ADAPTOIDS",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
  },
  {
    id: "administrator",
    name: "ADMINISTRATOR",
    alias: "UNREVEALED",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
  },
  {
    id: "adversary",
    name: "ADVERSARY",
    alias: "ADVERSARY",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/darkphoenix_lob_crd_01.webp",
  },
  {
    id: "aegis-sorrows",
    name: "AEGIS",
    alias: "LADY OF ALL SORROWS",
    category: "COSMIC",
    image: "https://cdn.marvel.com/content/1x/thorloveandthunder_lob_crd_04.webp",
  },
  {
    id: "aegis-rollins",
    name: "AEGIS",
    alias: "TREY JASON ROLLINS",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
  },
  {
    id: "aero-lei-ling",
    name: "AERO",
    alias: "LEI LING",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/shangchi_lob_crd_07.webp",
  },
  {
    id: "aero-guthrie",
    name: "AERO",
    alias: "MELODY GUTHRIE",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
  },
  {
    id: "aftershock",
    name: "AFTERSHOCK",
    alias: "ALLISON DILLON",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
  },
  {
    id: "agatha-harkness",
    name: "AGATHA HARKNESS",
    alias: "",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
  },
  {
    id: "aged-genghis",
    name: "AGED GENGHIS",
    alias: "UNREVEALED",
    category: "ALLIES",
    image: "https://cdn.marvel.com/content/1x/shangchi_lob_crd_07.webp",
  },
  {
    id: "agent-shook",
    name: "AGENT",
    alias: "DANIEL SHOOK",
    category: "ALLIES",
    image: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
  },
  {
    id: "agent-mobius",
    name: "AGENT MOBIUS",
    alias: "",
    category: "ALLIES",
    image: "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
  },
  // Page 2 (additional Marvel characters for working pagination)
  {
    id: "agent-venom",
    name: "AGENT VENOM",
    alias: "FLASH THOMPSON",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
  },
  {
    id: "america-chavez",
    name: "AMERICA CHAVEZ",
    alias: "AMERICA CHAVEZ",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
  },
  {
    id: "ant-man",
    name: "ANT-MAN",
    alias: "SCOTT LANG",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/ant-manandthewasp_lob_crd_01.webp",
  },
  {
    id: "black-panther",
    name: "BLACK PANTHER",
    alias: "T'CHALLA",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/blackpanther3_lob_crd_01.webp",
  },
  {
    id: "black-widow",
    name: "BLACK WIDOW",
    alias: "NATASHA ROMANOFF",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/blackwidow_lob_crd_06.webp",
  },
  {
    id: "blade",
    name: "BLADE",
    alias: "ERIC BROOKS",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
  },
  {
    id: "captain-america",
    name: "CAPTAIN AMERICA",
    alias: "SAM WILSON",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
  },
  {
    id: "captain-marvel",
    name: "CAPTAIN MARVEL",
    alias: "CAROL DANVERS",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
  },
  {
    id: "deadpool",
    name: "DEADPOOL",
    alias: "WADE WILSON",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
  },
  {
    id: "doctor-doom",
    name: "DOCTOR DOOM",
    alias: "VICTOR VON DOOM",
    category: "VILLAINS",
    image: "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp",
  },
  {
    id: "doctor-strange",
    name: "DOCTOR STRANGE",
    alias: "STEPHEN STRANGE",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
  },
  {
    id: "ghost-rider",
    name: "GHOST RIDER",
    alias: "JOHNNY BLAZE",
    category: "HEROES",
    image: "https://cdn.marvel.com/content/1x/ghostrider_lob_crd_01.webp",
  },
];

const ITEMS_PER_PAGE = 36;
const TOTAL_CATALOG_RESULTS = 2897;
const FILTER_OPTIONS = ["ALL", "HEROES", "VILLAINS", "COSMIC", "ALLIES"];

const handleImageError = (e) => {
  if (e.currentTarget.dataset.fallbackApplied) return;
  e.currentTarget.dataset.fallbackApplied = "true";
  e.currentTarget.src = FALLBACK_IMAGE;
};

const CharacterCard = ({ character }) => (
  <a
    href="https://www.marvel.com/characters"
    target="_blank"
    rel="noreferrer"
    className="char-card"
  >
    <div className="char-card-media">
      <img
        src={character.image}
        alt={character.name}
        className="char-card-img"
        loading="lazy"
        onError={handleImageError}
      />
    </div>
    <div className="char-card-body">
      <h3 className="char-card-name">{character.name}</h3>
      {character.alias && <p className="char-card-alias">{character.alias}</p>}
    </div>
  </a>
);

const CharactersPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState("A-Z");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const isDefaultUnfiltered =
    searchQuery.trim() === "" && selectedFilter === "ALL";

  const filteredCharacters = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = CHARACTERS_LIST.filter((char) => {
      const matchesFilter =
        selectedFilter === "ALL" || char.category === selectedFilter;
      const matchesQuery =
        !query ||
        char.name.toLowerCase().includes(query) ||
        char.alias.toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });

    if (sortOrder === "Z-A") {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [searchQuery, selectedFilter, sortOrder]);

  const totalPages = isDefaultUnfiltered
    ? 81
    : Math.max(1, Math.ceil(filteredCharacters.length / ITEMS_PER_PAGE));

  const safePage = Math.min(currentPage, totalPages);

  const visibleCharacters = useMemo(() => {
    if (isDefaultUnfiltered) {
      const start = ((safePage - 1) * ITEMS_PER_PAGE) % CHARACTERS_LIST.length;
      const slice = [];
      for (let i = 0; i < ITEMS_PER_PAGE; i++) {
        slice.push(filteredCharacters[(start + i) % filteredCharacters.length]);
      }
      return slice;
    }
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredCharacters.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredCharacters, safePage, isDefaultUnfiltered]);

  const resultsCount = isDefaultUnfiltered
    ? TOTAL_CATALOG_RESULTS
    : filteredCharacters.length;

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const listEl = document.getElementById("marvel-characters-list");
    if (listEl) {
      listEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="characters-page">
      {/* Hero Banner */}
      <section className="char-hero" aria-label="Marvel Characters Hero">
        <div className="char-hero-collage" aria-hidden="true">
          {HERO_COLLAGE_TILES.map((tile, idx) => (
            <div key={idx} className="char-hero-tile">
              <img src={tile.src} alt={tile.alt} onError={handleImageError} />
            </div>
          ))}
        </div>
        <div className="char-hero-overlay" />
        <div className="char-hero-content">
          <h1 className="char-hero-title">MARVEL CHARACTERS</h1>
          <p className="char-hero-subtitle">
            Get hooked on a hearty helping of heroes and villains from the
            humble House of Ideas!
          </p>
        </div>
        <div className="char-hero-slant" aria-hidden="true" />
      </section>

      {/* Featured Characters */}
      <section className="char-section" aria-label="Featured Characters">
        <div className="char-container">
          <h2 className="char-section-heading">FEATURED CHARACTERS</h2>
          <div className="char-grid-6">
            {FEATURED_CHARACTERS.map((char) => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </div>
        </div>
      </section>

      {/* Character Spotlight */}
      <section className="char-section" aria-label="Character Spotlight">
        <div className="char-container">
          <h2 className="char-section-heading">CHARACTER SPOTLIGHT</h2>

          <div className="char-spotlight-articles">
            {SPOTLIGHT_ARTICLES.map((article) => (
              <a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noreferrer"
                className="char-article-card"
              >
                <div className="char-article-thumb-wrap">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="char-article-thumb"
                    loading="lazy"
                    onError={handleImageError}
                  />
                </div>
                <p className="char-article-cat">{article.category}</p>
                <h3 className="char-article-title">{article.title}</h3>
              </a>
            ))}
          </div>

          <div className="char-grid-6">
            {SPOTLIGHT_CHARACTERS.map((char) => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </div>
        </div>
      </section>

      {/* Marvel Characters List */}
      <section
        id="marvel-characters-list"
        className="char-section char-list-section"
        aria-label="Marvel Characters List"
      >
        <div className="char-container">
          <h2 className="char-section-heading">MARVEL CHARACTERS LIST</h2>

          <div className="char-controls">
            <div className="char-controls-top">
              <div className="char-search-wrap">
                <svg
                  className="char-search-icon"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="7"
                    fill="none"
                    stroke="#151515"
                    strokeWidth="2"
                  />
                  <line
                    x1="16.5"
                    y1="16.5"
                    x2="21"
                    y2="21"
                    stroke="#151515"
                    strokeWidth="2"
                  />
                </svg>
                <input
                  type="text"
                  className="char-search-input"
                  placeholder="SEARCH"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  aria-label="Search Marvel characters"
                />
              </div>

              <div className="char-dropdown-wrap">
                <button
                  type="button"
                  className="char-dropdown-btn"
                  onClick={() => {
                    setIsFilterOpen((prev) => !prev);
                    setIsSortOpen(false);
                  }}
                  aria-expanded={isFilterOpen}
                >
                  <span>
                    FILTER
                    {selectedFilter !== "ALL" ? `: ${selectedFilter}` : ""}
                  </span>
                  <span className="char-chevron" aria-hidden="true">
                    &#8964;
                  </span>
                </button>

                {isFilterOpen && (
                  <div className="char-dropdown-menu" role="menu">
                    {FILTER_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        role="menuitem"
                        className={`char-dropdown-item ${
                          selectedFilter === option ? "active" : ""
                        }`}
                        onClick={() => {
                          setSelectedFilter(option);
                          setIsFilterOpen(false);
                          setCurrentPage(1);
                        }}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="char-controls-meta">
              <span className="char-results-count">{resultsCount} RESULTS</span>

              <div className="char-dropdown-wrap">
                <button
                  type="button"
                  className="char-sort-btn"
                  onClick={() => {
                    setIsSortOpen((prev) => !prev);
                    setIsFilterOpen(false);
                  }}
                  aria-expanded={isSortOpen}
                >
                  <span className="char-sort-label">SORT BY</span>
                  <span className="char-sort-value">{sortOrder}</span>
                  <span className="char-chevron" aria-hidden="true">
                    &#8964;
                  </span>
                </button>

                {isSortOpen && (
                  <div className="char-dropdown-menu" role="menu">
                    {["A-Z", "Z-A"].map((order) => (
                      <button
                        key={order}
                        type="button"
                        role="menuitem"
                        className={`char-dropdown-item ${
                          sortOrder === order ? "active" : ""
                        }`}
                        onClick={() => {
                          setSortOrder(order);
                          setIsSortOpen(false);
                        }}
                      >
                        {order}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {visibleCharacters.length > 0 ? (
            <div className="char-grid-6 char-list-grid">
              {visibleCharacters.map((char, idx) => (
                <CharacterCard
                  key={`${char.id}-${safePage}-${idx}`}
                  character={char}
                />
              ))}
            </div>
          ) : (
            <div className="char-empty">
              No characters found matching &ldquo;{searchQuery}&rdquo;.
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="char-pagination" aria-label="Characters pagination">
              {[1, 2, 3, 4, 5].map(
                (page) =>
                  page <= totalPages && (
                    <button
                      key={page}
                      type="button"
                      className={`char-page-btn ${
                        safePage === page ? "active" : ""
                      }`}
                      onClick={() => handlePageChange(page)}
                      aria-current={safePage === page ? "page" : undefined}
                    >
                      {page}
                    </button>
                  )
              )}

              {totalPages > 6 && (
                <>
                  <span className="char-page-ellipsis" aria-hidden="true">
                    ...
                  </span>
                  <button
                    type="button"
                    className={`char-page-btn ${
                      safePage === totalPages ? "active" : ""
                    }`}
                    onClick={() => handlePageChange(totalPages)}
                    aria-current={safePage === totalPages ? "page" : undefined}
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                type="button"
                className="char-next-btn"
                onClick={() =>
                  handlePageChange(safePage >= totalPages ? 1 : safePage + 1)
                }
              >
                NEXT <span aria-hidden="true">&gt;</span>
              </button>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
};

export default CharactersPage;

import { MARVEL_MOVIES, OTHER_MOVIES } from "./marvelData";

const FALLBACK_IMAGE =
  "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp";

const movieEntries = [...MARVEL_MOVIES, ...OTHER_MOVIES].map((movie) => ({
  type: "MOVIES",
  category: "MOVIE",
  title: movie.title,
  subtitle: movie.release ? `Release: ${movie.release}` : "Marvel Studios",
  image: movie.image,
  fallbackImage: FALLBACK_IMAGE,
  page: "movies",
  keywords: "film cinema mcu movie",
}));

const characterEntries = [
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Doctor Doom (Victor Von Doom)",
    subtitle: "Latveria • Super Villain",
    image: "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "dr doom victor von doom doomsday villain",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Spider-Man (Peter Parker)",
    subtitle: "New York • Hero",
    image:
      "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/spider-mannowayhome_lob_crd_03.webp",
    page: "characters",
    keywords: "spiderman spidey peter parker web",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Mister Fantastic (Reed Richards)",
    subtitle: "Fantastic Four • Hero",
    image:
      "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "reed richards fantastic four mr fantastic",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Invisible Woman (Susan Storm Richards)",
    subtitle: "Fantastic Four • Hero",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "sue storm susan storm fantastic four",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: 'The Thing (Benjamin "Ben" Grimm)',
    subtitle: "Fantastic Four • Hero",
    image:
      "https://cdn.marvel.com/content/1x/antmanandthewaspquantumania_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "ben grimm clobberin time fantastic four",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: 'Human Torch (Jonathan "Johnny" Storm)',
    subtitle: "Fantastic Four • Hero",
    image:
      "https://cdn.marvel.com/content/1x/thorloveandthunder_lob_crd_04.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "johnny storm flame on fantastic four",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "H.E.R.B.I.E.",
    subtitle: "Fantastic Four • Ally",
    image:
      "https://cdn.marvel.com/content/1x/ant-manandthewasp_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "herbie robot ally fantastic four",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Galactus (Galan)",
    subtitle: "Cosmic Entity • Villain",
    image: "https://cdn.marvel.com/content/1x/eternals_lob_crd_06.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "devourer of worlds cosmic villain",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Iron Man (Tony Stark)",
    subtitle: "Avengers • Hero",
    image:
      "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "tony stark ironman avengers",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Captain America (Steve Rogers / Sam Wilson)",
    subtitle: "Avengers • Hero",
    image:
      "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "steve rogers sam wilson shield avengers",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Thor Odinson",
    subtitle: "Asgard • Hero",
    image:
      "https://cdn.marvel.com/content/1x/thorragnarok_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "god of thunder mjolnir asgard avengers",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Black Panther (T'Challa / Shuri)",
    subtitle: "Wakanda • Hero",
    image: "https://cdn.marvel.com/content/1x/blackpanther_lob_crd_01_4.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "wakanda tchalla shuri vibranium",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Wolverine (Logan)",
    subtitle: "X-Men • Hero",
    image:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "logan weapon x x-men mutant adamantium",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Deadpool (Wade Wilson)",
    subtitle: "Merc with a Mouth • Anti-Hero",
    image:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "wade wilson x-force mutant",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Doctor Strange (Stephen Strange)",
    subtitle: "Sorcerer Supreme • Hero",
    image:
      "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "dr strange stephen strange magic mystic",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Black Widow (Natasha Romanoff)",
    subtitle: "Avengers • Hero",
    image: "https://cdn.marvel.com/content/1x/blackwidow_lob_crd_06.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "natasha romanoff spy shield avengers",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Shang-Chi",
    subtitle: "Master of Kung Fu • Hero",
    image: "https://cdn.marvel.com/content/1x/shangchi_lob_crd_07.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "ten rings martial arts",
  },
  {
    type: "CHARACTERS",
    category: "CHARACTER",
    title: "Venom (Eddie Brock)",
    subtitle: "Symbiote • Anti-Hero",
    image: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "symbiote eddie brock spider-man",
  },
];

const groupEntries = [
  {
    type: "GROUPS",
    category: "GROUP",
    title: "Avengers",
    subtitle: "Earth's Mightiest Heroes",
    image:
      "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "team super heroes group",
  },
  {
    type: "GROUPS",
    category: "GROUP",
    title: "The Fantastic Four",
    subtitle: "Marvel's First Family",
    image:
      "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "team reed sue johnny ben group",
  },
  {
    type: "GROUPS",
    category: "GROUP",
    title: "X-Men",
    subtitle: "Mutant Heroes",
    image: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    page: "characters",
    keywords: "mutants wolverine professor x team group",
  },
  {
    type: "GROUPS",
    category: "GROUP",
    title: "Guardians of the Galaxy",
    subtitle: "Cosmic Defenders",
    image:
      "https://cdn.marvel.com/content/1x/guardiansofthegalaxyvol2_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "star-lord groot rocket cosmic team group",
  },
  {
    type: "GROUPS",
    category: "GROUP",
    title: "Thunderbolts*",
    subtitle: "The New Avengers",
    image: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "characters",
    keywords: "team anti-heroes group",
  },
];

const comicEntries = [
  {
    type: "COMICS",
    category: "COMIC ISSUE",
    title: "Jean Grey (2026) #1",
    subtitle: "Mackay, Antonio, Jones",
    image: "https://cdn.marvel.com/content/1x/darkphoenix_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "comics",
    keywords: "x-men phoenix comic book",
  },
  {
    type: "COMICS",
    category: "COMIC ISSUE",
    title: "Venom (2026) #2",
    subtitle: "Soule, Bianchi, Pecoraro",
    image: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "comics",
    keywords: "symbiote comic book",
  },
  {
    type: "COMICS",
    category: "COMIC ISSUE",
    title: "Gambit (2026) #3",
    subtitle: "Orlando, Guidice, Masi",
    image:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "comics",
    keywords: "x-men mutant comic book",
  },
  {
    type: "COMICS",
    category: "COMIC ISSUE",
    title: "The Amazing Venom (2026) #3",
    subtitle: "Morris, Ortiz, Casseli",
    image:
      "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "comics",
    keywords: "spider-man venom comic book",
  },
  {
    type: "COMICS",
    category: "COMIC ISSUE",
    title: "Alien vs. X-Men (2026) #3",
    subtitle: "Claremont, Borges, Segovia",
    image:
      "https://cdn.marvel.com/content/1x/avengerssecretwars_lob_crd_02.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "comics",
    keywords: "x-men alien crossover comic",
  },
  {
    type: "COMICS",
    category: "COMIC ISSUE",
    title: "Marvel Zombies: War Zone (2026) #3",
    subtitle: "Waltz, Gristina, Parker",
    image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "comics",
    keywords: "zombies horror comic",
  },
  {
    type: "COMICS",
    category: "COMIC ISSUE",
    title: "Spider-Man/Hulk: Fire and Brimstone (2026) #4",
    subtitle: "Smith, Silva",
    image:
      "https://cdn.marvel.com/content/1x/spider-mannowayhome_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "comics",
    keywords: "spiderman hulk comic",
  },
  {
    type: "COMICS",
    category: "COMIC SERIES",
    title: "Stan Lee Meets Dr. Doom (2006) #1",
    subtitle: "Classic Marvel Comics",
    image: "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "comics",
    keywords: "doctor doom stan lee comic",
  },
  {
    type: "COMICS",
    category: "COMIC SERIES",
    title: "True Believers: What If Dr. Doom Had Become a Hero? (2018)",
    subtitle: "Marvel Unlimited",
    image: "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "comics",
    keywords: "doctor doom what if comic",
  },
];

const gameEntries = [
  {
    type: "GAMES",
    category: "GAME",
    title: "Marvel's Wolverine",
    subtitle: "Insomniac Games • PlayStation 5 (2026)",
    image: "https://cdn.marvel.com/content/1x/marvelswolverine_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    page: "games",
    keywords: "logan ps5 insomniac action game",
  },
  {
    type: "GAMES",
    category: "GAME",
    title: "Marvel Rivals",
    subtitle: "NetEase Games • PC, PS5, Xbox Series X|S (2024)",
    image: "https://cdn.marvel.com/content/1x/marvelrivals_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    page: "games",
    keywords: "pvp shooter multiplayer game",
  },
  {
    type: "GAMES",
    category: "GAME",
    title: "MARVEL Cosmic Invasion",
    subtitle: "Tribute Games / Dotemu • PC, Consoles (2025)",
    image:
      "https://cdn.marvel.com/content/1x/marvelcosmicinvasion_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/guardiansofthegalaxyvol2_lob_crd_01.webp",
    page: "games",
    keywords: "arcade beat em up cosmic game",
  },
  {
    type: "GAMES",
    category: "GAME",
    title: "MARVEL Tōkon: Fighting Souls",
    subtitle: "Arc System Works • PS5, PC (2026)",
    image:
      "https://cdn.marvel.com/content/1x/marveltokonfightingsouls_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    page: "games",
    keywords: "tokon fighting game 4v4",
  },
  {
    type: "GAMES",
    category: "GAME",
    title: "Marvel 1943: Rise of Hydra",
    subtitle: "Skydance New Media • PS5, Xbox Series X|S, PC (2026)",
    image:
      "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "games",
    keywords: "captain america black panther hydra game",
  },
  {
    type: "GAMES",
    category: "GAME",
    title: "Marvel's Spider-Man 2",
    subtitle: "Insomniac Games • PS5, PC",
    image:
      "https://cdn.marvel.com/content/1x/spider-mannowayhome_lob_crd_03.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "games",
    keywords: "peter parker miles morales venom ps5 game",
  },
];

const tvEntries = [
  {
    type: "TV",
    category: "TV SHOW",
    title: "VisionQuest",
    subtitle: "Disney+ • 2026",
    image: "https://cdn.marvel.com/content/1x/visionquest_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    page: "tvshows",
    keywords: "vision wandavision disney plus series tv",
  },
  {
    type: "TV",
    category: "TV SHOW",
    title: "X-Men '97 | Season 2",
    subtitle: "Disney+ • 2026",
    image: "https://cdn.marvel.com/content/1x/xmen97s2_lob_crd_01.jpg",
    fallbackImage: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
    page: "tvshows",
    keywords: "xmen animated series disney plus tv",
  },
  {
    type: "TV",
    category: "TV SHOW",
    title: "The Punisher: One Last Kill",
    subtitle: "Disney+ • 2026",
    image:
      "https://cdn.marvel.com/content/1x/thepunisheronelastkill_lob_crd_01.jpg",
    fallbackImage: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
    page: "tvshows",
    keywords: "frank castle punisher special disney plus tv",
  },
  {
    type: "TV",
    category: "TV SHOW",
    title: "Daredevil: Born Again | Season 2",
    subtitle: "Disney+ • 2026",
    image:
      "https://cdn.marvel.com/content/1x/daredevilbornagains2_lob_crd_01.jpg",
    fallbackImage: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
    page: "tvshows",
    keywords: "matt murdock kingpin disney plus series tv",
  },
];

const videoEntries = [
  {
    type: "VIDEOS",
    category: "VIDEO • MARVEL LIVE",
    title: "Best of Marvel Cosplay at NYCC 2026",
    subtitle: "Duration: 6:42",
    image:
      "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "videos",
    keywords: "cosplay nycc video watch",
  },
  {
    type: "VIDEOS",
    category: "VIDEO • TRAILERS & EXTRAS",
    title: "Avengers #1 | Official Trailer | Marvel Comics",
    subtitle: "Duration: 1:18",
    image:
      "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "videos",
    keywords: "trailer avengers comics video",
  },
  {
    type: "VIDEOS",
    category: "VIDEO • MARVEL LIVE",
    title: "The Cast of Marvel Television's VisionQuest and more! | NYCC 2026",
    subtitle: "Duration: 2:09",
    image:
      "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "videos",
    keywords: "visionquest cast interview nycc video",
  },
  {
    type: "VIDEOS",
    category: "VIDEO • MARVEL LIVE",
    title:
      "Everything Announced at the Marvel Television and Marvel Animation Panel | NYCC 2026",
    subtitle: "Duration: 1:27",
    image: "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "videos",
    keywords: "panel announcements nycc animation tv video",
  },
];

const articleEntries = [
  {
    type: "ARTICLES",
    category: "NEWS • MOVIES",
    title: "Watch the Final 'Avengers: Doomsday' Trailer",
    subtitle: "6 days ago",
    image:
      "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_mas_dsk_04.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "news",
    keywords: "news article trailer avengers doomsday",
  },
  {
    type: "ARTICLES",
    category: "NEWS • MOVIES",
    title:
      "Countdown to 'Avengers: Doomsday' with Marvel Movies and Shows on Disney+",
    subtitle: "3 weeks ago",
    image:
      "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "news",
    keywords: "news article disney plus podcast",
  },
  {
    type: "ARTICLES",
    category: "NEWS • MOVIES",
    title: "Everything to Know About 'Avengers: Doomsday'",
    subtitle: "3 weeks ago",
    image: "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "news",
    keywords: "news article guide avengers doomsday",
  },
  {
    type: "ARTICLES",
    category: "NEWS • MOVIES",
    title: "Marvel Studios Remembers Patrick Stewart, Our Professor X",
    subtitle: "1 month ago",
    image: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/avengersinfinitywar_lob_crd_02_1.webp",
    page: "news",
    keywords: "news article patrick stewart professor x x-men",
  },
  {
    type: "ARTICLES",
    category: "NEWS • COMICS",
    title: "WEBTOON and Marvel Announce New Marvel Comics App at NYCC",
    subtitle: "Comics News",
    image: "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "news",
    keywords: "news article webtoon comics app",
  },
  {
    type: "ARTICLES",
    category: "NEWS • COMICS",
    title: "November 25's New Marvel Comics: The Full List",
    subtitle: "Comics News",
    image: "https://cdn.marvel.com/content/1x/musunset2026_com_mas_dsk_02.webp",
    fallbackImage: FALLBACK_IMAGE,
    page: "news",
    keywords: "news article new comics release list",
  },
];

export const SEARCH_CATALOG = [
  ...movieEntries,
  ...characterEntries,
  ...groupEntries,
  ...comicEntries,
  ...gameEntries,
  ...tvEntries,
  ...videoEntries,
  ...articleEntries,
];

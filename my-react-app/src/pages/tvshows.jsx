import React, { useState } from "react";
import "./tvshows.css";
import tvDisneyBanner from "../assets/tv-disney-banner.jpg";

const FALLBACK_TV_IMAGE =
  "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp";

const HERO_IMAGE =
  "https://cdn.marvel.com/content/1x/visionquest_lob_mas_dsk_01.jpg";
const HERO_FALLBACK =
  "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp";

const FEATURED_TV_SHOWS = [
  {
    id: "visionquest",
    title: "VisionQuest",
    year: "2026",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/visionquest_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    description:
      "Following the events of WandaVision, White Vision embarks on a quest to rediscover his memories and humanity.",
    url: "https://www.marvel.com/tv-shows",
  },
  {
    id: "xmen97-s2",
    title: "X-Men '97 | Season 2",
    year: "2026",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/xmen97s2_lob_crd_01.jpg",
    fallbackImage: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
    description:
      "The X-Men return in Season 2, facing new threats across time and confronting Apocalypse's rise.",
    url: "https://www.marvel.com/tv-shows",
  },
  {
    id: "punisher-special",
    title: "The Punisher: One Last Kill",
    year: "2026",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/thepunisheronelastkill_lob_crd_01.jpg",
    fallbackImage: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
    description:
      "Frank Castle returns in a gritty Marvel Television Special Presentation on Disney+.",
    url: "https://www.marvel.com/tv-shows",
  },
  {
    id: "daredevil-s2",
    title: "Daredevil: Born Again | Season 2",
    year: "2026",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/daredevilbornagains2_lob_crd_01.jpg",
    fallbackImage: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
    description:
      "Matt Murdock continues his fight for justice in Hell's Kitchen as Wilson Fisk tightens his grip on New York.",
    url: "https://www.marvel.com/tv-shows",
  },
  {
    id: "wonderman",
    title: "Wonder Man",
    year: "2026",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/wonderman_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    description:
      "Simon Williams navigates Hollywood and super powers in Marvel Television's new series.",
    url: "https://www.marvel.com/tv-shows",
  },
  {
    id: "marvel-zombies",
    title: "Marvel Zombies | Season 1",
    year: "2025",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/marvelzombies_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/ghostrider_lob_crd_01.webp",
    description:
      "A new generation of heroes battle an ever-spreading zombie scourge in an alternate Marvel Universe.",
    url: "https://www.marvel.com/tv-shows",
  },
];

const TV_NEWS_PAGES = {
  1: [
    {
      id: "tv-news-1",
      category: "TV SHOWS",
      title:
        "Meet the Maximoffs: Joe Locke Interviews His 'VisionQuest' Brother Ruaridh Mollica",
      image:
        "https://cdn.marvel.com/content/1x/agathaallalong_lob_crd_01.webp",
      fallbackImage:
        "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
      url: "https://www.marvel.com/tv-shows",
    },
    {
      id: "tv-news-2",
      category: "MOVIES",
      title:
        "Countdown to 'Avengers: Doomsday' with Marvel Movies and Shows on Disney+",
      image:
        "https://cdn.marvel.com/content/1x/countdowntoavengersdoomsdayofficialpodcast_lob_mas_dsk_01.webp",
      fallbackImage: FALLBACK_TV_IMAGE,
      url: "https://www.marvel.com/tv-shows",
    },
    {
      id: "tv-news-3",
      category: "TV SHOWS",
      title:
        "'VisionQuest' Creator Terry Matalas Breaks Down That Emotional Finale and James Spader's Dance Skills",
      image:
        "https://cdn.marvel.com/content/1x/avengersageofultron_lob_crd_03.webp",
      fallbackImage:
        "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
      url: "https://www.marvel.com/tv-shows",
    },
    {
      id: "tv-news-4",
      category: "TV SHOWS",
      title:
        "'VisionQuest' Cast and Showrunner Assemble for the Series Finale",
      image: "https://cdn.marvel.com/content/2x/dplus_lob_mas_dsk_05.webp",
      fallbackImage: FALLBACK_TV_IMAGE,
      url: "https://www.marvel.com/tv-shows",
    },
  ],
  2: [
    {
      id: "tv-news-5",
      category: "TV SHOWS",
      title: "Inside 'Daredevil: Born Again' Season 2 Action Sequences",
      image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
      fallbackImage: FALLBACK_TV_IMAGE,
      url: "https://www.marvel.com/tv-shows",
    },
    {
      id: "tv-news-6",
      category: "TV SHOWS",
      title: "X-Men '97 Season 2: New Mutants and Classic Villains Revealed",
      image: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
      fallbackImage: FALLBACK_TV_IMAGE,
      url: "https://www.marvel.com/tv-shows",
    },
    {
      id: "tv-news-7",
      category: "TV SHOWS",
      title: "Your Friendly Neighborhood Spider-Man Swings Into Season 2",
      image:
        "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
      fallbackImage: FALLBACK_TV_IMAGE,
      url: "https://www.marvel.com/tv-shows",
    },
    {
      id: "tv-news-8",
      category: "TV SHOWS",
      title: "Yahya Abdul-Mateen II Suits Up in 'Wonder Man' First Look",
      image:
        "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
      fallbackImage: FALLBACK_TV_IMAGE,
      url: "https://www.marvel.com/tv-shows",
    },
  ],
  3: [
    {
      id: "tv-news-9",
      category: "TV SHOWS",
      title: "How 'Agatha All Along' Expanded the Magic of the MCU",
      image:
        "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
      fallbackImage: FALLBACK_TV_IMAGE,
      url: "https://www.marvel.com/tv-shows",
    },
    {
      id: "tv-news-10",
      category: "TV SHOWS",
      title: "'Loki' Seasons 1 & 2: Revisiting the God of Stories",
      image:
        "https://cdn.marvel.com/content/1x/thorloveandthunder_lob_crd_04.webp",
      fallbackImage: FALLBACK_TV_IMAGE,
      url: "https://www.marvel.com/tv-shows",
    },
    {
      id: "tv-news-11",
      category: "TV SHOWS",
      title: "'Eyes of Wakanda' Explores Untold History of the Hatut Zaraze",
      image:
        "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
      fallbackImage: FALLBACK_TV_IMAGE,
      url: "https://www.marvel.com/tv-shows",
    },
    {
      id: "tv-news-12",
      category: "TV SHOWS",
      title: "Riri Williams Builds Her Legacy in 'Ironheart'",
      image: "https://cdn.marvel.com/content/1x/ironman_lob_crd_01_3.webp",
      fallbackImage: FALLBACK_TV_IMAGE,
      url: "https://www.marvel.com/tv-shows",
    },
  ],
};

const MARVEL_ON_DISNEY_PLUS = [
  {
    id: "dd-s3",
    title: "Daredevil: Born Again | Season 3",
    year: "2027",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/daredevilbornagains3_lob_crd_01.jpg",
    fallbackImage: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
  },
  {
    id: "fn-spidey-s2",
    title: "Your Friendly Neighborhood Spider-Man | Season 2",
    year: "2026",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/spider-mannowayhome_lob_crd_03.webp",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/spidermanbrandnewday_lob_crd_02.webp",
  },
  {
    id: "dplus-visionquest",
    title: "VisionQuest",
    year: "2026",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/visionquest_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
  },
  {
    id: "dplus-xmen97-s2",
    title: "X-Men '97 | Season 2",
    year: "2026",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/xmen97s2_lob_crd_01.jpg",
    fallbackImage: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
  },
  {
    id: "dplus-punisher",
    title: "The Punisher: One Last Kill",
    year: "2026",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/thepunisheronelastkill_lob_crd_01.jpg",
    fallbackImage: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
  },
  {
    id: "dplus-dd-s2",
    title: "Daredevil: Born Again | Season 2",
    year: "2026",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/daredevilbornagains2_lob_crd_01.jpg",
    fallbackImage: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
  },
  {
    id: "dplus-wonderman",
    title: "Wonder Man",
    year: "2026",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/wonderman_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
  },
  {
    id: "dplus-zombies",
    title: "Marvel Zombies | Season 1",
    year: "2025",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/marvelzombies_lob_crd_01.jpg",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/ghostrider_lob_crd_01.webp",
  },
  {
    id: "eyes-of-wakanda",
    title: "Eyes of Wakanda",
    year: "2025",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
    fallbackImage:
      "https://cdn.marvel.com/content/1x/blackpanther_lob_crd_01_4.webp",
  },
  {
    id: "ironheart",
    title: "Ironheart",
    year: "2025",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/ironman_lob_crd_01_3.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "dd-s1",
    title: "Daredevil: Born Again | Season 1",
    year: "2025",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "fn-spidey-s1",
    title: "Your Friendly Neighborhood Spider-Man | Season 1",
    year: "2025",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/spider-manhomecoming_lob_crd_01_3.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "whatif-s3",
    title: "What If...? | Season 3",
    year: "2024",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/avengerssecretwars_lob_crd_02.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "agatha",
    title: "Agatha All Along",
    year: "2024",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/darkphoenix_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "xmen97-s1",
    title: "X-Men '97 | Season 1",
    year: "2024",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "echo",
    title: "Echo",
    year: "2024",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/shangchi_lob_crd_07.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "whatif-s2",
    title: "What If...? | Season 2",
    year: "2023",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/avengersinfinitywar_lob_crd_02_1.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "loki-s2",
    title: "Loki | Season 2",
    year: "2023",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/thorloveandthunder_lob_crd_04.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "groot-s2",
    title: "I Am Groot | Season 2",
    year: "2023",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/guardiansofthegalaxyvol3_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "secret-invasion",
    title: "Secret Invasion",
    year: "2023",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/themarvels_lob_crd_05.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "gotg-holiday",
    title: "The Guardians of the Galaxy Holiday Special",
    year: "2022",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/guardiansofthegalaxyvol2_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "werewolf-by-night",
    title: "Werewolf By Night",
    year: "2022",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/ghostrider_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "she-hulk",
    title: "She-Hulk: Attorney-at-Law",
    year: "2022",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/theincrediblehulk_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "groot-s1",
    title: "I Am Groot | Season 1",
    year: "2022",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/guardiansofthegalaxy_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "ms-marvel",
    title: "Ms. Marvel",
    year: "2022",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "moon-knight",
    title: "Moon Knight",
    year: "2022",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "hawkeye",
    title: "Hawkeye",
    year: "2021",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/theavengers_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "whatif-s1",
    title: "What If...? | Season 1",
    year: "2021",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "loki-s1",
    title: "Loki | Season 1",
    year: "2021",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/thorthedarkworld_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "falcon-winter-soldier",
    title: "The Falcon and The Winter Soldier",
    year: "2021",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/captainamericacivilwar_lob_crd_01_9.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "wandavision",
    title: "WandaVision",
    year: "2021",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/avengersageofultron_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "legends",
    title: "Marvel Studios: Legends",
    year: "2021",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/avengersdoomsday_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
];

const NON_FICTION_DISNEY_PLUS = [
  {
    id: "stan-lee",
    title: "Stan Lee",
    year: "2023",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/spider-manintothespider-verse_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "mpower",
    title: "MPower",
    year: "2023",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/blackwidow_lob_crd_06.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "voices-rising",
    title: "Voices Rising: The Music of Wakanda Forever",
    year: "2023",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/blackpantherwakandaforever_lob_crd_06.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "assembled",
    title: "Marvel Studios: Assembled",
    year: "2021",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "behind-the-mask",
    title: "Marvel's Behind the Mask",
    year: "2021",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/spider-manfarfromhome_lob_crd_04_3.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "marvel-616",
    title: "Marvel's 616",
    year: "2020",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/thefantasticfourfirststeps_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "hero-project",
    title: "Marvel's Hero Project | Season 1",
    year: "2019",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/captainamericathefirstavenger_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
];

const MARVEL_SERIES_ON_DPLUS = [
  {
    id: "daredevil-2015",
    title: "Marvel's Daredevil",
    year: "2015",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/blade_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "defenders",
    title: "Marvel's The Defenders",
    year: "2017",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/thenewavengers_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "iron-fist",
    title: "Marvel's Iron Fist",
    year: "2017",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/shangchi_lob_crd_07.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "jessica-jones",
    title: "Marvel's Jessica Jones",
    year: "2015",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/blackwidow_lob_crd_06.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "luke-cage",
    title: "Marvel's Luke Cage",
    year: "2016",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/blackpanther_lob_crd_01_4.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "punisher-2017",
    title: "Marvel's The Punisher",
    year: "2017",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/venom_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "agent-carter",
    title: "Marvel's Agent Carter",
    year: "2015",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/captainamericathefirstavenger_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "agents-of-shield",
    title: "Marvel's Agents of S.H.I.E.L.D.",
    year: "2013",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/theavengers_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "inhumans",
    title: "Marvel's Inhumans",
    year: "2017",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/eternals_lob_crd_06.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
];

const MARVEL_ON_HULU = [
  {
    id: "hit-monkey-s2",
    title: "Marvel's Hit-Monkey | Season 2",
    year: "2024",
    network: "Hulu",
    image:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "hit-monkey-s1",
    title: "Marvel's Hit-Monkey | Season 1",
    year: "2021",
    network: "Hulu",
    image: "https://cdn.marvel.com/content/1x/deadpool2_lob_crd_02.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "modok",
    title: "Marvel's M.O.D.O.K.",
    year: "2021",
    network: "Hulu",
    image:
      "https://cdn.marvel.com/content/1x/ant-manandthewaspquantumania_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "runaways-s3",
    title: "Marvel's Runaways | Season 3",
    year: "2019",
    network: "Hulu",
    image: "https://cdn.marvel.com/content/1x/eternals_lob_crd_06.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "legion-s3",
    title: "Legion | Season 3",
    year: "2019",
    network: "FX / Hulu",
    image: "https://cdn.marvel.com/content/1x/darkphoenix_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "cloak-dagger-s2",
    title: "Marvel's Cloak & Dagger | Season 2",
    year: "2019",
    network: "Hulu",
    image:
      "https://cdn.marvel.com/content/1x/doctorstrange_lob_crd_01_6.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "runaways-s2",
    title: "Marvel's Runaways | Season 2",
    year: "2018",
    network: "Hulu",
    image: "https://cdn.marvel.com/content/1x/themarvels_lob_crd_05.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "the-gifted-s2",
    title: "The Gifted | Season 2",
    year: "2018",
    network: "Hulu",
    image: "https://cdn.marvel.com/content/1x/xmen_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "cloak-dagger-s1",
    title: "Marvel's Cloak & Dagger | Season 1",
    year: "2018",
    network: "Hulu",
    image: "https://cdn.marvel.com/content/1x/ant-manandthewasp_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "legion-s2",
    title: "Legion | Season 2",
    year: "2018",
    network: "FX / Hulu",
    image: "https://cdn.marvel.com/content/1x/logan_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "runaways-s1",
    title: "Marvel's Runaways | Season 1",
    year: "2017",
    network: "Hulu",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "legion-s1",
    title: "Legion | Season 1",
    year: "2017",
    network: "FX / Hulu",
    image:
      "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
];

const ANIMATION_SHOWS = [
  {
    id: "mightiest-friends",
    title: "Marvel's Avengers: Mightiest Friends",
    year: "2027",
    network: "Disney Jr. / Disney+",
    image: "https://cdn.marvel.com/content/1x/theavengers_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "lego-strange-tails",
    title: "LEGO Marvel Avengers: Strange Tails",
    year: "2025",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/doctorstrangeinthemultiverseofmadness_lob_crd_02_3.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "iron-man-friends",
    title: "Marvel's Iron Man and His Awesome Friends",
    year: "2025",
    network: "Disney Jr. / Disney+",
    image: "https://cdn.marvel.com/content/1x/ironman_lob_crd_01_3.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "lego-mission-demolition",
    title: "LEGO Marvel Avengers: Mission Demolition",
    year: "2024",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/deadpoolandwolverine_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "lego-code-red",
    title: "LEGO Marvel Avengers: Code Red",
    year: "2023",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/captainamericabravenewworld_lob_crd_05.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "moon-girl",
    title: "Marvel's Moon Girl and Devil Dinosaur",
    year: "2023",
    network: "Disney Channel / Disney+",
    image:
      "https://cdn.marvel.com/content/1x/spider-manintothespider-verse_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "spidey-friends",
    title: "Marvel's Spidey and his Amazing Friends",
    year: "2021",
    network: "Disney Jr. / Disney+",
    image:
      "https://cdn.marvel.com/content/1x/spider-manhomecoming_lob_crd_01_3.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "avengers-assemble",
    title: "Marvel's Avengers",
    year: "2013",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/avengersendgame_lob_crd_05_2.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "gotg-anim",
    title: "Marvel's Guardians of the Galaxy",
    year: "2015",
    network: "Disney+",
    image:
      "https://cdn.marvel.com/content/1x/guardiansofthegalaxy_lob_crd_03.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "marvel-rising",
    title: "Marvel Rising",
    year: "2018",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/captainmarvel_lob_crd_06.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
  {
    id: "marvel-spiderman-2017",
    title: "Marvel's Spider-Man",
    year: "2017",
    network: "Disney+",
    image: "https://cdn.marvel.com/content/1x/spider-man2_lob_crd_01.webp",
    fallbackImage: FALLBACK_TV_IMAGE,
  },
];

const SHOW_SECTIONS = [
  { heading: "MARVEL ON DISNEY+", items: MARVEL_ON_DISNEY_PLUS },
  { heading: "NON-FICTION DISNEY+", items: NON_FICTION_DISNEY_PLUS },
  { heading: "MARVEL SERIES ON D+", items: MARVEL_SERIES_ON_DPLUS },
  { heading: "MARVEL ON HULU", items: MARVEL_ON_HULU },
  { heading: "ANIMATION", items: ANIMATION_SHOWS },
];

const TvShowsPage = () => {
  const [newsPage, setNewsPage] = useState(1);
  const [selectedShow, setSelectedShow] = useState(null);

  const pageNumbers = [1, 2, 3, 4, 5];
  const activeNews =
    TV_NEWS_PAGES[newsPage] || TV_NEWS_PAGES[((newsPage - 1) % 3) + 1];

  const handleNextNewsPage = () => {
    setNewsPage((prev) => (prev >= 480 ? 1 : prev + 1));
  };

  return (
    <div className="tv-page">
      {/* Top Promo Strip */}
      <div className="tv-promo-strip">
        <span>STREAM VISIONQUEST EXCLUSIVELY ON</span>
        <span className="tv-promo-dplus">Disney+</span>
      </div>

      {/* Hero Banner */}
      <section className="tv-hero" aria-label="Marvel TV Shows Hero">
        <img
          src={HERO_IMAGE}
          alt="Marvel TV Shows - VisionQuest"
          className="tv-hero-bg"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = HERO_FALLBACK;
          }}
        />
        <div className="tv-hero-overlay" />
        <div className="tv-hero-content">
          <h1 className="tv-hero-title">TV SHOWS</h1>
          <p className="tv-hero-subtitle">
            Explore the characters and stories that shape Marvel TV!
          </p>
        </div>
      </section>

      {/* Featured TV Shows Overlapping Row (6 cards) */}
      <section
        className="tv-featured-section"
        aria-label="Featured Marvel TV Shows"
      >
        <div className="tv-featured-container">
          <div className="tv-featured-grid">
            {FEATURED_TV_SHOWS.map((show) => (
              <button
                key={show.id}
                type="button"
                className="tv-featured-card"
                onClick={() => setSelectedShow(show)}
              >
                <div className="tv-featured-poster-wrap">
                  <img
                    src={show.image}
                    alt={show.title}
                    className="tv-featured-poster"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        show.fallbackImage || FALLBACK_TV_IMAGE;
                    }}
                  />
                </div>
                <h3 className="tv-featured-title">{show.title}</h3>
                {show.year && <p className="tv-featured-year">{show.year}</p>}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Disney+ Banner */}
      <section
        className="tv-disney-banner"
        aria-label="Disney Plus Marvel Streaming"
      >
        <a
          href="https://www.disneyplus.com/brand/marvel"
          target="_blank"
          rel="noreferrer"
          className="tv-disney-banner-link"
        >
          <img
            src={tvDisneyBanner}
            alt="Disney+ A Universe of Super Heroes - Stream Now"
            className="tv-disney-banner-img"
          />
        </a>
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

      {/* Latest TV News */}
      <section className="tv-news-section" aria-label="Latest TV News">
        <div className="tv-section-inner">
          <h2 className="tv-section-heading">LATEST TV NEWS</h2>

          <div className="tv-news-grid">
            {activeNews.map((item) => (
              <a
                key={item.id}
                href="#tv-news"
                onClick={(e) => e.preventDefault()}
                className="tv-news-card"
              >
                <div className="tv-news-thumb-wrap">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="tv-news-thumb"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        item.fallbackImage || FALLBACK_TV_IMAGE;
                    }}
                  />
                </div>
                <p className="tv-news-category">{item.category}</p>
                <h3 className="tv-news-title">{item.title}</h3>
              </a>
            ))}
          </div>

          <nav className="tv-news-pagination" aria-label="TV news pagination">
            {pageNumbers.map((page) => (
              <button
                key={page}
                type="button"
                className={`tv-page-btn ${newsPage === page ? "active" : ""}`}
                onClick={() => setNewsPage(page)}
                aria-current={newsPage === page ? "page" : undefined}
              >
                {page}
              </button>
            ))}
            <span className="tv-page-ellipsis" aria-hidden="true">
              ...
            </span>
            <button
              type="button"
              className={`tv-page-btn ${newsPage === 480 ? "active" : ""}`}
              onClick={() => setNewsPage(480)}
              aria-current={newsPage === 480 ? "page" : undefined}
            >
              480
            </button>
            <button
              type="button"
              className="tv-next-btn"
              onClick={handleNextNewsPage}
            >
              NEXT &rsaquo;
            </button>
          </nav>
        </div>
      </section>

      {/* Show Catalog Sections */}
      {SHOW_SECTIONS.map((section) => (
        <section
          key={section.heading}
          className="tv-catalog-section"
          aria-label={section.heading}
        >
          <div className="tv-section-inner">
            <h2 className="tv-section-heading">{section.heading}</h2>

            <div className="tv-catalog-grid">
              {section.items.map((show) => (
                <button
                  key={show.id}
                  type="button"
                  className="tv-catalog-card"
                  onClick={() => setSelectedShow(show)}
                >
                  <div className="tv-catalog-poster-wrap">
                    <img
                      src={show.image}
                      alt={show.title}
                      className="tv-catalog-poster"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          show.fallbackImage || FALLBACK_TV_IMAGE;
                      }}
                    />
                  </div>
                  <h3 className="tv-catalog-title">{show.title}</h3>
                  {show.year && <p className="tv-catalog-year">{show.year}</p>}
                </button>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* TV Show Detail Modal */}
      {selectedShow && (
        <div
          className="tv-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedShow.title}
          onClick={() => setSelectedShow(null)}
        >
          <div
            className="tv-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="tv-modal-close"
              aria-label="Close show details"
              onClick={() => setSelectedShow(null)}
            >
              &times;
            </button>
            <div className="tv-modal-body">
              <div className="tv-modal-poster-wrap">
                <img
                  src={selectedShow.image}
                  alt={selectedShow.title}
                  className="tv-modal-poster"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      selectedShow.fallbackImage || FALLBACK_TV_IMAGE;
                  }}
                />
              </div>
              <div className="tv-modal-info">
                <span className="tv-modal-eyebrow">MARVEL TELEVISION</span>
                <h3 className="tv-modal-title">{selectedShow.title}</h3>
                <div className="tv-modal-meta">
                  {selectedShow.year && (
                    <span>
                      <strong>Release:</strong> {selectedShow.year}
                    </span>
                  )}
                  {selectedShow.network && (
                    <span>
                      <strong>Streaming On:</strong> {selectedShow.network}
                    </span>
                  )}
                </div>
                <p className="tv-modal-desc">
                  {selectedShow.description ||
                    `Stream ${selectedShow.title} and explore more Marvel Television stories.`}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedShow(null)}
                  className="tv-modal-cta"
                >
                  BACK TO TV SHOWS
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TvShowsPage;

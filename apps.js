// Lijst met apps die op de showcase-pagina getoond worden.
// Voeg een app toe door hieronder een object te kopiëren en aan te passen.
//
// Velden:
//   id          unieke korte naam (ook de map in media/)
//   name        naam van de app
//   type        "game" of "app" (gebruikt voor de filterknoppen)
//   status      korte statusregel, bv. "Speel in je browser" of "In ontwikkeling"
//   tagline     één korte zin
//   description paar zinnen uitleg
//   tags        lijst met trefwoorden
//   video       pad naar een korte demo-video, of een lijst met dezelfde video in meerdere
//               formaten (mp4 eerst, webm als terugval), bv. ["media/x/demo.mp4", "media/x/demo.webm"]
//   youtube     alternatief voor video: YouTube-video-id
//   poster      stilstaand beeld dat getoond wordt voordat de video speelt
//   screenshots lijst met afbeeldingen; zonder video worden ze als slideshow getoond
//   color       achtergrondkleur achter de telefoonbeelden
//   wide        true = liggende screenshots (16:9) in plaats van telefoonbeelden
//   links       knoppen onder het kaartje: { label, url }

window.APPS = [
  {
    id: "wordguesser",
    name: "Word Guesser",
    type: "game",
    status: "Speel in je browser",
    tagline: "Raad het verborgen woord in zes pogingen.",
    description:
      "Groen, geel en grijs vertellen hoe dichtbij je zit. Dagelijkse puzzel met scorebord, vrij spelen, op tijd en duels, in veel talen en met woordlengtes van 4 tot 8.",
    tags: ["Woordspel", "Web", "Android"],
    video: ["media/wordguesser/demo.mp4", "media/wordguesser/demo.webm"],
    poster: "media/wordguesser/poster.jpg",
    screenshots: ["media/wordguesser/screenshot.webp"],
    color: "#3f7d3a",
    links: [
      { label: "Speel", url: "https://abons.github.io/wordguesser/" },
      { label: "GitHub", url: "https://github.com/abons/wordguesser" },
    ],
  },
  {
    id: "wordfinder",
    name: "Woord Swiper",
    type: "game",
    status: "Speel in je browser",
    tagline: "Swipe letters op het wiel en vul de kruiswoordpuzzel.",
    description:
      "Alle woorden van een level komen uit één basiswoord. Geldige woorden die niet in het rooster staan zijn bonuswoorden en leveren munten op voor hints. Dagelijks level en een campagne.",
    tags: ["Woordspel", "Nederlands", "Web", "Android"],
    video: ["media/wordfinder/demo.mp4", "media/wordfinder/demo.webm"],
    poster: "media/wordfinder/poster.jpg",
    screenshots: ["media/wordfinder/swipe.webp", "media/wordfinder/campaign.webp"],
    color: "#4a8fc4",
    links: [
      { label: "Speel", url: "https://abons.github.io/wordfinder/" },
      { label: "GitHub", url: "https://github.com/abons/wordfinder" },
    ],
  },
  {
    id: "wordpuzzle",
    name: "Woord Puzzel",
    type: "game",
    status: "Speel in je browser",
    tagline: "Zweedse kruiswoordpuzzels met echte woordenboekdefinities.",
    description:
      "Elke puzzel wordt gegenereerd, elke aanwijzing is een echte definitie met het antwoord weggelaten. Eén dagpuzzel voor iedereen met een scorebord, plus vrij spelen in drie formaten.",
    tags: ["Kruiswoord", "Nederlands", "Web", "Android"],
    video: ["media/wordpuzzle/demo.mp4", "media/wordpuzzle/demo.webm"],
    poster: "media/wordpuzzle/poster.jpg",
    screenshots: ["media/wordpuzzle/puzzle.webp", "media/wordpuzzle/clues.webp"],
    color: "#5b6fb5",
    links: [
      { label: "Speel", url: "https://abons.github.io/wordpuzzle/" },
      { label: "GitHub", url: "https://github.com/abons/wordpuzzle" },
    ],
  },
  {
    id: "kinderwoordjes",
    name: "Kinderwoordjes",
    type: "app",
    status: "Gebruik in je browser",
    tagline: "Eerste Nederlandse woordjes voor peuters.",
    description:
      "Kies een categorie en zie een groot plaatje met het woord eronder. De eerste tik leest het woord voor, de tweede gaat naar het volgende. Installeerbaar en werkt offline.",
    tags: ["Kinderen", "Leren", "PWA"],
    video: ["media/kinderwoordjes/demo.mp4", "media/kinderwoordjes/demo.webm"],
    poster: "media/kinderwoordjes/poster.jpg",
    color: "#f2b441",
    links: [
      { label: "Open app", url: "https://abons.github.io/Kinderwoordjes/" },
      { label: "GitHub", url: "https://github.com/abons/Kinderwoordjes" },
    ],
  },
  {
    id: "e-charge",
    name: "e-charge",
    type: "app",
    status: "Gebruik in je browser",
    tagline: "Hoe lang laadt de Nissan Leaf aan het stopcontact?",
    description:
      "Rekenhulp van één scherm: laadtijd van je huidige naar je gewenste percentage, hoe laat hij klaar is, hoeveel kilometer erin zit en wat het kost met de stroomprijs per kwartier.",
    tags: ["Elektrisch rijden", "Rekenhulp", "PWA"],
    video: ["media/e-charge/demo.mp4", "media/e-charge/demo.webm"],
    poster: "media/e-charge/poster.jpg",
    screenshots: ["media/e-charge/planner.webp", "media/e-charge/laden.webp", "media/e-charge/uitleg.webp"],
    color: "#2f6f5e",
    links: [
      { label: "Open app", url: "https://abons.github.io/e-charge/" },
      { label: "GitHub", url: "https://github.com/abons/e-charge" },
    ],
  },
  {
    id: "volleybal",
    name: "Volleybal",
    type: "app",
    status: "Gebruik in je browser",
    tagline: "Je Nevobo-team, programma en stand op je telefoon.",
    description:
      "Zoek je team, bewaar het als favoriet en zet wedstrijden in je agenda, per wedstrijd of het hele team. Geef per wedstrijd aan of je komt en deel dat met je teamgenoten via een groep met code. Geen account, installeerbaar en werkt offline.",
    tags: ["Volleybal", "Nevobo", "PWA"],
    video: ["media/volleybal/demo.mp4", "media/volleybal/demo.webm"],
    poster: "media/volleybal/poster.jpg",
    screenshots: ["media/volleybal/programma.webp", "media/volleybal/uitslagen.webp", "media/volleybal/stand.webp"],
    color: "#1a2340",
    links: [
      { label: "Open app", url: "https://abons.github.io/Volleybal/" },
      { label: "GitHub", url: "https://github.com/abons/Volleybal" },
    ],
  },
  {
    id: "vocal",
    name: "Vocal",
    type: "app",
    status: "Zelf te draaien",
    tagline: "Neem je stem op en laat AI er geluiden en liedjes van maken.",
    description:
      "Kloon je stem uit een korte opname, zet opnames om naar jouw stem, laat die tekst uitspreken en maak liedjes met jouw zang. Alles draait lokaal op open-source modellen: geen externe stemdienst en je opnames blijven op je eigen machine.",
    tags: ["AI", "Stem", "Zelf-gehost"],
    screenshots: ["media/vocal/opnemen.webp", "media/vocal/stem-veranderen.webp", "media/vocal/liedjes.webp"],
    color: "#6d4fd6",
    links: [],
  },
  {
    id: "beasts",
    name: "Beasts",
    type: "game",
    status: "In ontwikkeling · Android",
    tagline: "Isometrisch dorpsspel in de geest van Beasts and Bumpkins.",
    description:
      "Bouw en onderhoud een dorp dat zich voedt met eigen akkers en kuddes. Oogst, verkoop in de winkels, bouw meer huizen en groei tot je het doel van het level haalt. Twaalf levels.",
    tags: ["Strategie", "Realtime", "Android"],
    screenshots: [
      "media/beasts/level-zes.webp",
      "media/beasts/groei-in-het-dorp.webp",
      "media/beasts/bouwplaats-vier-bouwers.webp",
      "media/beasts/vee-in-het-dorp.webp",
      "media/beasts/beginscherm.webp",
    ],
    color: "#7a9a3a",
    links: [{ label: "GitHub", url: "https://github.com/abons/beasts" }],
  },
  {
    id: "dorpsspel",
    name: "Dorpsspel",
    type: "game",
    status: "In ontwikkeling · pc en Android",
    tagline: "Realtime dorpsspel in 3D: van een kampvuur op een eiland naar een dorp.",
    description:
      "Begin met een handvol dorpelingen en een kampvuur. Bouw afdaken, kippenhokken, akkers en een molen, vang vis, overleef de winter en de bliksem. Eigen ontwerp en eigen missies, gebouwd in Godot.",
    tags: ["Strategie", "Realtime", "3D"],
    screenshots: [
      "media/dorpsspel/dorp.webp",
      "media/dorpsspel/nacht.webp",
      "media/dorpsspel/kamp.webp",
      "media/dorpsspel/bliksem.webp",
      "media/dorpsspel/kippen.webp",
    ],
    wide: true,
    color: "#4f7a3a",
    links: [],
  },
  {
    id: "bnb-remake",
    name: "Beasts & Bumpkins-remake",
    type: "game",
    status: "In ontwikkeling · pc",
    tagline: "Een 3D-remake van Beasts and Bumpkins (1998), missie voor missie.",
    description:
      "De missies van het origineel opnieuw opgebouwd in Godot: dorpen, gilden, zombies, tovenaars en vijandige buren, met nieuwe 3D-modellen, dag en nacht en seizoenen.",
    tags: ["Strategie", "Realtime", "3D"],
    screenshots: [
      "media/bnb-remake/dorp.webp",
      "media/bnb-remake/kerk.webp",
      "media/bnb-remake/nacht.webp",
      "media/bnb-remake/toren.webp",
      "media/bnb-remake/rivier.webp",
    ],
    wide: true,
    color: "#3a6a8a",
    links: [],
  },
  {
    id: "kwelder",
    name: "Kwelder",
    type: "game",
    status: "In ontwikkeling · Android",
    tagline: "Beurtgebaseerde 4X-strategie in de geest van Polytopia.",
    description:
      "Twee stammen op een archipel die uit één seed wordt gegenereerd. Verken in de mist, verover steden en win land terug op de zee: de kwelder waar het spel naar vernoemd is.",
    tags: ["Strategie", "4X", "Android"],
    screenshots: [
      "media/kwelder/eiland.webp",
      "media/kwelder/mist.webp",
      "media/kwelder/kwelder-voor.webp",
      "media/kwelder/kwelder-na.webp",
      "media/kwelder/stad-veroverd.webp",
    ],
    color: "#3d7ea6",
    links: [{ label: "GitHub", url: "https://github.com/abons/kwelder" }],
  },
  {
    id: "dndai",
    name: "DnDAI",
    type: "game",
    status: "In ontwikkeling · Android",
    tagline: "Een D&D-verhaalspel met een AI als dungeon master.",
    description:
      "Kies een verhaal en een personage en speel aan een virtuele tafel. De AI vertelt, handhaaft de regels en houdt je karakterblad bij; de dobbelstenen rol je zelf in de app.",
    tags: ["RPG", "AI", "Android"],
    screenshots: [
      "media/dndai/beginscherm.webp",
      "media/dndai/gevecht.webp",
      "media/dndai/dobbelsteen.webp",
      "media/dndai/suggesties.webp",
      "media/dndai/levelup.webp",
    ],
    color: "#7b4b94",
    links: [{ label: "GitHub", url: "https://github.com/abons/dndai" }],
  },
  {
    id: "fastlane",
    name: "Fast Lane",
    type: "game",
    status: "Binnenkort op Google Play",
    tagline: "Levenssimulatie in de geest van Jones in the Fast Lane.",
    description:
      "Loop door een gegenereerde stad en bouw in een beperkt aantal weken rijkdom, opleiding, geluk en carrière op. Speel tegen een AI-rivaal, samen op één telefoon of online tegen een ander.",
    tags: ["Simulatie", "Multiplayer", "Android"],
    screenshots: ["media/fastlane/map.webp", "media/fastlane/map-waren-klaar.webp", "media/fastlane/duel.webp"],
    color: "#c2603a",
    links: [{ label: "GitHub", url: "https://github.com/abons/fastlane" }],
  },
];

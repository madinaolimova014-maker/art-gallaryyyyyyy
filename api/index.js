// server.ts
import "dotenv/config";
import express from "express";
import path2 from "path";
import fs2 from "fs";
import { fileURLToPath } from "url";
import { ZodError } from "zod";

// server/store.ts
import fs from "fs";
import path from "path";

// server/data/seed.ts
var GENERATED_IMAGES = {
  heroSunlit: "/src/assets/images/hero_sunlit_window_1797934717133.jpg",
  starryNight: "/src/assets/images/artwork_starry_night_1797934717153.jpg",
  waterLilies: "/src/assets/images/artwork_water_lilies_1797934717148.jpg",
  renaissancePortrait: "/src/assets/images/artwork_renaissance_portrait_1797934718690.jpg",
  leonardoPortrait: "/src/assets/images/artist_leonardo_portrait_1797934718143.jpg",
  museumHall: "/src/assets/images/artwork_museum_hall_1797934719076.jpg"
};
var SEED_ARTISTS = [
  {
    id: "artist-leonardo",
    slug: "leonardo-da-vinci",
    name: "Leonardo da Vinci",
    birthDate: "15 Apr 1452",
    deathDate: "02 May 1519",
    birthPlace: "Vinci, Republic of Florence",
    deathPlace: "Clos Luc\xE9, Amboise, France",
    country: "Italy",
    movement: "High Renaissance",
    period: "Renaissance",
    bio: "Italian polymath of the High Renaissance whose work spanned painting, drawing, engineering, anatomy, optics, and architecture. Renowned for his mastery of sfumato and psychological subtlety.",
    quote: "Simplicity is the ultimate sophistication.",
    portraitUrl: GENERATED_IMAGES.leonardoPortrait,
    visual: { style: "renaissance", palette: ["#283124", "#6E5A3F", "#B69D72", "#171512"], motif: "figure" },
    featured: true,
    sortOrder: 1
  },
  {
    id: "artist-van-gogh",
    slug: "vincent-van-gogh",
    name: "Vincent van Gogh",
    birthDate: "30 Mar 1853",
    deathDate: "29 Jul 1890",
    birthPlace: "Zundert, Netherlands",
    deathPlace: "Auvers-sur-Oise, France",
    country: "Netherlands",
    movement: "Post-Impressionism",
    period: "19th Century",
    bio: "Dutch Post-Impressionist painter who created over 2,100 artworks in a decade, celebrated for expressive impasto brushwork, radiant color harmonies, and deep emotional immediacy.",
    quote: "I look at the stars and with all my being feel that I am a part of one of these stars.",
    portraitUrl: GENERATED_IMAGES.starryNight,
    visual: { style: "nocturne", palette: ["#1D3E78", "#3F6EA8", "#DFC05B", "#1C2434"], motif: "spiral" },
    featured: true,
    sortOrder: 2
  },
  {
    id: "artist-monet",
    slug: "claude-monet",
    name: "Claude Monet",
    birthDate: "14 Nov 1840",
    deathDate: "05 Dec 1926",
    birthPlace: "Paris, France",
    deathPlace: "Giverny, France",
    country: "France",
    movement: "Impressionism",
    period: "19th Century",
    bio: "Founder of French Impressionist painting whose devotion to plein air observation transformed modern art. His Giverny water garden inspired some of the most serene paintings in history.",
    quote: "Color is my day-long obsession, joy and torment.",
    portraitUrl: GENERATED_IMAGES.waterLilies,
    visual: { style: "watergarden", palette: ["#7E9B89", "#B9C8BE", "#E7CBD1", "#4C6458"], motif: "floral" },
    featured: true,
    sortOrder: 3
  },
  {
    id: "artist-anna-ancher",
    slug: "anna-ancher",
    name: "Anna Ancher",
    birthDate: "18 Aug 1859",
    deathDate: "15 Apr 1935",
    birthPlace: "Skagen, Denmark",
    deathPlace: "Skagen, Denmark",
    country: "Denmark",
    movement: "Impressionism",
    period: "19th Century",
    bio: "Leading Danish painter of the Skagen Painters colony, admired across Europe for her luminous sunlit interiors, intimate domestic scenes, and poetic treatment of northern daylight.",
    quote: "Sunlight through a blue curtain can hold an entire world of quiet colour.",
    portraitUrl: GENERATED_IMAGES.heroSunlit,
    visual: { style: "impressionism", palette: ["#91B3C9", "#E7E1CF", "#9CAE8E", "#E3CA79"], motif: "arch" },
    featured: true,
    sortOrder: 4
  },
  {
    id: "artist-vermeer",
    slug: "johannes-vermeer",
    name: "Johannes Vermeer",
    birthDate: "31 Oct 1632",
    deathDate: "15 Dec 1675",
    birthPlace: "Delft, Dutch Republic",
    deathPlace: "Delft, Dutch Republic",
    country: "Netherlands",
    movement: "Baroque",
    period: "17th Century",
    bio: "Dutch Golden Age master celebrated for rare, jewel-like domestic interiors illuminated by cool side windows, rendered with precious ultramarine lapis lazuli and translucent glazes.",
    quote: "Quiet light reveals the grace within ordinary rooms.",
    portraitUrl: null,
    visual: { style: "baroque", palette: ["#254E7A", "#D7B34B", "#E9E2D2", "#26231F"], motif: "figure" },
    featured: true,
    sortOrder: 5
  },
  {
    id: "artist-rembrandt",
    slug: "rembrandt-van-rijn",
    name: "Rembrandt van Rijn",
    birthDate: "15 Jul 1606",
    deathDate: "04 Oct 1669",
    birthPlace: "Leiden, Dutch Republic",
    deathPlace: "Amsterdam, Dutch Republic",
    country: "Netherlands",
    movement: "Baroque",
    period: "17th Century",
    bio: "Preeminent Dutch Golden Age painter and printmaker renowned for dramatic chiaroscuro lighting, deeply humane portraits, and nearly a hundred searching self-portraits.",
    quote: "Practice what you know, and it will help to make clear what now you do not know.",
    portraitUrl: null,
    visual: { style: "baroque", palette: ["#2E2116", "#8B6235", "#D6B076", "#18120E"], motif: "figure" },
    featured: true,
    sortOrder: 6
  },
  {
    id: "artist-michelangelo",
    slug: "michelangelo-buonarroti",
    name: "Michelangelo Buonarroti",
    birthDate: "06 Mar 1475",
    deathDate: "18 Feb 1564",
    birthPlace: "Caprese, Republic of Florence",
    deathPlace: "Rome, Papal States",
    country: "Italy",
    movement: "High Renaissance",
    period: "Renaissance",
    bio: "Florentine sculptor, painter, architect, and poet whose monumental vision defined Western art, crowned by the marble David and the sweeping frescoes of the Sistine Chapel ceiling.",
    quote: "I saw the angel in the marble and carved until I set him free.",
    portraitUrl: null,
    visual: { style: "renaissance", palette: ["#A68B6B", "#D9CBB5", "#5D4C3E", "#3A312A"], motif: "arch" },
    featured: true,
    sortOrder: 7
  },
  {
    id: "artist-picasso",
    slug: "pablo-picasso",
    name: "Pablo Picasso",
    birthDate: "25 Oct 1881",
    deathDate: "08 Apr 1973",
    birthPlace: "M\xE1laga, Spain",
    deathPlace: "Mougins, France",
    country: "Spain",
    movement: "Cubism",
    period: "Modern Era",
    bio: "Spanish painter and sculptor who co-founded Cubism and reshaped twentieth-century visual language through his Blue Period, Rose Period, analytic forms, and bold anti-war murals.",
    quote: "Every child is an artist. The problem is how to remain an artist once we grow up.",
    portraitUrl: null,
    visual: { style: "cubism", palette: ["#4A6A82", "#C9A882", "#E4DDD0", "#2E353A"], motif: "geometric" },
    featured: true,
    sortOrder: 8
  },
  {
    id: "artist-klimt",
    slug: "gustav-klimt",
    name: "Gustav Klimt",
    birthDate: "14 Jul 1862",
    deathDate: "06 Feb 1918",
    birthPlace: "Baumgarten, Austria",
    deathPlace: "Vienna, Austria",
    country: "Austria",
    movement: "Symbolism",
    period: "Modern Era",
    bio: "Austrian symbolist painter and leader of the Vienna Secession, celebrated for ornate gilded canvases combining Byzantine mosaic brilliance with sensuous flowing line.",
    quote: "Art is a line around your thoughts.",
    portraitUrl: null,
    visual: { style: "goldleaf", palette: ["#B9933C", "#E4CB7E", "#4F5A45", "#2F291E"], motif: "geometric" },
    featured: true,
    sortOrder: 9
  },
  {
    id: "artist-kahlo",
    slug: "frida-kahlo",
    name: "Frida Kahlo",
    birthDate: "06 Jul 1907",
    deathDate: "13 Jul 1954",
    birthPlace: "Coyoac\xE1n, Mexico City, Mexico",
    deathPlace: "Coyoac\xE1n, Mexico City, Mexico",
    country: "Mexico",
    movement: "Surrealism",
    period: "Modern Era",
    bio: "Mexican painter revered for fiercely intimate self-portraits weaving indigenous Mexican heritage, botanical symbolism, identity, resilience, and vivid poetic color.",
    quote: "I paint flowers so they will not die.",
    portraitUrl: null,
    visual: { style: "botanical", palette: ["#355E4B", "#B84A47", "#D6B159", "#243028"], motif: "floral" },
    featured: true,
    sortOrder: 10
  },
  {
    id: "artist-dali",
    slug: "salvador-dali",
    name: "Salvador Dal\xED",
    birthDate: "11 May 1904",
    deathDate: "23 Jan 1989",
    birthPlace: "Figueres, Catalonia, Spain",
    deathPlace: "Figueres, Catalonia, Spain",
    country: "Spain",
    movement: "Surrealism",
    period: "Modern Era",
    bio: "Spanish Surrealist virtuoso celebrated for dreamlike desert landscapes, uncanny precision, melting timepieces, and theatrical explorations of memory and perception.",
    quote: "Intelligence without ambition is a bird without wings.",
    portraitUrl: null,
    visual: { style: "surrealism", palette: ["#C9A46E", "#7FA1B5", "#463C34", "#E6CFA0"], motif: "horizon" },
    featured: false,
    sortOrder: 11
  },
  {
    id: "artist-botticelli",
    slug: "sandro-botticelli",
    name: "Sandro Botticelli",
    birthDate: "01 Mar 1445",
    deathDate: "17 May 1510",
    birthPlace: "Florence, Republic of Florence",
    deathPlace: "Florence, Republic of Florence",
    country: "Italy",
    movement: "Early Renaissance",
    period: "Renaissance",
    bio: "Florentine master of the Early Renaissance whose graceful linear rhythms, mythological allegories, and pale sea-foam palettes epitomize humanist beauty.",
    quote: "Grace moves where line and breeze agree.",
    portraitUrl: null,
    visual: { style: "renaissance", palette: ["#9EB8B3", "#DFC6A6", "#8DA27E", "#625648"], motif: "waves" },
    featured: false,
    sortOrder: 12
  },
  {
    id: "artist-raphael",
    slug: "raphael-sanzio",
    name: "Raphael",
    birthDate: "06 Apr 1483",
    deathDate: "06 Apr 1520",
    birthPlace: "Urbino, Italy",
    deathPlace: "Rome, Papal States",
    country: "Italy",
    movement: "High Renaissance",
    period: "Renaissance",
    bio: "High Renaissance painter and architect admired for serene clarity, harmonious composition, radiant frescoes in the Vatican Stanze, and luminous Madonnas.",
    quote: "To paint well is to balance heaven, architecture, and tenderness.",
    portraitUrl: null,
    visual: { style: "renaissance", palette: ["#6D8EAA", "#D8B99B", "#9E5C50", "#4D453B"], motif: "arch" },
    featured: false,
    sortOrder: 13
  },
  {
    id: "artist-degas",
    slug: "edgar-degas",
    name: "Edgar Degas",
    birthDate: "19 Jul 1834",
    deathDate: "27 Sep 1917",
    birthPlace: "Paris, France",
    deathPlace: "Paris, France",
    country: "France",
    movement: "Impressionism",
    period: "19th Century",
    bio: "French painter, sculptor, and pastelist renowned for asymmetric stage compositions capturing ballet dancers in rehearsal, warm footlights, and candid motion.",
    quote: "Art is not what you see, but what you make others see.",
    portraitUrl: null,
    visual: { style: "impressionism", palette: ["#D4B8A8", "#7D959C", "#E6DFD2", "#524943"], motif: "figure" },
    featured: false,
    sortOrder: 14
  },
  {
    id: "artist-manet",
    slug: "edouard-manet",
    name: "\xC9douard Manet",
    birthDate: "23 Jan 1832",
    deathDate: "30 Apr 1883",
    birthPlace: "Paris, France",
    deathPlace: "Paris, France",
    country: "France",
    movement: "Realism",
    period: "19th Century",
    bio: "Pivotal French modernist who bridged Realism and Impressionism by depicting contemporary Parisian caf\xE9s, gardens, and luminous coastal scenes with bold brushwork.",
    quote: "There are no lines in nature, only areas of colour.",
    portraitUrl: null,
    visual: { style: "impressionism", palette: ["#5A6A57", "#DFD5C3", "#A97A64", "#2F302D"], motif: "still-life" },
    featured: false,
    sortOrder: 15
  },
  {
    id: "artist-renoir",
    slug: "pierre-auguste-renoir",
    name: "Pierre-Auguste Renoir",
    birthDate: "25 Feb 1841",
    deathDate: "03 Dec 1919",
    birthPlace: "Limoges, France",
    deathPlace: "Cagnes-sur-Mer, France",
    country: "France",
    movement: "Impressionism",
    period: "19th Century",
    bio: "Leading French Impressionist celebrated for warm, joyful renderings of dappled sunlight filtering onto gardens, boating luncheons, and luminous portraits.",
    quote: "A painting should be a lovable thing, joyous and pretty.",
    portraitUrl: null,
    visual: { style: "impressionism", palette: ["#DFB4A0", "#7E94A8", "#C6D29E", "#57483F"], motif: "floral" },
    featured: false,
    sortOrder: 16
  },
  {
    id: "artist-matisse",
    slug: "henri-matisse",
    name: "Henri Matisse",
    birthDate: "31 Dec 1869",
    deathDate: "03 Nov 1954",
    birthPlace: "Le Cateau-Cambr\xE9sis, France",
    deathPlace: "Nice, France",
    country: "France",
    movement: "Fauvism",
    period: "Modern Era",
    bio: "French visual artist known for expressive color, fluid line drawing, Fauvist vibrancy, and late-career painted paper cut-outs uniting form and joy.",
    quote: "Creativity takes courage.",
    portraitUrl: null,
    visual: { style: "modern", palette: ["#4A7BA7", "#D67B58", "#7FA57C", "#EFE9DC"], motif: "floral" },
    featured: false,
    sortOrder: 17
  },
  {
    id: "artist-okeeffe",
    slug: "georgia-okeeffe",
    name: "Georgia O'Keeffe",
    birthDate: "15 Nov 1887",
    deathDate: "06 Mar 1986",
    birthPlace: "Sun Prairie, Wisconsin, USA",
    deathPlace: "Santa Fe, New Mexico, USA",
    country: "United States",
    movement: "Modernism",
    period: "Modern Era",
    bio: "Pioneer of American modernism celebrated for enlarged close-up blossoms, sun-bleached New Mexico landscapes, and serene abstractions of natural form.",
    quote: "I found I could say things with color and shapes that I could not say any other way.",
    portraitUrl: null,
    visual: { style: "botanical", palette: ["#DFD8CF", "#C9A5A2", "#97A894", "#6E5A4F"], motif: "floral" },
    featured: false,
    sortOrder: 18
  },
  {
    id: "artist-hokusai",
    slug: "katsushika-hokusai",
    name: "Katsushika Hokusai",
    birthDate: "31 Oct 1760",
    deathDate: "10 May 1849",
    birthPlace: "Edo (Tokyo), Japan",
    deathPlace: "Edo (Tokyo), Japan",
    country: "Japan",
    movement: "Ukiyo-e",
    period: "19th Century",
    bio: "Japanese ukiyo-e painter and woodblock printmaker famed for Thirty-Six Views of Mount Fuji, whose crisp Prussian-blue waves deeply influenced European Impressionists.",
    quote: "From the age of six I had a mania for drawing the shapes of things.",
    portraitUrl: null,
    visual: { style: "wave", palette: ["#1F4A73", "#7DA4B8", "#EAE2D0", "#B39972"], motif: "waves" },
    featured: false,
    sortOrder: 19
  },
  {
    id: "artist-cezanne",
    slug: "paul-cezanne",
    name: "Paul C\xE9zanne",
    birthDate: "19 Jan 1839",
    deathDate: "22 Oct 1906",
    birthPlace: "Aix-en-Provence, France",
    deathPlace: "Aix-en-Provence, France",
    country: "France",
    movement: "Post-Impressionism",
    period: "19th Century",
    bio: "Post-Impressionist master whose geometric planes and structured brushstrokes of Mont Sainte-Victoire and Proven\xE7al still lifes formed the bridge to Cubism.",
    quote: "Treat nature by means of the cylinder, the sphere, and the cone.",
    portraitUrl: null,
    visual: { style: "landscape", palette: ["#7B99AC", "#B5A87E", "#839871", "#5D564A"], motif: "horizon" },
    featured: false,
    sortOrder: 20
  },
  {
    id: "artist-caravaggio",
    slug: "michelangelo-merisi-da-caravaggio",
    name: "Caravaggio",
    birthDate: "29 Sep 1571",
    deathDate: "18 Jul 1610",
    birthPlace: "Milan, Italy",
    deathPlace: "Porto Ercole, Tuscany, Italy",
    country: "Italy",
    movement: "Baroque",
    period: "17th Century",
    bio: "Revolutionary Baroque master whose intense tenebrism, theatrical light beams, and uncompromising naturalism transformed European painting forever.",
    quote: "Truth lives where sudden light pierces the dark.",
    portraitUrl: null,
    visual: { style: "baroque", palette: ["#1F1814", "#9A5A3A", "#D6B985", "#3A2C22"], motif: "still-life" },
    featured: false,
    sortOrder: 21
  },
  {
    id: "artist-turner",
    slug: "j-m-w-turner",
    name: "J. M. W. Turner",
    birthDate: "23 Apr 1775",
    deathDate: "19 Dec 1851",
    birthPlace: "London, England",
    deathPlace: "Chelsea, London, England",
    country: "United Kingdom",
    movement: "Romanticism",
    period: "19th Century",
    bio: "English Romantic painter and watercolorist celebrated as the painter of light for luminous seascapes, golden storms, and atmospheric horizons foreshadowing abstraction.",
    quote: "The sun is God.",
    portraitUrl: null,
    visual: { style: "landscape", palette: ["#DFBA74", "#97A8B0", "#C9895B", "#4B5056"], motif: "sun" },
    featured: false,
    sortOrder: 22
  },
  {
    id: "artist-friedrich",
    slug: "caspar-david-friedrich",
    name: "Caspar David Friedrich",
    birthDate: "05 Sep 1774",
    deathDate: "07 May 1840",
    birthPlace: "Greifswald, Germany",
    deathPlace: "Dresden, Germany",
    country: "Germany",
    movement: "Romanticism",
    period: "19th Century",
    bio: "Foremost German Romantic landscape painter whose misty alpine vistas, moonlit harbors, and contemplative lone figures evoke quiet wonder before nature.",
    quote: "The artist should paint not only what he sees before him, but also what he sees within him.",
    portraitUrl: null,
    visual: { style: "landscape", palette: ["#6D7F85", "#B9C4C4", "#4B524C", "#D8CEB8"], motif: "horizon" },
    featured: false,
    sortOrder: 23
  },
  {
    id: "artist-gentileschi",
    slug: "artemisia-gentileschi",
    name: "Artemisia Gentileschi",
    birthDate: "08 Jul 1593",
    deathDate: "1653",
    birthPlace: "Rome, Papal States",
    deathPlace: "Naples, Italy",
    country: "Italy",
    movement: "Baroque",
    period: "17th Century",
    bio: "Celebrated Italian Baroque painter and first woman admitted to the Accademia di Arte del Disegno in Florence, renowned for commanding dramatic compositions.",
    quote: "I will show your illustrious lordship what a woman can do.",
    portraitUrl: null,
    visual: { style: "baroque", palette: ["#2F231E", "#9B4840", "#D4A85B", "#233040"], motif: "figure" },
    featured: false,
    sortOrder: 24
  },
  {
    id: "artist-munch",
    slug: "edvard-munch",
    name: "Edvard Munch",
    birthDate: "12 Dec 1863",
    deathDate: "23 Jan 1944",
    birthPlace: "\xC5dalsbruk, Norway",
    deathPlace: "Oslo, Norway",
    country: "Norway",
    movement: "Expressionism",
    period: "Modern Era",
    bio: "Norwegian Expressionist painter whose lyrical dusk skies, undulating fjord lines, and deeply psychological motifs profoundly shaped modern European art.",
    quote: "Nature is not only all that is visible to the eye; it also includes the inner pictures of the soul.",
    portraitUrl: null,
    visual: { style: "nocturne", palette: ["#C87B50", "#384D6B", "#DFBC6B", "#262C36"], motif: "waves" },
    featured: false,
    sortOrder: 25
  },
  {
    id: "artist-kandinsky",
    slug: "wassily-kandinsky",
    name: "Wassily Kandinsky",
    birthDate: "16 Dec 1866",
    deathDate: "13 Dec 1944",
    birthPlace: "Moscow, Russia",
    deathPlace: "Neuilly-sur-Seine, France",
    country: "Russia",
    movement: "Abstract Art",
    period: "Modern Era",
    bio: "Pioneering painter and art theorist widely credited with creating some of the first purely abstract compositions, likening pigments and lines to musical symphonies.",
    quote: "Color is the keyboard, the eyes are the harmonies, the soul is the piano.",
    portraitUrl: null,
    visual: { style: "abstract", palette: ["#4C7295", "#D6B152", "#B5634D", "#E8E2D4"], motif: "geometric" },
    featured: false,
    sortOrder: 26
  },
  {
    id: "artist-magritte",
    slug: "rene-magritte",
    name: "Ren\xE9 Magritte",
    birthDate: "21 Nov 1898",
    deathDate: "15 Aug 1967",
    birthPlace: "Lessines, Belgium",
    deathPlace: "Brussels, Belgium",
    country: "Belgium",
    movement: "Surrealism",
    period: "Modern Era",
    bio: "Belgian Surrealist master famed for witty, poetically serene paintings placing ordinary clouds, bowler hats, windows, and apples in mysterious juxtapositions.",
    quote: "Everything we see hides another thing.",
    portraitUrl: null,
    visual: { style: "surrealism", palette: ["#7FA3C2", "#E5ECEF", "#5E7C5A", "#2F363B"], motif: "arch" },
    featured: false,
    sortOrder: 27
  },
  {
    id: "artist-velazquez",
    slug: "diego-velazquez",
    name: "Diego Vel\xE1zquez",
    birthDate: "06 Jun 1599",
    deathDate: "06 Aug 1660",
    birthPlace: "Seville, Spain",
    deathPlace: "Madrid, Spain",
    country: "Spain",
    movement: "Baroque",
    period: "17th Century",
    bio: "Leading court painter of the Spanish Golden Age whose breathtaking tonal mastery and spatial layering in Las Meninas continue to inspire artists worldwide.",
    quote: "Light gives dignity to every quiet gesture.",
    portraitUrl: null,
    visual: { style: "baroque", palette: ["#4C3F34", "#9F866B", "#C7B8A2", "#261E18"], motif: "arch" },
    featured: false,
    sortOrder: 28
  },
  {
    id: "artist-seurat",
    slug: "georges-seurat",
    name: "Georges Seurat",
    birthDate: "02 Dec 1859",
    deathDate: "29 Mar 1891",
    birthPlace: "Paris, France",
    deathPlace: "Paris, France",
    country: "France",
    movement: "Post-Impressionism",
    period: "19th Century",
    bio: "French pioneer of Neo-Impressionism and Pointillism who composed shimmering sunlit parks and riverbanks from thousands of calibrated dots of pure pigment.",
    quote: "Originality depends only on the character of the drawing and the vision peculiar to each artist.",
    portraitUrl: null,
    visual: { style: "impressionism", palette: ["#829E73", "#96B2C9", "#DFD39E", "#5F715D"], motif: "horizon" },
    featured: false,
    sortOrder: 29
  },
  {
    id: "artist-sargent",
    slug: "john-singer-sargent",
    name: "John Singer Sargent",
    birthDate: "12 Jan 1856",
    deathDate: "14 Apr 1925",
    birthPlace: "Florence, Grand Duchy of Tuscany",
    deathPlace: "London, England",
    country: "United States",
    movement: "Realism",
    period: "19th Century",
    bio: "Cosmopolitan portraitist and luminous watercolorist acclaimed for fluid brushwork, shimmering silk drapery, and sun-dappled Venetian and alpine sketches.",
    quote: "You cannot do sketches enough. Sketch everything and keep your curiosity fresh.",
    portraitUrl: null,
    visual: { style: "impressionism", palette: ["#D8D2C6", "#8DA5B5", "#B59B78", "#44464A"], motif: "figure" },
    featured: false,
    sortOrder: 30
  },
  {
    id: "artist-morisot",
    slug: "berthe-morisot",
    name: "Berthe Morisot",
    birthDate: "14 Jan 1841",
    deathDate: "02 Mar 1895",
    birthPlace: "Bourges, France",
    deathPlace: "Paris, France",
    country: "France",
    movement: "Impressionism",
    period: "19th Century",
    bio: "Founding member of the Impressionist group praised for feathery silver-ivory brushwork, sunlit coastal gardens, and intimate family scenes.",
    quote: "My ambition is limited to the desire to capture something transient.",
    portraitUrl: null,
    visual: { style: "watergarden", palette: ["#DCE1DC", "#9DB0A8", "#D9BEB8", "#75827C"], motif: "floral" },
    featured: false,
    sortOrder: 31
  },
  {
    id: "artist-hopper",
    slug: "edward-hopper",
    name: "Edward Hopper",
    birthDate: "22 Jul 1882",
    deathDate: "15 May 1967",
    birthPlace: "Nyack, New York, USA",
    deathPlace: "New York City, USA",
    country: "United States",
    movement: "Realism",
    period: "Modern Era",
    bio: "American realist painter celebrated for geometric shafts of afternoon sunlight, coastal lighthouses, and poetic meditations on quiet modern solitude.",
    quote: "If I could say it in words there would be no reason to paint.",
    portraitUrl: null,
    visual: { style: "modern", palette: ["#4A696E", "#DFC58B", "#8C6248", "#263338"], motif: "arch" },
    featured: false,
    sortOrder: 32
  }
];
var nowIso = "2026-01-15T10:00:00.000Z";
var SEED_ARTWORKS = [
  {
    id: "art-starry-night",
    slug: "the-starry-night",
    title: "The Starry Night",
    artistId: "artist-van-gogh",
    artistName: "Vincent van Gogh",
    year: 1889,
    yearDisplay: "June 1889",
    period: "19th Century",
    movement: "Post-Impressionism",
    country: "Netherlands",
    medium: "Oil on canvas",
    dimensions: "73.7 \xD7 92.1 cm",
    location: "Museum of Modern Art, New York",
    description: "Painted from the east-facing window of Van Gogh\u2019s room at Saint-R\xE9my-de-Provence, turbulent cobalt clouds swirl around luminous stars above a quiet sleeping village.",
    historicalBackground: "Composed in June 1889 during Van Gogh\u2019s voluntary stay at the Saint-Paul-de-Mausole asylum. While the hills reflect the Alpilles visible from his room, the idealized steeple echoes his Dutch homeland.",
    interestingFacts: [
      "Van Gogh painted over 150 canvases during his single year in Saint-R\xE9my.",
      "The bright morning star visible beside the cypress tree is widely identified as Venus.",
      "Physicists have observed that the swirling eddies remarkably mirror natural fluid turbulence."
    ],
    quote: "I look at the stars and with all my being feel that I am a part of one of these stars.",
    imageUrl: GENERATED_IMAGES.starryNight,
    visual: { style: "nocturne", palette: ["#1D3E78", "#3F6EA8", "#DFC05B", "#1C2434"], motif: "spiral" },
    collectionIds: ["col-post-impressionism", "col-landscapes", "col-masterpieces"],
    popular: true,
    isLatest: true,
    createdAt: nowIso
  },
  {
    id: "art-water-lilies",
    slug: "water-lilies",
    title: "Water Lilies",
    artistId: "artist-monet",
    artistName: "Claude Monet",
    year: 1906,
    yearDisplay: "1906",
    period: "19th Century",
    movement: "Impressionism",
    country: "France",
    medium: "Oil on canvas",
    dimensions: "89.9 \xD7 94.1 cm",
    location: "Art Institute of Chicago",
    description: "By eliminating the horizon line, Monet immerses the viewer directly into the shimmering reflections of his lily pond at Giverny, blending sky, willow shadows, and floating blooms.",
    historicalBackground: "Part of a monumental series of roughly 250 oil paintings devoted to his carefully cultivated water garden in Normandy during the last three decades of his life.",
    interestingFacts: [
      "Monet diverted part of the Epte river to nourish the pond he lovingly tended.",
      "He worked on up to a dozen canvases simultaneously as the daylight shifted.",
      "These late reflections paved the way for twentieth-century abstract painting."
    ],
    quote: "I want to paint the air in which the bridge, the house, and the boat are to be found.",
    imageUrl: GENERATED_IMAGES.waterLilies,
    visual: { style: "watergarden", palette: ["#7E9B89", "#B9C8BE", "#E7CBD1", "#4C6458"], motif: "floral" },
    collectionIds: ["col-impressionism", "col-landscapes", "col-masterpieces"],
    popular: true,
    isLatest: true,
    createdAt: nowIso
  },
  {
    id: "art-mona-lisa",
    slug: "mona-lisa",
    title: "Mona Lisa",
    artistId: "artist-leonardo",
    artistName: "Leonardo da Vinci",
    year: 1503,
    yearDisplay: "c. 1503\u20131519",
    period: "Renaissance",
    movement: "High Renaissance",
    country: "Italy",
    medium: "Oil on poplar panel",
    dimensions: "77 \xD7 53 cm",
    location: "Mus\xE9e du Louvre, Paris",
    description: "A half-length portrait celebrated for its subtle sfumato transitions, enigmatic smile, pyramidal poise, and atmospheric winding valley receding into misty blue mountains.",
    historicalBackground: "Commissioned in Florence as a portrait of Lisa Gherardini, wife of merchant Francesco del Giocondo. Leonardo carried the panel with him to France, refining its delicate glazes until his final years.",
    interestingFacts: [
      "Infrared scans reveal multiple delicate revisions beneath the final veil of pigment.",
      "The Italian title, La Gioconda, plays on both her married name and \u201Cthe cheerful one.\u201D",
      "Painted on thin Lombardy poplar wood rather than stretched linen canvas."
    ],
    quote: "A good painter has two chief objects to paint: man and the intention of his soul.",
    imageUrl: GENERATED_IMAGES.renaissancePortrait,
    visual: { style: "renaissance", palette: ["#394235", "#8C7452", "#C9B38C", "#1D1A16"], motif: "figure" },
    collectionIds: ["col-renaissance", "col-portraits", "col-masterpieces"],
    popular: true,
    isLatest: true,
    createdAt: nowIso
  },
  {
    id: "art-sunlight-blue-room",
    slug: "sunlight-in-the-blue-room",
    title: "Sunlight in the Blue Room",
    artistId: "artist-anna-ancher",
    artistName: "Anna Ancher",
    year: 1891,
    yearDisplay: "1891",
    period: "19th Century",
    movement: "Impressionism",
    country: "Denmark",
    medium: "Oil on canvas",
    dimensions: "65.2 \xD7 58.8 cm",
    location: "Skagens Museum, Denmark",
    description: "Morning sunshine streams softly past pale azure linen curtains, warming lace drapery, wildflowers in blue porcelain, and quiet sage-green timber walls in Ancher\u2019s childhood home.",
    historicalBackground: "Created at Br\xF8ndums Hotel in Skagen, where northern coastal light met tranquil domestic architecture. Ancher often returned to this room to explore how sunlight shifts across blue pigment.",
    interestingFacts: [
      "The blue room belonged to Anna Ancher\u2019s grandmother at Br\xF8ndums Hotel.",
      "Ancher chose serene unpopulated interiors so light itself serves as the central subject.",
      "Her delicate northern palette anticipated modern Scandinavian design sensibilities."
    ],
    quote: "Light transforms even the simplest corner into a painted poem.",
    imageUrl: GENERATED_IMAGES.heroSunlit,
    visual: { style: "impressionism", palette: ["#91B3C9", "#E7E1CF", "#9CAE8E", "#E3CA79"], motif: "arch" },
    collectionIds: ["col-impressionism", "col-masterpieces"],
    popular: true,
    isLatest: true,
    createdAt: nowIso
  },
  {
    id: "art-lady-ermine",
    slug: "lady-with-an-ermine",
    title: "Lady with an Ermine",
    artistId: "artist-leonardo",
    artistName: "Leonardo da Vinci",
    year: 1489,
    yearDisplay: "c. 1489\u20131491",
    period: "Renaissance",
    movement: "High Renaissance",
    country: "Italy",
    medium: "Oil on walnut panel",
    dimensions: "54 \xD7 39 cm",
    location: "Czartoryski Museum, Krak\xF3w",
    description: "Cecilia Gallerani turns attentively in three-quarter poise holding a sinuous white ermine, uniting anatomical accuracy with delicate warmth and luminous dark ground.",
    historicalBackground: "Painted while Leonardo served Ludovico Sforza, Duke of Milan. The ermine alludes both to purity and to the Greek word gal\xEA, echoing Gallerani\u2019s surname.",
    interestingFacts: [
      "One of only four surviving female portraits painted by Leonardo da Vinci.",
      "Technical imaging shows Leonardo originally painted the portrait without the ermine.",
      "Her hand displays masterful tendon and knuckle observation drawn from anatomical study."
    ],
    quote: "Learning never exhausts the mind.",
    imageUrl: GENERATED_IMAGES.leonardoPortrait,
    visual: { style: "renaissance", palette: ["#252720", "#7D6041", "#D9C8AE", "#141210"], motif: "figure" },
    collectionIds: ["col-renaissance", "col-portraits", "col-masterpieces"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-last-supper",
    slug: "the-last-supper",
    title: "The Last Supper",
    artistId: "artist-leonardo",
    artistName: "Leonardo da Vinci",
    year: 1498,
    yearDisplay: "1495\u20131498",
    period: "Renaissance",
    movement: "High Renaissance",
    country: "Italy",
    medium: "Tempera and oil on gesso wall",
    dimensions: "460 \xD7 880 cm",
    location: "Santa Maria delle Grazie, Milan",
    description: "A monumental mural capturing exact psychological resonance across twelve figures gathered around a long linen table framed by classical coffered perspective.",
    historicalBackground: "Commissioned for the refectory of the Dominican convent in Milan. Leonardo experimented with dry-wall oil and tempera layers to achieve oil-like luminous depth.",
    interestingFacts: [
      "The vanishing point of the entire architectural ceiling converges behind the central head.",
      "Leonardo grouped the twelve disciples in balanced trios echoing musical chords.",
      "A careful restoration completed in 1999 recovered delicate original pigment tones."
    ],
    quote: "Details make perfection, and perfection is not a detail.",
    imageUrl: null,
    visual: { style: "renaissance", palette: ["#5A4F41", "#9EB0BE", "#D7C4A4", "#382E25"], motif: "arch" },
    collectionIds: ["col-renaissance", "col-masterpieces"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-sunflowers",
    slug: "sunflowers",
    title: "Sunflowers",
    artistId: "artist-van-gogh",
    artistName: "Vincent van Gogh",
    year: 1888,
    yearDisplay: "August 1888",
    period: "19th Century",
    movement: "Post-Impressionism",
    country: "Netherlands",
    medium: "Oil on canvas",
    dimensions: "92.1 \xD7 73 cm",
    location: "National Gallery, London",
    description: "A radiant symphony in chrome yellow, ochre, and muted olive, celebrating blossoms at every stage from tight bud to heavy seed head in an earthenware vase.",
    historicalBackground: "Created in Arles to decorate the Yellow House guest room ahead of Paul Gauguin\u2019s arrival. Van Gogh explored how nearly monochrome yellows could carry vast tonal nuance.",
    interestingFacts: [
      "Van Gogh painted five large versions featuring sunflowers in a vase during his Arles stay.",
      "He signed the vase itself rather than the corner of the canvas.",
      "The blossoms symbolize gratitude and friendship in Dutch visual tradition."
    ],
    quote: "What is done in love is done well.",
    imageUrl: null,
    visual: { style: "botanical", palette: ["#DFBC56", "#B58932", "#E8DEB7", "#5E6846"], motif: "floral" },
    collectionIds: ["col-post-impressionism", "col-masterpieces"],
    popular: true,
    isLatest: true,
    createdAt: nowIso
  },
  {
    id: "art-impression-sunrise",
    slug: "impression-sunrise",
    title: "Impression, Sunrise",
    artistId: "artist-monet",
    artistName: "Claude Monet",
    year: 1872,
    yearDisplay: "1872",
    period: "19th Century",
    movement: "Impressionism",
    country: "France",
    medium: "Oil on canvas",
    dimensions: "48 \xD7 63 cm",
    location: "Mus\xE9e Marmottan Monet, Paris",
    description: "A misty dawn over the port of Le Havre, where a glowing vermilion sun mirrors across cool slate-blue harbor ripples sketched in rapid atmospheric strokes.",
    historicalBackground: "Exhibited in April 1874 at the independent exhibition held in Nadar\u2019s Paris studio. Critic Louis Leroy playfully borrowed its title to coin the term \u201CImpressionism.\u201D",
    interestingFacts: [
      "Painted from a hotel window overlooking Le Havre harbor in a single morning session.",
      "In grayscale photography, the orange sun has almost the exact luminance of the mist around it.",
      "Historians used astronomical tide records to pinpoint its likely creation date to November 1872."
    ],
    quote: "Try to forget what objects you have before you \u2014 merely see a little square of blue.",
    imageUrl: null,
    visual: { style: "impressionism", palette: ["#6D8798", "#D97E56", "#C8CFD1", "#3E4C56"], motif: "sun" },
    collectionIds: ["col-impressionism", "col-landscapes", "col-masterpieces"],
    popular: true,
    isLatest: true,
    createdAt: nowIso
  },
  {
    id: "art-pearl-earring",
    slug: "girl-with-a-pearl-earring",
    title: "Girl with a Pearl Earring",
    artistId: "artist-vermeer",
    artistName: "Johannes Vermeer",
    year: 1665,
    yearDisplay: "c. 1665",
    period: "17th Century",
    movement: "Baroque",
    country: "Netherlands",
    medium: "Oil on canvas",
    dimensions: "44.5 \xD7 39 cm",
    location: "Mauritshuis, The Hague",
    description: "An intimate Dutch tronie capturing a young woman turning over her shoulder wearing an ultramarine turban and a luminous tear-shaped pearl gleaming against shadow.",
    historicalBackground: "Not a formal portrait of a specific patron, this tronie exemplifies seventeenth-century Dutch studies of costume, expression, and optical light.",
    interestingFacts: [
      "The iconic pearl is rendered using just two confident translucent strokes of lead white.",
      "Vermeer mixed costly imported lapis lazuli with lead white for the vibrant headscarf.",
      "The dark background originally carried a translucent green glaze over deep indigo."
    ],
    quote: "Two strokes of light can conjure a luminous pearl.",
    imageUrl: null,
    visual: { style: "baroque", palette: ["#1F4E7B", "#DFBE5D", "#EDE7DB", "#181816"], motif: "figure" },
    collectionIds: ["col-portraits", "col-baroque", "col-masterpieces"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-night-watch",
    slug: "the-night-watch",
    title: "The Night Watch",
    artistId: "artist-rembrandt",
    artistName: "Rembrandt van Rijn",
    year: 1642,
    yearDisplay: "1642",
    period: "17th Century",
    movement: "Baroque",
    country: "Netherlands",
    medium: "Oil on canvas",
    dimensions: "363 \xD7 437 cm",
    location: "Rijksmuseum, Amsterdam",
    description: "A dramatic civic militia group portrait bursting with motion, shafts of golden light, deep crimson sashes, and Rembrandt\u2019s signature sculptural layering of impasto.",
    historicalBackground: "Officially titled Militia Company of District II under the Command of Captain Frans Banninck Cocq, commissioned for Amsterdam\u2019s Kloveniersdoelen banquet hall.",
    interestingFacts: [
      "Centuries of darkened varnish led viewers to mistakenly assume it depicted a night scene.",
      "In 1715 edges of the canvas were trimmed so it could fit between two doors in Town Hall.",
      "The radiant young girl in gold carries a white bird as an emblem of the militia guild."
    ],
    quote: "Choose only one master \u2014 Nature.",
    imageUrl: null,
    visual: { style: "baroque", palette: ["#2B2118", "#A67A40", "#D9B97E", "#6D2F27"], motif: "figure" },
    collectionIds: ["col-baroque", "col-portraits", "col-masterpieces"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-birth-of-venus",
    slug: "the-birth-of-venus",
    title: "The Birth of Venus",
    artistId: "artist-botticelli",
    artistName: "Sandro Botticelli",
    year: 1485,
    yearDisplay: "c. 1484\u20131486",
    period: "Renaissance",
    movement: "Early Renaissance",
    country: "Italy",
    medium: "Tempera on canvas",
    dimensions: "172.5 \xD7 278.5 cm",
    location: "Uffizi Gallery, Florence",
    description: "A poetic vision of classical antiquity showing Venus rising upon a fluted scallop shell across pale sea foam as spring winds scatter delicate pink roses.",
    historicalBackground: "One of the earliest large-scale non-religious canvases produced in Renaissance Florence, celebrating humanist philosophy and lyrical grace.",
    interestingFacts: [
      "Botticelli applied fine touches of real gold leaf to highlights in hair, leaves, and drapery.",
      "The sea waves are simplified into delicate stylized V-shaped ripples reminiscent of manuscripts.",
      "Painted on two joined linen sheets coated with pale alabaster gesso."
    ],
    quote: "Beauty is the quiet harmony of nature and myth.",
    imageUrl: null,
    visual: { style: "renaissance", palette: ["#9EB8B3", "#E4CCB2", "#7E9472", "#C9A48A"], motif: "waves" },
    collectionIds: ["col-renaissance", "col-masterpieces"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-creation-adam",
    slug: "the-creation-of-adam",
    title: "The Creation of Adam",
    artistId: "artist-michelangelo",
    artistName: "Michelangelo Buonarroti",
    year: 1512,
    yearDisplay: "c. 1511\u20131512",
    period: "Renaissance",
    movement: "High Renaissance",
    country: "Italy",
    medium: "Fresco",
    dimensions: "280 \xD7 570 cm",
    location: "Sistine Chapel, Vatican City",
    description: "A sweeping fresco centering on the quiet electric interval between two outstretched hands, balancing monumental sculptural anatomy with delicate pastel skies.",
    historicalBackground: "The fourth panel in the sequence of Genesis scenes painted high across the vaulted ceiling of the Sistine Chapel under Pope Julius II.",
    interestingFacts: [
      "Michelangelo worked in buon fresco, applying pigment directly onto freshly laid wet plaster.",
      "The central gap between fingertips gives the entire composition its timeless tension.",
      "He completed the entire ceiling in four years despite considering himself primarily a sculptor."
    ],
    quote: "The greater danger for most of us lies not in setting our aim too high.",
    imageUrl: null,
    visual: { style: "renaissance", palette: ["#C9BBAA", "#8FA2B3", "#8E6856", "#DFD5C5"], motif: "arch" },
    collectionIds: ["col-renaissance", "col-masterpieces"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-school-athens",
    slug: "the-school-of-athens",
    title: "The School of Athens",
    artistId: "artist-raphael",
    artistName: "Raphael",
    year: 1511,
    yearDisplay: "1509\u20131511",
    period: "Renaissance",
    movement: "High Renaissance",
    country: "Italy",
    medium: "Fresco",
    dimensions: "500 \xD7 770 cm",
    location: "Apostolic Palace, Vatican City",
    description: "Soaring coffered barrel vaults frame the great philosophers of classical antiquity conversing beneath pale azure sky, expressing Renaissance confidence in reason and harmony.",
    historicalBackground: "Painted inside the Stanza della Segnatura as part of a four-wall fresco program symbolizing philosophy, theology, poetry, and justice.",
    interestingFacts: [
      "Plato\u2019s likeness is widely believed to pay tribute to Leonardo da Vinci.",
      "Raphael discreetly included his own self-portrait peering out near the right arch.",
      "The monumental architecture echoes Donato Bramante\u2019s contemporary design for St. Peter\u2019s."
    ],
    quote: "Measure and light turn thought into architecture.",
    imageUrl: null,
    visual: { style: "renaissance", palette: ["#C8B59B", "#6D92B0", "#965A4C", "#564E46"], motif: "arch" },
    collectionIds: ["col-renaissance"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-the-kiss",
    slug: "the-kiss",
    title: "The Kiss",
    artistId: "artist-klimt",
    artistName: "Gustav Klimt",
    year: 1908,
    yearDisplay: "1907\u20131908",
    period: "Modern Era",
    movement: "Symbolism",
    country: "Austria",
    medium: "Oil and gold leaf on canvas",
    dimensions: "180 \xD7 180 cm",
    location: "\xD6sterreichische Galerie Belvedere, Vienna",
    description: "Two embracing silhouettes dissolve into a luminous mosaic tapestry of rectangles, spirals, meadow blooms, and genuine gold leaf suspended over quiet emerald grass.",
    historicalBackground: "Created at the height of Klimt\u2019s Golden Phase, immediately acquired by the Austrian Ministry of Education after its 1908 Kunstschau exhibition in Vienna.",
    interestingFacts: [
      "Klimt used square 180 \xD7 180 cm canvas symmetry to evoke calm timeless stability.",
      "He combined gold leaf, silver, and platinum flecks with dense floral oils.",
      "The geometric rectangles contrast subtly with softer concentric ovals symbolizing unity."
    ],
    quote: "Whoever wants to know something about me ought to look carefully at my pictures.",
    imageUrl: null,
    visual: { style: "goldleaf", palette: ["#C49C3D", "#EAD286", "#566448", "#2E261A"], motif: "geometric" },
    collectionIds: ["col-modern", "col-portraits", "col-masterpieces"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-persistence-memory",
    slug: "the-persistence-of-memory",
    title: "The Persistence of Memory",
    artistId: "artist-dali",
    artistName: "Salvador Dal\xED",
    year: 1931,
    yearDisplay: "1931",
    period: "Modern Era",
    movement: "Surrealism",
    country: "Spain",
    medium: "Oil on canvas",
    dimensions: "24 \xD7 33 cm",
    location: "Museum of Modern Art, New York",
    description: "Soft pocket watches drape languidly across a sunlit Catalan cliffside and dry olive branch, inviting reflection on dreams, memory, and the elasticity of time.",
    historicalBackground: "Painted in 1931 when Dal\xED was twenty-seven, the luminous bay cliffs behind the dreamscape depict Cap de Creus near his birthplace in Catalonia.",
    interestingFacts: [
      "Surprisingly intimate in scale \u2014 only slightly larger than a standard sheet of paper.",
      "Dal\xED called his meticulous realistic method \u201Chand-painted dream photographs.\u201D",
      "He humorously claimed the melting watches were inspired by Camembert softening in the sun."
    ],
    quote: "Time is soft in the landscape of dreams.",
    imageUrl: null,
    visual: { style: "surrealism", palette: ["#C8A675", "#7EA2BA", "#3C362E", "#DFC99B"], motif: "horizon" },
    collectionIds: ["col-surrealism", "col-landscapes", "col-masterpieces"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-two-fridas",
    slug: "the-two-fridas",
    title: "The Two Fridas",
    artistId: "artist-kahlo",
    artistName: "Frida Kahlo",
    year: 1939,
    yearDisplay: "1939",
    period: "Modern Era",
    movement: "Surrealism",
    country: "Mexico",
    medium: "Oil on canvas",
    dimensions: "173.5 \xD7 173 cm",
    location: "Museo de Arte Moderno, Mexico City",
    description: "A deeply poetic double self-portrait seating Kahlo\u2019s European lace self beside her traditional Tehuana self beneath a brooding slate-gray storm sky, holding hands.",
    historicalBackground: "Painted in 1939 during a period of personal transformation, exploring duality, heritage, vulnerability, and quiet inner solidarity.",
    interestingFacts: [
      "It is the largest painting Frida Kahlo ever created.",
      "Their joined hands form a balanced visual bridge uniting both cultural identities.",
      "Botanical lace detailing draws directly from classic nineteenth-century Mexican retablos."
    ],
    quote: "At the end of the day, we can endure much more than we think we can.",
    imageUrl: null,
    visual: { style: "botanical", palette: ["#4A6C59", "#B9544D", "#D9CFC1", "#5D666E"], motif: "figure" },
    collectionIds: ["col-surrealism", "col-portraits"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-guernica-study",
    slug: "weeping-woman",
    title: "The Weeping Woman",
    artistId: "artist-picasso",
    artistName: "Pablo Picasso",
    year: 1937,
    yearDisplay: "1937",
    period: "Modern Era",
    movement: "Cubism",
    country: "Spain",
    medium: "Oil on canvas",
    dimensions: "60 \xD7 49 cm",
    location: "Tate Modern, London",
    description: "Fractured angular facets and bold chromatic planes turn portrait geometry into raw empathy, extending the emotional dialogue begun in Picasso\u2019s mural Guernica.",
    historicalBackground: "Created in Paris in October 1937 as the culmination of an intensive series depicting Dora Maar, reflecting sorrow and human resilience during the Spanish Civil War.",
    interestingFacts: [
      "Picasso shifted abruptly from austere monochrome greys to luminous yellow, emerald, and blue.",
      "Both profile and frontal perspectives appear simultaneously across the face.",
      "The handkerchief acts as a faceted prism gathering tears and light."
    ],
    quote: "Art washes away from the soul the dust of everyday life.",
    imageUrl: null,
    visual: { style: "cubism", palette: ["#3C6382", "#C9A258", "#8F4D42", "#647C5E"], motif: "geometric" },
    collectionIds: ["col-modern", "col-portraits"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-great-wave",
    slug: "the-great-wave-off-kanagawa",
    title: "The Great Wave off Kanagawa",
    artistId: "artist-hokusai",
    artistName: "Katsushika Hokusai",
    year: 1831,
    yearDisplay: "c. 1831",
    period: "19th Century",
    movement: "Ukiyo-e",
    country: "Japan",
    medium: "Polychrome woodblock print",
    dimensions: "25.7 \xD7 37.8 cm",
    location: "Metropolitan Museum of Art, New York",
    description: "A towering crest of Prussian-blue ocean foam arches over fragile wooden fishing boats while distant snow-crowned Mount Fuji rests serenely along the horizon.",
    historicalBackground: "Opening plate of Hokusai\u2019s celebrated woodblock series Thirty-Six Views of Mount Fuji, printed when the artist was around seventy years old.",
    interestingFacts: [
      "Hokusai adopted newly imported European Prussian blue ink to achieve lasting depth.",
      "Mount Fuji deliberately echoes the curving silhouette of a tiny foreground wave.",
      "The crisp composition inspired Claude Debussy\u2019s orchestral piece La Mer."
    ],
    quote: "The wave rises to frame the stillness of the mountain.",
    imageUrl: null,
    visual: { style: "wave", palette: ["#1E4970", "#81A9BD", "#EFE7D4", "#C4AD88"], motif: "waves" },
    collectionIds: ["col-landscapes", "col-masterpieces"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-sunday-afternoon",
    slug: "la-grande-jatte",
    title: "A Sunday Afternoon on the Island of La Grande Jatte",
    artistId: "artist-seurat",
    artistName: "Georges Seurat",
    year: 1886,
    yearDisplay: "1884\u20131886",
    period: "19th Century",
    movement: "Post-Impressionism",
    country: "France",
    medium: "Oil on canvas",
    dimensions: "207.5 \xD7 308.1 cm",
    location: "Art Institute of Chicago",
    description: "Strolling Parisians rest beside the Seine under tall arching elms, built meticulously from shimmering juxtaposed dots of optical color that blend inside the viewer\u2019s eye.",
    historicalBackground: "Shown at the final Impressionist exhibition in 1886, instantly sparking the Neo-Impressionist movement grounded in color optics and serene classical rhythm.",
    interestingFacts: [
      "Seurat spent two full years completing roughly 3.4 million individual dots.",
      "He executed over sixty preparatory oil sketches directly on the riverbank.",
      "The painted border itself shifts complementary hues to intensify the central lawn."
    ],
    quote: "Some say they see poetry in my paintings; I see only harmony of light.",
    imageUrl: null,
    visual: { style: "impressionism", palette: ["#7F9B6E", "#97B4C9", "#E2D29B", "#546652"], motif: "horizon" },
    collectionIds: ["col-post-impressionism", "col-landscapes"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-mont-sainte-victoire",
    slug: "mont-sainte-victoire",
    title: "Mont Sainte-Victoire",
    artistId: "artist-cezanne",
    artistName: "Paul C\xE9zanne",
    year: 1904,
    yearDisplay: "1902\u20131904",
    period: "19th Century",
    movement: "Post-Impressionism",
    country: "France",
    medium: "Oil on canvas",
    dimensions: "73 \xD7 91.9 cm",
    location: "Philadelphia Museum of Art",
    description: "Angular patches of warm ochre, sage pine, and soft cerulean interlock to construct the beloved Proven\xE7al limestone mountain rising cleanly against sunlit sky.",
    historicalBackground: "C\xE9zanne painted Mont Sainte-Victoire more than eighty times from the hills outside Aix-en-Provence, simplifying atmospheric perspective into architectural color planes.",
    interestingFacts: [
      "Sky hues subtly echo across the fields below to unify the whole surface.",
      "Both Pablo Picasso and Henri Matisse called C\xE9zanne \u201Cthe father of us all.\u201D",
      "Small patches of raw cream canvas breathe intentionally between brushstrokes."
    ],
    quote: "I want to make of Impressionism something solid and enduring like museum art.",
    imageUrl: null,
    visual: { style: "landscape", palette: ["#7F9FB2", "#C2B180", "#7D966E", "#585148"], motif: "horizon" },
    collectionIds: ["col-post-impressionism", "col-landscapes"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-wanderer-fog",
    slug: "wanderer-above-the-sea-of-fog",
    title: "Wanderer above the Sea of Fog",
    artistId: "artist-friedrich",
    artistName: "Caspar David Friedrich",
    year: 1818,
    yearDisplay: "c. 1818",
    period: "19th Century",
    movement: "Romanticism",
    country: "Germany",
    medium: "Oil on canvas",
    dimensions: "94.8 \xD7 74.8 cm",
    location: "Kunsthalle Hamburg",
    description: "A lone figure seen from behind gazes across jagged sandstone ridges dissolving beneath rolling silver mist, inviting the viewer to share the silent expanse.",
    historicalBackground: "Composed in Dresden from field sketches gathered in the Elbe Sandstone Mountains, embodying the Romantic ideal of R\xFCckenfigur contemplation.",
    interestingFacts: [
      "By hiding the traveler\u2019s face, Friedrich invites every visitor to step inside the view.",
      "The misty ridges combine real peaks from several distinct hikes in Saxony.",
      "Soft pearl-grey washes create atmospheric stillness across the center."
    ],
    quote: "Close your bodily eye so that you may see your picture first with the spiritual eye.",
    imageUrl: null,
    visual: { style: "landscape", palette: ["#6D7F85", "#CBD3D2", "#3F4742", "#A89F8D"], motif: "horizon" },
    collectionIds: ["col-landscapes"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-fighting-temeraire",
    slug: "the-fighting-temeraire",
    title: "The Fighting Temeraire",
    artistId: "artist-turner",
    artistName: "J. M. W. Turner",
    year: 1839,
    yearDisplay: "1839",
    period: "19th Century",
    movement: "Romanticism",
    country: "United Kingdom",
    medium: "Oil on canvas",
    dimensions: "90.7 \xD7 121.6 cm",
    location: "National Gallery, London",
    description: "A pale golden ghost of a tall warship drifts along the Thames toward twilight, escorted beneath glowing apricot clouds and a silver crescent moon.",
    historicalBackground: "Painted as a poignant farewell to the age of sail as steam tugboats ushered historic wooden vessels to their final berth.",
    interestingFacts: [
      "Turner balanced warm sunset embers directly against cool twilight reflections.",
      "The canvas was famously voted Britain\u2019s favorite painting in a 2005 poll.",
      "Pure luminous strokes dissolve rigid outlines into atmospheric poetry."
    ],
    quote: "I paint light, not mere masts.",
    imageUrl: null,
    visual: { style: "landscape", palette: ["#DFB468", "#8EA4B2", "#C2744C", "#4E535B"], motif: "sun" },
    collectionIds: ["col-landscapes"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-ballet-class",
    slug: "the-ballet-class",
    title: "The Ballet Class",
    artistId: "artist-degas",
    artistName: "Edgar Degas",
    year: 1874,
    yearDisplay: "1871\u20131874",
    period: "19th Century",
    movement: "Impressionism",
    country: "France",
    medium: "Oil on canvas",
    dimensions: "85 \xD7 75 cm",
    location: "Mus\xE9e d\u2019Orsay, Paris",
    description: "Young dancers pause and adjust silk ribbons beneath tall Parisian rehearsal windows while the ballet master keeps gentle time beside a tall mirror.",
    historicalBackground: "Degas was drawn less to dazzling stage premieres than to quiet discipline, diagonal floorboards, and subtle posture during daily practice.",
    interestingFacts: [
      "Off-center perspective borrowed directly from Japanese woodblock prints.",
      "Pastel rose sashes and cool window daylight harmonize the muted room.",
      "Degas painted more than 1,500 studies exploring dancers in rehearsal."
    ],
    quote: "Nothing in art must seem to be chance, not even movement.",
    imageUrl: null,
    visual: { style: "impressionism", palette: ["#DAC4B4", "#869BA1", "#EFE8DC", "#5C5048"], motif: "figure" },
    collectionIds: ["col-impressionism"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-bar-folies",
    slug: "a-bar-at-the-folies-bergere",
    title: "A Bar at the Folies-Berg\xE8re",
    artistId: "artist-manet",
    artistName: "\xC9douard Manet",
    year: 1882,
    yearDisplay: "1882",
    period: "19th Century",
    movement: "Realism",
    country: "France",
    medium: "Oil on canvas",
    dimensions: "96 \xD7 130 cm",
    location: "Courtauld Gallery, London",
    description: "A composed barmaid gazes quietly outward behind a marble counter glistening with glass decanters, tangerines, and blooms while chandeliers sparkle in the mirror behind her.",
    historicalBackground: "Manet\u2019s final major work, exhibited at the Paris Salon of 1882 just a year before his death.",
    interestingFacts: [
      "The mirror reflection intentionally shifts perspective to evoke quiet psychological distance.",
      "Fruit and crystal on the marble ledge form one of Manet\u2019s finest still lifes.",
      "The luminous crowd behind her dissolves into painterly gold and indigo flecks."
    ],
    quote: "Sincerity gives to a work of art the quality of permanence.",
    imageUrl: null,
    visual: { style: "impressionism", palette: ["#4A545E", "#D8C7A8", "#A96B52", "#DFD8CC"], motif: "still-life" },
    collectionIds: ["col-impressionism", "col-portraits"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-moulin-galette",
    slug: "bal-du-moulin-de-la-galette",
    title: "Dance at Le Moulin de la Galette",
    artistId: "artist-renoir",
    artistName: "Pierre-Auguste Renoir",
    year: 1876,
    yearDisplay: "1876",
    period: "19th Century",
    movement: "Impressionism",
    country: "France",
    medium: "Oil on canvas",
    dimensions: "131 \xD7 175 cm",
    location: "Mus\xE9e d\u2019Orsay, Paris",
    description: "Dappled golden afternoon sunlight dances across straw hats, velvet ribbons, and smiling friends beneath chestnut trees in Montmartre.",
    historicalBackground: "Painted directly inside the lively hilltop garden pavilion in Montmartre where Renoir\u2019s friends posed among local Sunday visitors.",
    interestingFacts: [
      "Renoir deliberately omitted pure black, rendering shadows in rich violet-blue.",
      "It stands among the quintessential celebrations of joyful Parisian Impressionism.",
      "Soft feathery brushstrokes unite light patches across faces, sleeves, and gravel."
    ],
    quote: "There are enough unpleasant things in the world without creating more.",
    imageUrl: null,
    visual: { style: "impressionism", palette: ["#D6A98F", "#6F88A8", "#CAD39D", "#4A433D"], motif: "floral" },
    collectionIds: ["col-impressionism"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-dance-matisse",
    slug: "the-red-studio",
    title: "The Red Studio",
    artistId: "artist-matisse",
    artistName: "Henri Matisse",
    year: 1911,
    yearDisplay: "1911",
    period: "Modern Era",
    movement: "Fauvism",
    country: "France",
    medium: "Oil on canvas",
    dimensions: "181 \xD7 219.1 cm",
    location: "Museum of Modern Art, New York",
    description: "A daring Venetian-red monochrome interior floats Matisse\u2019s own framed paintings, ceramics, and studio chair across seamless architectural stillness.",
    historicalBackground: "Created at Issy-les-Moulineaux outside Paris, transforming perspective by painting floor and walls in a unified warm Venetian earth wash.",
    interestingFacts: [
      "Matisse originally painted the room blue-grey before boldly washing it over in Venetian red.",
      "Every tiny framed painting inside the canvas represents a real work by Matisse.",
      "Fine unpainted lines trace the furniture edges like luminous gold chalk."
    ],
    quote: "Exactitude is not truth.",
    imageUrl: null,
    visual: { style: "modern", palette: ["#A64C3F", "#DFC69B", "#6A8B73", "#2E2522"], motif: "still-life" },
    collectionIds: ["col-modern"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-white-iris",
    slug: "jimson-weed-white-flower",
    title: "Jimson Weed / White Flower No. 1",
    artistId: "artist-okeeffe",
    artistName: "Georgia O\u2019Keeffe",
    year: 1932,
    yearDisplay: "1932",
    period: "Modern Era",
    movement: "Modernism",
    country: "United States",
    medium: "Oil on canvas",
    dimensions: "121.9 \xD7 101.6 cm",
    location: "Crystal Bridges Museum, Arkansas",
    description: "Silky unfurling ivory petals fill the entire field with serene monumental scale, balancing pale morning mist tones against deep sage botanical leaves.",
    historicalBackground: "Painted in New Mexico where desert flora flourished beside O\u2019Keeffe\u2019s courtyard wall, inspiring close-up studies celebrating stillness and scale.",
    interestingFacts: [
      "O\u2019Keeffe magnified blossoms so hurried city viewers would stop and truly see them.",
      "Smooth feathered edges lend the petals an almost marble-like calm.",
      "The composition balances pure radial symmetry with organic folded shadows."
    ],
    quote: "Nobody sees a flower really; it is so small. We haven\u2019t time.",
    imageUrl: null,
    visual: { style: "botanical", palette: ["#E8E3DA", "#B8C4B4", "#869A82", "#C9B2A8"], motif: "floral" },
    collectionIds: ["col-modern"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-son-of-man",
    slug: "the-son-of-man",
    title: "The Son of Man",
    artistId: "artist-magritte",
    artistName: "Ren\xE9 Magritte",
    year: 1964,
    yearDisplay: "1964",
    period: "Modern Era",
    movement: "Surrealism",
    country: "Belgium",
    medium: "Oil on canvas",
    dimensions: "116 \xD7 89 cm",
    location: "Private Collection",
    description: "A composed figure in overcoat and bowler hat stands before a low stone seawall and quiet overcast sky, his face playfully veiled behind a hovering crisp green apple.",
    historicalBackground: "Originally commissioned as a self-portrait, Magritte transformed the assignment into an enduring philosophical meditation on curiosity and the unseen.",
    interestingFacts: [
      "Just a glimpse of the left eye peeks past the floating apple edge.",
      "Muted slate sea and pale cloud tones echo classic Belgian coastal skies.",
      "Magritte\u2019s bowler hat motif recurs in over fifty of his finest compositions."
    ],
    quote: "There is an interest in that which is hidden and which the visible does not show us.",
    imageUrl: null,
    visual: { style: "surrealism", palette: ["#8EA8BD", "#DFE4E8", "#5E884E", "#2F3336"], motif: "figure" },
    collectionIds: ["col-surrealism", "col-portraits"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-scream",
    slug: "the-scream",
    title: "The Scream",
    artistId: "artist-munch",
    artistName: "Edvard Munch",
    year: 1893,
    yearDisplay: "1893",
    period: "Modern Era",
    movement: "Expressionism",
    country: "Norway",
    medium: "Oil, tempera, and pastel on cardboard",
    dimensions: "91 \xD7 73.5 cm",
    location: "National Museum, Oslo",
    description: "Ribbons of amber, coral, and deep fjord indigo sweep dramatically across the horizon above a steep wooden pier, conveying intense lyrical resonance.",
    historicalBackground: "Inspired by a twilight walk overlooking the Oslo Fjord when volcanic dust painted the northern sky in extraordinary swirling bands of crimson and gold.",
    interestingFacts: [
      "Munch created four distinct versions across oil, tempera, and pastel.",
      "The swirling fjord backdrop depicts the real Ekeberg hill overlooking Oslo.",
      "Warm sky bands contrast sharply against cool deep Prussian water."
    ],
    quote: "From my rotting body, flowers shall grow and I am in them.",
    imageUrl: null,
    visual: { style: "nocturne", palette: ["#C96C42", "#3A4F6B", "#E5B85A", "#262C36"], motif: "waves" },
    collectionIds: ["col-modern", "col-masterpieces"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-composition-viii",
    slug: "composition-viii",
    title: "Composition VIII",
    artistId: "artist-kandinsky",
    artistName: "Wassily Kandinsky",
    year: 1923,
    yearDisplay: "1923",
    period: "Modern Era",
    movement: "Abstract Art",
    country: "Russia",
    medium: "Oil on canvas",
    dimensions: "140 \xD7 201 cm",
    location: "Solomon R. Guggenheim Museum, New York",
    description: "Crisp intersecting diagonals, floating concentric spheres, and delicate checkerboard motifs orchestrate pure visual music across a pale parchment field.",
    historicalBackground: "Painted during Kandinsky\u2019s teaching years at the Bauhaus in Weimar, marking a transition from free lyrical curves toward balanced geometric precision.",
    interestingFacts: [
      "Kandinsky regarded the prominent top-left black circle as a resonant bass drum note.",
      "The painter possessed synesthesia, perceiving musical tones when observing pigments.",
      "The airy cream ground makes colorful geometric lines appear suspended in space."
    ],
    quote: "The circle is the synthesis of the greatest oppositions.",
    imageUrl: null,
    visual: { style: "abstract", palette: ["#EFEAE0", "#3F698F", "#D4A847", "#B35D4B"], motif: "geometric" },
    collectionIds: ["col-modern"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-las-meninas",
    slug: "las-meninas",
    title: "Las Meninas",
    artistId: "artist-velazquez",
    artistName: "Diego Vel\xE1zquez",
    year: 1656,
    yearDisplay: "1656",
    period: "17th Century",
    movement: "Baroque",
    country: "Spain",
    medium: "Oil on canvas",
    dimensions: "318 \xD7 276 cm",
    location: "Museo del Prado, Madrid",
    description: "A breathtaking layered royal studio scene placing Infanta Margaret Theresa, attendants, a quiet mastiff, and Vel\xE1zquez himself amid glowing shafts of Madrid light.",
    historicalBackground: "Painted inside the Royal Alc\xE1zar of Madrid, celebrating both royal presence and the intellectual nobility of painting as a fine art.",
    interestingFacts: [
      "Vel\xE1zquez stands beside a colossal canvas turned away from our view.",
      "The distant sunlit doorway frames the chamber\u2019s exact perspective center.",
      "Even at close range, silk sparkles resolve into remarkably loose daring strokes."
    ],
    quote: "I paint the air itself between the viewer and the canvas.",
    imageUrl: null,
    visual: { style: "baroque", palette: ["#3C332B", "#A38B70", "#CEC1AC", "#221C16"], motif: "arch" },
    collectionIds: ["col-baroque", "col-portraits", "col-masterpieces"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-calling-matthew",
    slug: "the-calling-of-saint-matthew",
    title: "The Calling of Saint Matthew",
    artistId: "artist-caravaggio",
    artistName: "Caravaggio",
    year: 1600,
    yearDisplay: "1599\u20131600",
    period: "17th Century",
    movement: "Baroque",
    country: "Italy",
    medium: "Oil on canvas",
    dimensions: "322 \xD7 340 cm",
    location: "San Luigi dei Francesi, Rome",
    description: "A sharp golden shaft of high window light slices obliquely across a shadowy Roman room, illuminating surprised faces, velvet doublets, and outstretched hands.",
    historicalBackground: "Caravaggio\u2019s first major public commission in Rome, catapulting his dramatic naturalism to immediate international renown.",
    interestingFacts: [
      "The light enters from the exact angle of the real chapel window above the canvas.",
      "The subjects wear contemporary late-sixteenth-century Roman attire.",
      "Scholars still affectionately debate which seated figure is pointing at himself."
    ],
    quote: "Shadow gives voice to every silver beam.",
    imageUrl: null,
    visual: { style: "baroque", palette: ["#1B1410", "#8F5838", "#D7B97E", "#3A2C22"], motif: "arch" },
    collectionIds: ["col-baroque"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-self-portrait-lute",
    slug: "self-portrait-as-the-allegory-of-painting",
    title: "Self-Portrait as the Allegory of Painting",
    artistId: "artist-gentileschi",
    artistName: "Artemisia Gentileschi",
    year: 1639,
    yearDisplay: "c. 1638\u20131639",
    period: "17th Century",
    movement: "Baroque",
    country: "Italy",
    medium: "Oil on canvas",
    dimensions: "98.6 \xD7 75.2 cm",
    location: "Royal Collection, Windsor",
    description: "Seen in dynamic diagonal motion with raised brush and poised palette, Gentileschi unites self-portraiture with the classical personification of Painting itself.",
    historicalBackground: "Created during her residency in London at the invitation of King Charles I, pairing confident brushwork with rich sage-gold silk sheen.",
    interestingFacts: [
      "Only a female painter could combine self-portrait and the female allegory La Pittura in one image.",
      "Her dark curls and pendant mask directly reflect Cesare Ripa\u2019s famous Iconologia.",
      "Rich shimmering satin folds reflect the subtle tonal poise of Baroque masters."
    ],
    quote: "A brush held steadily speaks louder than silence.",
    imageUrl: null,
    visual: { style: "baroque", palette: ["#2F2821", "#5D6E52", "#CCA663", "#8E493C"], motif: "figure" },
    collectionIds: ["col-baroque", "col-portraits"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-the-cradle",
    slug: "the-cradle",
    title: "The Cradle",
    artistId: "artist-morisot",
    artistName: "Berthe Morisot",
    year: 1872,
    yearDisplay: "1872",
    period: "19th Century",
    movement: "Impressionism",
    country: "France",
    medium: "Oil on canvas",
    dimensions: "56 \xD7 46 cm",
    location: "Mus\xE9e d\u2019Orsay, Paris",
    description: "A quiet mother watches over her sleeping infant veiled behind gauzy ivory muslin drapery, joined visually by a delicate curving diagonal line of tender care.",
    historicalBackground: "Shown at the very first Impressionist exhibition of 1874, admired immediately by critics for its luminous delicacy and emotional restraint.",
    interestingFacts: [
      "The sitter is Morisot\u2019s sister Edma with her newborn daughter Blanche.",
      "A single delicate blush-rose ribbon anchors the airy cream-and-silver composition.",
      "Acquired directly by the Louvre in 1930, cementing Morisot\u2019s museum legacy."
    ],
    quote: "Light reveals tenderness in the quietest hours.",
    imageUrl: null,
    visual: { style: "watergarden", palette: ["#E2E2DA", "#9CB0A8", "#D8BEB7", "#5D6864"], motif: "figure" },
    collectionIds: ["col-impressionism", "col-portraits"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-carnation-lily",
    slug: "carnation-lily-lily-rose",
    title: "Carnation, Lily, Lily, Rose",
    artistId: "artist-sargent",
    artistName: "John Singer Sargent",
    year: 1886,
    yearDisplay: "1885\u20131886",
    period: "19th Century",
    movement: "Realism",
    country: "United States",
    medium: "Oil on canvas",
    dimensions: "174 \xD7 153.7 cm",
    location: "Tate Britain, London",
    description: "Two young girls in crisp white dresses kindle warm glowing paper lanterns nestled amidst twilight garden lilies, pale roses, and sage meadow grass.",
    historicalBackground: "Painted strictly during the fleeting fifteen minutes of dusk over two consecutive English summers in the Cotswolds village of Broadway.",
    interestingFacts: [
      "The contrast between cool fading twilight blue and glowing amber lanterns gives it timeless magic.",
      "Sargent kept easels ready in the garden every evening to race the sunset.",
      "The title quotes a popular nineteenth-century garden song."
    ],
    quote: "Twilight holds two lights at once: cool sky and warm lantern.",
    imageUrl: null,
    visual: { style: "impressionism", palette: ["#859C8C", "#DFB66A", "#ECE7DD", "#C48E82"], motif: "floral" },
    collectionIds: ["col-impressionism", "col-landscapes"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-nighthawks",
    slug: "nighthawks",
    title: "Nighthawks",
    artistId: "artist-hopper",
    artistName: "Edward Hopper",
    year: 1942,
    yearDisplay: "1942",
    period: "Modern Era",
    movement: "Realism",
    country: "United States",
    medium: "Oil on canvas",
    dimensions: "84.1 \xD7 152.4 cm",
    location: "Art Institute of Chicago",
    description: "A luminous curved corner diner radiates warm pale-yellow fluorescent light across deserted deep-teal city sidewalks after midnight.",
    historicalBackground: "Inspired by a diner along Greenwich Avenue in New York, pairing stark geometric planes with quiet cinematic stillness.",
    interestingFacts: [
      "The glass storefront shows no visible door leading outside, intensifying calm isolation.",
      "Hopper\u2019s wife Jo kept meticulous sketchbooks naming every character in the scene.",
      "The warm interior glow complements the cool slate-green night tones."
    ],
    quote: "Great art is the outward expression of an inner life in the artist.",
    imageUrl: null,
    visual: { style: "modern", palette: ["#2F4A4E", "#E3C884", "#8B5E42", "#1C282B"], motif: "arch" },
    collectionIds: ["col-modern"],
    popular: true,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-vitruvian-study",
    slug: "virgin-of-the-rocks",
    title: "Virgin of the Rocks",
    artistId: "artist-leonardo",
    artistName: "Leonardo da Vinci",
    year: 1486,
    yearDisplay: "1483\u20131486",
    period: "Renaissance",
    movement: "High Renaissance",
    country: "Italy",
    medium: "Oil on panel",
    dimensions: "199 \xD7 122 cm",
    location: "Mus\xE9e du Louvre, Paris",
    description: "Botanically precise wildflowers and mossy limestone caverns frame serene softly lit figures arranged in a classical Renaissance pyramid.",
    historicalBackground: "Commissioned by the Confraternity of the Immaculate Conception in Milan, showcasing Leonardo\u2019s geological and botanical notebooks translated directly into oil glazes.",
    interestingFacts: [
      "Every iris, columbine, and fern in the foreground is rendered with scientific fidelity.",
      "Leonardo used overlapping mist-filled grotto arches to invent unprecedented depth.",
      "A second celebrated version hangs today in London\u2019s National Gallery."
    ],
    quote: "Nature is the source of all true knowledge.",
    imageUrl: null,
    visual: { style: "renaissance", palette: ["#2E3B33", "#6A7B6D", "#C5B18C", "#1A1C19"], motif: "arch" },
    collectionIds: ["col-renaissance"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-bedroom-arles",
    slug: "bedroom-in-arles",
    title: "Bedroom in Arles",
    artistId: "artist-van-gogh",
    artistName: "Vincent van Gogh",
    year: 1888,
    yearDisplay: "October 1888",
    period: "19th Century",
    movement: "Post-Impressionism",
    country: "Netherlands",
    medium: "Oil on canvas",
    dimensions: "72 \xD7 90 cm",
    location: "Van Gogh Museum, Amsterdam",
    description: "Van Gogh\u2019s tranquil sunlit bedroom rendered in lilac-blue walls, pale butter oak furniture, and warm terracotta tiles meant to convey absolute rest.",
    historicalBackground: "Painted inside the Yellow House in Arles with deliberately flattened Japanese-inspired outlines and gentle complementary tones.",
    interestingFacts: [
      "The walls appear bright blue today, though pigment analysis shows they were originally soft lavender.",
      "Van Gogh painted three nearly identical versions for family and keepsakes.",
      "Two tiny portraits hanging above the bed represent close friends of the painter."
    ],
    quote: "Color here is to do everything, giving by its simplification a grander style to things.",
    imageUrl: null,
    visual: { style: "impressionism", palette: ["#7E9BC2", "#DEC069", "#A86248", "#5E7C64"], motif: "arch" },
    collectionIds: ["col-post-impressionism"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-bridge-giverny",
    slug: "the-japanese-footbridge",
    title: "The Japanese Footbridge",
    artistId: "artist-monet",
    artistName: "Claude Monet",
    year: 1899,
    yearDisplay: "1899",
    period: "19th Century",
    movement: "Impressionism",
    country: "France",
    medium: "Oil on canvas",
    dimensions: "81.3 \xD7 101.6 cm",
    location: "Metropolitan Museum of Art, New York",
    description: "An arched sage-green timber footbridge spans calm water lilies framed beneath luminous curtains of weeping willow fronds in high summer.",
    historicalBackground: "Modeled directly after Japanese ukiyo-e bridge prints Monet collected throughout his life at Giverny.",
    interestingFacts: [
      "Monet painted this beloved wooden bridge eighteen times in 1899 alone.",
      "The bridge still stands across the lily pond at Giverny today.",
      "Dense layered greens shift smoothly from sunlit chartreuse to deep emerald shade."
    ],
    quote: "My finest masterpiece is my garden.",
    imageUrl: null,
    visual: { style: "watergarden", palette: ["#6D8C70", "#A4BC9D", "#E2C9CF", "#425948"], motif: "arch" },
    collectionIds: ["col-impressionism", "col-landscapes"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-primavera",
    slug: "primavera",
    title: "Primavera",
    artistId: "artist-botticelli",
    artistName: "Sandro Botticelli",
    year: 1482,
    yearDisplay: "c. 1477\u20131482",
    period: "Renaissance",
    movement: "Early Renaissance",
    country: "Italy",
    medium: "Tempera on panel",
    dimensions: "202 \xD7 314 cm",
    location: "Uffizi Gallery, Florence",
    description: "A serene orange grove carpeted with hundreds of individually recognizable Tuscan wildflowers hosts graceful classical figures ushering in eternal spring.",
    historicalBackground: "Commissioned for the Medici family townhouse in Florence, celebrated equally by art historians and botanists alike.",
    interestingFacts: [
      "Botanists have identified over 190 real blooming Tuscan plant species in the grass.",
      "Delicate transparent white gowns highlight Botticelli\u2019s poetic command of flowing line.",
      "Bright citrus blossoms balance the deep forest-green laurel canopy."
    ],
    quote: "Spring breathes softly through every petal and fold.",
    imageUrl: null,
    visual: { style: "botanical", palette: ["#394D3A", "#DFD3B9", "#C88D56", "#7F9675"], motif: "floral" },
    collectionIds: ["col-renaissance"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  },
  {
    id: "art-astronomer",
    slug: "the-astronomer",
    title: "The Astronomer",
    artistId: "artist-vermeer",
    artistName: "Johannes Vermeer",
    year: 1668,
    yearDisplay: "c. 1668",
    period: "17th Century",
    movement: "Baroque",
    country: "Netherlands",
    medium: "Oil on canvas",
    dimensions: "51 \xD7 45 cm",
    location: "Mus\xE9e du Louvre, Paris",
    description: "Cool morning window light glides across a scholar\u2019s silk robe, velvet table rug, and celestial globe, capturing quiet Enlightenment curiosity.",
    historicalBackground: "A companion painting to Vermeer\u2019s The Geographer, believed to depict scientist Antonie van Leeuwenhoek or a fellow Delft scholar.",
    interestingFacts: [
      "The depicted celestial globe accurately matches a 1600 edition crafted by Jodocus Hondius.",
      "Soft dust-filled daylight enters from a leaded stained-glass pane.",
      "Every wooden edge and brass arc radiates quiet precision."
    ],
    quote: "To study the heavens is to listen to stillness.",
    imageUrl: null,
    visual: { style: "baroque", palette: ["#3A5168", "#C6A364", "#DED6C4", "#262420"], motif: "sun" },
    collectionIds: ["col-baroque"],
    popular: false,
    isLatest: false,
    createdAt: nowIso
  }
];
var SEED_COLLECTIONS = [
  {
    id: "col-masterpieces",
    slug: "famous-masterpieces",
    title: "Famous Masterpieces",
    subtitle: "Iconic works spanning six centuries",
    description: "Our anchor exhibition gathering the museum\u2019s most celebrated canvases \u2014 from Renaissance panels to luminous Impressionist gardens and nocturnal skies.",
    curatorialNote: "Selected to trace how light, proportion, and human empathy evolved across Europe, Asia, and the Americas.",
    coverImageUrl: GENERATED_IMAGES.starryNight,
    visual: { style: "nocturne", palette: ["#1D3E78", "#3F6EA8", "#DFC05B", "#1C2434"], motif: "spiral" },
    artworkIds: ["art-starry-night", "art-water-lilies", "art-mona-lisa", "art-sunlight-blue-room", "art-lady-ermine", "art-sunflowers", "art-pearl-earring", "art-the-kiss", "art-great-wave", "art-las-meninas"],
    featured: true,
    sortOrder: 1
  },
  {
    id: "col-renaissance",
    slug: "renaissance-art",
    title: "Renaissance Art",
    subtitle: "Harmony, perspective, and humanism",
    description: "Explore Italian workshops where Leonardo da Vinci, Michelangelo, Raphael, and Botticelli mastered geometry, sfumato, and anatomical truth.",
    curatorialNote: "Presented alongside botanical and architectural drawings illuminating the rebirth of classical proportion.",
    coverImageUrl: GENERATED_IMAGES.renaissancePortrait,
    visual: { style: "renaissance", palette: ["#394235", "#8C7452", "#C9B38C", "#1D1A16"], motif: "arch" },
    artworkIds: ["art-mona-lisa", "art-lady-ermine", "art-last-supper", "art-birth-of-venus", "art-creation-adam", "art-school-athens", "art-vitruvian-study", "art-primavera"],
    featured: true,
    sortOrder: 2
  },
  {
    id: "col-impressionism",
    slug: "impressionism",
    title: "Impressionism",
    subtitle: "Capturing fleeting daylight and atmosphere",
    description: "Step into sunlit gardens, coastal harbors, and serene rooms painted by Claude Monet, Anna Ancher, Edgar Degas, Renoir, and Berthe Morisot.",
    curatorialNote: "Uniting French plein air innovators with northern European masters of quiet interior light.",
    coverImageUrl: GENERATED_IMAGES.waterLilies,
    visual: { style: "watergarden", palette: ["#7E9B89", "#B9C8BE", "#E7CBD1", "#4C6458"], motif: "floral" },
    artworkIds: ["art-water-lilies", "art-sunlight-blue-room", "art-impression-sunrise", "art-ballet-class", "art-bar-folies", "art-moulin-galette", "art-the-cradle", "art-carnation-lily", "art-bridge-giverny"],
    featured: true,
    sortOrder: 3
  },
  {
    id: "col-post-impressionism",
    slug: "post-impressionism",
    title: "Post-Impressionism",
    subtitle: "Color, emotion, and structured form",
    description: "Following the first wave of Impressionism, Van Gogh, C\xE9zanne, and Seurat forged deeply expressive paths through impasto, planes, and optical dots.",
    curatorialNote: "Highlights the vital bridge between nineteenth-century observation and modern abstraction.",
    coverImageUrl: null,
    visual: { style: "botanical", palette: ["#DFBC56", "#7F9FB2", "#7F9B6E", "#5E6846"], motif: "spiral" },
    artworkIds: ["art-starry-night", "art-sunflowers", "art-sunday-afternoon", "art-mont-sainte-victoire", "art-bedroom-arles"],
    featured: true,
    sortOrder: 4
  },
  {
    id: "col-surrealism",
    slug: "surrealism",
    title: "Surrealism",
    subtitle: "Dreams, memory, and poetic juxtapositions",
    description: "Wander uncanny horizons and intimate symbolic visions painted by Salvador Dal\xED, Frida Kahlo, and Ren\xE9 Magritte.",
    curatorialNote: "Balances dream-state mystery with crystalline realist technique.",
    coverImageUrl: null,
    visual: { style: "surrealism", palette: ["#C8A675", "#7EA2BA", "#5E884E", "#3C362E"], motif: "horizon" },
    artworkIds: ["art-persistence-memory", "art-two-fridas", "art-son-of-man"],
    featured: false,
    sortOrder: 5
  },
  {
    id: "col-baroque",
    slug: "baroque-golden-age",
    title: "Baroque & Golden Age",
    subtitle: "Chiaroscuro drama and jewel-like quietude",
    description: "Experience luminous Dutch interiors by Vermeer beside the theatrical beams of Caravaggio, Rembrandt, Vel\xE1zquez, and Artemisia Gentileschi.",
    curatorialNote: "Compares intimate northern side-light with monumental Mediterranean drama.",
    coverImageUrl: null,
    visual: { style: "baroque", palette: ["#254E7A", "#A67A40", "#DED6C4", "#1F1814"], motif: "figure" },
    artworkIds: ["art-pearl-earring", "art-night-watch", "art-las-meninas", "art-calling-matthew", "art-self-portrait-lute", "art-astronomer"],
    featured: false,
    sortOrder: 6
  },
  {
    id: "col-modern",
    slug: "modern-art",
    title: "Modern Art",
    subtitle: "New frontiers in form, rhythm, and stillness",
    description: "Discover Cubism, Fauvism, Expressionism, Symbolism, and early Abstraction through Picasso, Klimt, Matisse, O\u2019Keeffe, Kandinsky, Munch, and Hopper.",
    curatorialNote: "Follows twentieth-century pioneers who freed color and geometry from strict imitation.",
    coverImageUrl: null,
    visual: { style: "modern", palette: ["#A64C3F", "#C49C3D", "#4A696E", "#E8E2D4"], motif: "geometric" },
    artworkIds: ["art-the-kiss", "art-guernica-study", "art-dance-matisse", "art-white-iris", "art-scream", "art-composition-viii", "art-nighthawks"],
    featured: false,
    sortOrder: 7
  },
  {
    id: "col-portraits",
    slug: "portraits",
    title: "Portraits",
    subtitle: "Human presence across four hundred years",
    description: "From Leonardo\u2019s enigmatic sfumato gaze to Vermeer\u2019s pearl shimmer and Frida Kahlo\u2019s unflinching duality.",
    curatorialNote: "An intimate room dedicated to psychology, costume, and luminous expression.",
    coverImageUrl: GENERATED_IMAGES.leonardoPortrait,
    visual: { style: "renaissance", palette: ["#283124", "#B69D72", "#6E5A3F", "#171512"], motif: "figure" },
    artworkIds: ["art-mona-lisa", "art-lady-ermine", "art-pearl-earring", "art-night-watch", "art-the-kiss", "art-two-fridas", "art-guernica-study", "art-las-meninas", "art-the-cradle", "art-son-of-man"],
    featured: false,
    sortOrder: 8
  },
  {
    id: "col-landscapes",
    slug: "landscapes",
    title: "Landscapes",
    subtitle: "Sky, sea, mountain, and contemplative horizon",
    description: "Journey from misty German alpine summits and Japanese waves to glowing Thames sunsets and Monet\u2019s tranquil garden waters.",
    curatorialNote: "Designed as a calm visual promenade through weather, season, and distance.",
    coverImageUrl: GENERATED_IMAGES.heroSunlit,
    visual: { style: "landscape", palette: ["#7E9B89", "#7F9FB2", "#DFB468", "#CBD3D2"], motif: "horizon" },
    artworkIds: ["art-starry-night", "art-water-lilies", "art-impression-sunrise", "art-great-wave", "art-sunday-afternoon", "art-mont-sainte-victoire", "art-wanderer-fog", "art-fighting-temeraire", "art-bridge-giverny", "art-carnation-lily"],
    featured: false,
    sortOrder: 9
  }
];
var SEED_PRODUCTS = [
  {
    id: "prod-1",
    title: "The Starry Night \u2014 Archival Gicl\xE9e Print",
    artistName: "Vincent van Gogh",
    category: "Art Prints",
    price: 85,
    description: "Museum-grade archival pigment print on 310gsm cotton rag matte paper, capturing every cerulean swirl and golden impasto edge.",
    dimensions: "50 \xD7 60 cm",
    material: "310gsm Hahnem\xFChle Cotton Rag",
    stock: 28,
    imageUrl: GENERATED_IMAGES.starryNight,
    visual: { style: "nocturne", palette: ["#1D3E78", "#3F6EA8", "#DFC05B", "#1C2434"], motif: "spiral" },
    featured: true,
    createdAt: nowIso
  },
  {
    id: "prod-2",
    title: "Water Lilies \u2014 Framed Exhibition Print",
    artistName: "Claude Monet",
    category: "Art Prints",
    price: 120,
    description: "Soft sage and blush fine-art reproduction mounted in archival ivory conservation board inside a natural oak gallery frame.",
    dimensions: "60 \xD7 75 cm",
    material: "Cotton Rag \xB7 Pale Oak Frame",
    stock: 19,
    imageUrl: GENERATED_IMAGES.waterLilies,
    visual: { style: "watergarden", palette: ["#7E9B89", "#B9C8BE", "#E7CBD1", "#4C6458"], motif: "floral" },
    featured: true,
    createdAt: nowIso
  },
  {
    id: "prod-3",
    title: "Sunlight in the Blue Room \u2014 Museum Poster",
    artistName: "Anna Ancher",
    category: "Posters",
    price: 42,
    description: "Official exhibition poster printed on warm uncoated archival stock celebrating northern light and quiet Skagen interiors.",
    dimensions: "50 \xD7 70 cm",
    material: "240gsm Uncoated Ivory Paper",
    stock: 45,
    imageUrl: GENERATED_IMAGES.heroSunlit,
    visual: { style: "impressionism", palette: ["#91B3C9", "#E7E1CF", "#9CAE8E", "#E3CA79"], motif: "arch" },
    featured: true,
    createdAt: nowIso
  },
  {
    id: "prod-4",
    title: "Leonardo da Vinci \u2014 Complete Paintings Monograph",
    artistName: "Leonardo da Vinci",
    category: "Art Books",
    price: 68,
    description: "Linen-bound hardcover volume presenting annotated high-resolution plates, notebook studies, and curatorial essays from Florence and Milan.",
    dimensions: "24 \xD7 31 cm \xB7 340 pages",
    material: "Natural Linen Hardcover \xB7 Satin Plates",
    stock: 32,
    imageUrl: GENERATED_IMAGES.leonardoPortrait,
    visual: { style: "renaissance", palette: ["#283124", "#6E5A3F", "#B69D72", "#171512"], motif: "figure" },
    featured: true,
    createdAt: nowIso
  },
  {
    id: "prod-5",
    title: "Renaissance Portraits \u2014 Curated Folio Box",
    artistName: "Various Masters",
    category: "Selected Collections",
    price: 145,
    description: "Numbered linen clamshell portfolio uniting six archival portrait plates by Leonardo, Botticelli, Raphael, and Vermeer with curator notes.",
    dimensions: "40 \xD7 50 cm \xB7 Set of 6",
    material: "Archival Linen Clamshell \xB7 6 Plates",
    stock: 14,
    imageUrl: GENERATED_IMAGES.renaissancePortrait,
    visual: { style: "renaissance", palette: ["#394235", "#8C7452", "#C9B38C", "#1D1A16"], motif: "figure" },
    featured: true,
    createdAt: nowIso
  },
  {
    id: "prod-6",
    title: "The Great Wave \u2014 Woodblock Edition Poster",
    artistName: "Katsushika Hokusai",
    category: "Posters",
    price: 38,
    description: "Crisp Prussian-blue lithograph poster printed on textured bamboo-blend cotton paper honoring classic Edo printmaking.",
    dimensions: "45 \xD7 60 cm",
    material: "220gsm Bamboo Blend Paper",
    stock: 52,
    imageUrl: null,
    visual: { style: "wave", palette: ["#1E4970", "#81A9BD", "#EFE7D4", "#C4AD88"], motif: "waves" },
    featured: false,
    createdAt: nowIso
  },
  {
    id: "prod-7",
    title: "The Kiss \u2014 Gold Foil Accent Print",
    artistName: "Gustav Klimt",
    category: "Art Prints",
    price: 98,
    description: "Rich archival pigment print enhanced with delicate warm metallic foil accents echoing Vienna Secession gilding.",
    dimensions: "50 \xD7 50 cm",
    material: "300gsm Velvet Rag \xB7 Metallic Leaf",
    stock: 21,
    imageUrl: null,
    visual: { style: "goldleaf", palette: ["#C49C3D", "#EAD286", "#566448", "#2E261A"], motif: "geometric" },
    featured: false,
    createdAt: nowIso
  },
  {
    id: "prod-8",
    title: "The Architecture of Light \u2014 Impressionism Book",
    artistName: "Claude Monet & Contemporaries",
    category: "Art Books",
    price: 56,
    description: "Illustrated survey tracing Impressionist color theory across Giverny, Paris, and Skagen with essays and studio diagrams.",
    dimensions: "22 \xD7 28 cm \xB7 288 pages",
    material: "Sewn Soft-Touch Linen Cover",
    stock: 27,
    imageUrl: null,
    visual: { style: "watergarden", palette: ["#7E9B89", "#B9C8BE", "#E7CBD1", "#4C6458"], motif: "floral" },
    featured: false,
    createdAt: nowIso
  },
  {
    id: "prod-9",
    title: "Girl with a Pearl Earring \u2014 Canvas Print",
    artistName: "Johannes Vermeer",
    category: "Art Prints",
    price: 92,
    description: "Gallery-stretched museum cotton canvas capturing delicate Delft side light and ultramarine lapis richness.",
    dimensions: "40 \xD7 50 cm",
    material: "380gsm Archival Stretched Canvas",
    stock: 16,
    imageUrl: null,
    visual: { style: "baroque", palette: ["#1F4E7B", "#DFBE5D", "#EDE7DB", "#181816"], motif: "figure" },
    featured: false,
    createdAt: nowIso
  },
  {
    id: "prod-10",
    title: "Dutch Golden Age \u2014 Exhibition Poster",
    artistName: "Rembrandt & Vermeer",
    category: "Posters",
    price: 36,
    description: "Minimalist typographic museum poster celebrating chiaroscuro portraiture and quiet seventeenth-century interiors.",
    dimensions: "50 \xD7 70 cm",
    material: "230gsm Warm Matte Stock",
    stock: 40,
    imageUrl: null,
    visual: { style: "baroque", palette: ["#2B2118", "#A67A40", "#D9B97E", "#6D2F27"], motif: "arch" },
    featured: false,
    createdAt: nowIso
  },
  {
    id: "prod-11",
    title: "Surrealist Horizons \u2014 Collector Postcard Set",
    artistName: "Dal\xED, Kahlo & Magritte",
    category: "Selected Collections",
    price: 34,
    description: "Boxed suite of twenty-four thick cotton archival postcards featuring poetic Surrealist landscapes and portraits.",
    dimensions: "11 \xD7 16 cm \xB7 24 Cards",
    material: "350gsm Cotton Cardstock \xB7 Ribbon Box",
    stock: 60,
    imageUrl: null,
    visual: { style: "surrealism", palette: ["#C8A675", "#7EA2BA", "#5E884E", "#3C362E"], motif: "horizon" },
    featured: false,
    createdAt: nowIso
  },
  {
    id: "prod-12",
    title: "A History of Quiet Rooms \u2014 Museum Essay Book",
    artistName: "Curatorial Editorial Board",
    category: "Art Books",
    price: 48,
    description: "Thoughtful pocket monograph exploring sunlit windows, reading tables, and contemplative interiors from Vermeer to Hopper.",
    dimensions: "16 \xD7 23 cm \xB7 212 pages",
    material: "Exposed-Spine Archival Binding",
    stock: 35,
    imageUrl: null,
    visual: { style: "modern", palette: ["#4A696E", "#DFC58B", "#8C6248", "#E8E2D4"], motif: "arch" },
    featured: false,
    createdAt: nowIso
  }
];
function createInitialDatabase() {
  return {
    users: [],
    artists: structuredClone(SEED_ARTISTS),
    artworks: structuredClone(SEED_ARTWORKS),
    collections: structuredClone(SEED_COLLECTIONS),
    products: structuredClone(SEED_PRODUCTS),
    favorites: [],
    carts: {},
    orders: [],
    adminClaimed: false
  };
}

// server/store.ts
var MuseumStore = class {
  constructor(options) {
    const defaultPath = process.env.VERCEL ? path.join("/tmp", "museum-store.json") : path.resolve(process.cwd(), ".data", "museum-store.json");
    this.filePath = options?.filePath === void 0 ? defaultPath : options.filePath;
    if (options?.initialData) {
      this.data = options.initialData;
      return;
    }
    if (this.filePath && fs.existsSync(this.filePath)) {
      try {
        const raw = fs.readFileSync(this.filePath, "utf-8");
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.artists) && Array.isArray(parsed.artworks)) {
          this.data = parsed;
          return;
        }
      } catch {
      }
    }
    this.data = createInitialDatabase();
    this.persist();
  }
  get db() {
    return this.data;
  }
  persist() {
    if (!this.filePath) return;
    try {
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const tmp = `${this.filePath}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(this.data, null, 2), "utf-8");
      fs.renameSync(tmp, this.filePath);
    } catch {
    }
  }
};

// server/auth.ts
import crypto from "crypto";
var JWT_SECRET = process.env.JWT_SECRET && process.env.JWT_SECRET.trim().length > 0 ? process.env.JWT_SECRET : crypto.randomBytes(32).toString("hex");
var TOKEN_TTL_SECONDS = 60 * 60 * 24;
var SESSION_COOKIE_NAME = "art_museum_session";
var HttpError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}
function verifyPassword(password, storedHash) {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, originalHex] = parts;
  if (!salt || !originalHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const original = Buffer.from(originalHex, "hex");
  if (derived.length !== original.length) return false;
  return crypto.timingSafeEqual(derived, original);
}
function verifyEnvAdminPasscode(passcode) {
  const expected = process.env.ADMIN_PASSCODE?.trim();
  if (!expected) return false;
  const a = Buffer.from(passcode);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
function isEnvAdminPasscodeConfigured() {
  return Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
}
function base64UrlEncode(input) {
  return Buffer.from(input).toString("base64").replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}
function base64UrlDecode(input) {
  const normalized = input.replaceAll("-", "+").replaceAll("_", "/");
  const padding = "=".repeat((4 - normalized.length % 4) % 4);
  return Buffer.from(normalized + padding, "base64");
}
function signJwt(user) {
  const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const now = Math.floor(Date.now() / 1e3);
  const payloadObj = {
    sub: user.id,
    email: user.email,
    role: user.role,
    iat: now,
    exp: now + TOKEN_TTL_SECONDS
  };
  const payload = base64UrlEncode(JSON.stringify(payloadObj));
  const signature = crypto.createHmac("sha256", JWT_SECRET).update(`${header}.${payload}`).digest();
  return `${header}.${payload}.${base64UrlEncode(signature)}`;
}
function verifyJwt(token) {
  const parts = token.split(".");
  if (parts.length !== 3) {
    throw new HttpError(401, "Invalid authentication token");
  }
  const [header, payload, signature] = parts;
  const expectedSig = base64UrlEncode(
    crypto.createHmac("sha256", JWT_SECRET).update(`${header}.${payload}`).digest()
  );
  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    throw new HttpError(401, "Invalid token signature");
  }
  let decoded;
  try {
    decoded = JSON.parse(base64UrlDecode(payload).toString("utf-8"));
  } catch {
    throw new HttpError(401, "Malformed token payload");
  }
  const now = Math.floor(Date.now() / 1e3);
  if (!decoded.exp || decoded.exp < now) {
    throw new HttpError(401, "Authentication token expired");
  }
  return decoded;
}
function toPublicUser(user) {
  const { passwordHash: _, ...rest } = user;
  return rest;
}
function parseCookies(header) {
  const result = {};
  if (!header) return result;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        result[key] = decodeURIComponent(val);
      } catch {
        result[key] = val;
      }
    }
  }
  return result;
}
function isHttpsRequest(req) {
  const proto = req.headers["x-forwarded-proto"];
  if (typeof proto === "string" && proto.split(",")[0].trim() === "https") return true;
  return Boolean(req.secure);
}
function setSessionCookie(req, res, token) {
  const secure = isHttpsRequest(req);
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    `Max-Age=${TOKEN_TTL_SECONDS}`,
    secure ? "SameSite=None" : "SameSite=Lax"
  ];
  if (secure) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}
function clearSessionCookie(req, res) {
  const secure = isHttpsRequest(req);
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "Max-Age=0",
    secure ? "SameSite=None" : "SameSite=Lax"
  ];
  if (secure) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}
function extractBearer(req) {
  const header = req.headers.authorization;
  if (header && header.startsWith("Bearer ")) {
    const token = header.slice("Bearer ".length).trim();
    if (token.length > 0) return token;
  }
  const cookies = parseCookies(req.headers.cookie);
  const cookieToken = cookies[SESSION_COOKIE_NAME];
  return cookieToken && cookieToken.length > 0 ? cookieToken : null;
}
function authenticateOptional(req, _res, next) {
  const token = extractBearer(req);
  if (!token) {
    return next();
  }
  try {
    req.user = verifyJwt(token);
  } catch {
    req.user = void 0;
  }
  next();
}
function requireAuth(req, res, next) {
  const token = extractBearer(req);
  if (!token) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }
  try {
    req.user = verifyJwt(token);
    next();
  } catch (err) {
    const status = err instanceof HttpError ? err.status : 401;
    const message = err instanceof Error ? err.message : "Unauthorized";
    res.status(status).json({ error: message });
  }
}
function requireRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      res.status(401).json({ error: "Authentication required" });
      return;
    }
    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({ error: "Forbidden: insufficient role permissions" });
      return;
    }
    next();
  };
}

// server/services/authService.ts
import crypto2 from "crypto";
var DEFAULT_AVATAR_PALETTES = [
  ["#7C8F77", "#E7E1CF"],
  ["#7B95AC", "#F2ECE0"],
  ["#B69D72", "#4F5A45"],
  ["#9E5C50", "#E8DEB7"]
];
var AuthService = class {
  constructor(store) {
    this.store = store;
  }
  getStatus(userId) {
    const hasAdmin = this.store.db.adminClaimed || this.store.db.users.some((u) => u.role === "ADMIN");
    const envConfigured = isEnvAdminPasscodeConfigured();
    const currentUser = userId ? this.store.db.users.find((u) => u.id === userId) : void 0;
    return {
      adminSetupRequired: !hasAdmin && !envConfigured,
      envAdminPasscodeConfigured: envConfigured,
      user: currentUser ? toPublicUser(currentUser) : null
    };
  }
  register(input) {
    const normalizedEmail = input.email.trim().toLowerCase();
    const existing = this.store.db.users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (existing) {
      throw new HttpError(409, "An account with this email already exists");
    }
    const user = {
      id: `user-${crypto2.randomUUID()}`,
      name: input.name.trim(),
      email: normalizedEmail,
      role: "USER",
      passwordHash: hashPassword(input.password),
      bio: "Museum member and admirer of fine art.",
      avatarPalette: DEFAULT_AVATAR_PALETTES[this.store.db.users.length % DEFAULT_AVATAR_PALETTES.length],
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.store.db.users.push(user);
    this.store.persist();
    return {
      token: signJwt(user),
      user: toPublicUser(user)
    };
  }
  claimAdmin(input) {
    const envConfigured = isEnvAdminPasscodeConfigured();
    if (envConfigured) {
      throw new HttpError(403, "Administrator passcode is already configured via environment");
    }
    const alreadyClaimed = this.store.db.adminClaimed || this.store.db.users.some((u) => u.role === "ADMIN");
    if (alreadyClaimed) {
      throw new HttpError(409, "The administrator account has already been claimed");
    }
    const normalizedEmail = input.email.trim().toLowerCase();
    const existing = this.store.db.users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (existing) {
      throw new HttpError(409, "An account with this email already exists");
    }
    const adminUser = {
      id: `user-${crypto2.randomUUID()}`,
      name: input.name.trim(),
      email: normalizedEmail,
      role: "ADMIN",
      passwordHash: hashPassword(input.password),
      bio: "Chief Curator & Digital Museum Administrator.",
      avatarPalette: ["#53634F", "#EAE3BE"],
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.store.db.users.push(adminUser);
    this.store.db.adminClaimed = true;
    this.store.persist();
    return {
      token: signJwt(adminUser),
      user: toPublicUser(adminUser)
    };
  }
  login(input) {
    const normalizedEmail = input.email.trim().toLowerCase();
    const user = this.store.db.users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (user && verifyPassword(input.password, user.passwordHash)) {
      return { token: signJwt(user), user: toPublicUser(user) };
    }
    if (isEnvAdminPasscodeConfigured() && verifyEnvAdminPasscode(input.password)) {
      let admin = this.store.db.users.find((u) => u.email.toLowerCase() === normalizedEmail && u.role === "ADMIN");
      if (!admin) {
        admin = {
          id: `admin-${crypto2.randomUUID()}`,
          name: "Museum Administrator",
          email: normalizedEmail,
          role: "ADMIN",
          passwordHash: hashPassword(input.password),
          bio: "Digital Museum Administrator.",
          avatarPalette: ["#53634F", "#EAE3BE"],
          createdAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        this.store.db.users.push(admin);
        this.store.db.adminClaimed = true;
        this.store.persist();
      }
      return { token: signJwt(admin), user: toPublicUser(admin) };
    }
    throw new HttpError(401, "Invalid email or password");
  }
  getMe(userId) {
    const user = this.store.db.users.find((u) => u.id === userId);
    if (!user) throw new HttpError(404, "User not found");
    return toPublicUser(user);
  }
  updateProfile(userId, input) {
    const user = this.store.db.users.find((u) => u.id === userId);
    if (!user) throw new HttpError(404, "User not found");
    if (input.name !== void 0) user.name = input.name.trim();
    if (input.bio !== void 0) user.bio = input.bio.trim();
    this.store.persist();
    return toPublicUser(user);
  }
};

// server/services/usersService.ts
var UsersService = class {
  constructor(store) {
    this.store = store;
  }
  findAll(options) {
    let list = [...this.store.db.users];
    if (options?.role) {
      list = list.filter((u) => u.role === options.role);
    }
    if (options?.search) {
      const q = options.search.trim().toLowerCase();
      list = list.filter(
        (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      );
    }
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(toPublicUser);
  }
  findById(id) {
    const user = this.store.db.users.find((u) => u.id === id);
    if (!user) throw new HttpError(404, "User not found");
    return toPublicUser(user);
  }
  updateRole(id, role, actingAdminId) {
    const user = this.store.db.users.find((u) => u.id === id);
    if (!user) throw new HttpError(404, "User not found");
    if (user.id === actingAdminId && role !== "ADMIN") {
      throw new HttpError(400, "Administrators cannot revoke their own admin role");
    }
    user.role = role;
    this.store.persist();
    return toPublicUser(user);
  }
  remove(id, actingAdminId) {
    if (id === actingAdminId) {
      throw new HttpError(400, "Administrators cannot delete their own account");
    }
    const idx = this.store.db.users.findIndex((u) => u.id === id);
    if (idx === -1) throw new HttpError(404, "User not found");
    this.store.db.users.splice(idx, 1);
    this.store.db.favorites = this.store.db.favorites.filter((f) => f.userId !== id);
    delete this.store.db.carts[id];
    this.store.persist();
    return { deleted: true, id };
  }
};

// server/services/artistsService.ts
import crypto3 from "crypto";
function slugify(text) {
  return text.toLowerCase().normalize("NFD").replaceAll(/[\u0300-\u036f]/g, "").replaceAll(/[^a-z0-9]+/g, "-").replaceAll(/^-+|-+$/g, "");
}
var ArtistsService = class {
  constructor(store) {
    this.store = store;
  }
  findAll(params) {
    let items = [...this.store.db.artists].sort((a, b) => a.sortOrder - b.sortOrder);
    if (params?.search) {
      const q = params.search.trim().toLowerCase();
      items = items.filter(
        (a) => a.name.toLowerCase().includes(q) || a.country.toLowerCase().includes(q) || a.movement.toLowerCase().includes(q) || a.bio.toLowerCase().includes(q)
      );
    }
    if (params?.movement && params.movement !== "All") {
      items = items.filter((a) => a.movement.toLowerCase() === params.movement.toLowerCase());
    }
    if (params?.country && params.country !== "All") {
      items = items.filter((a) => a.country.toLowerCase() === params.country.toLowerCase());
    }
    if (params?.period && params.period !== "All") {
      items = items.filter((a) => a.period.toLowerCase() === params.period.toLowerCase());
    }
    if (params?.featured !== void 0) {
      items = items.filter((a) => a.featured === params.featured);
    }
    const total = items.length;
    const limit = Math.max(1, Math.min(100, params?.limit ?? 50));
    const page = Math.max(1, params?.page ?? 1);
    const start = (page - 1) * limit;
    const paged = items.slice(start, start + limit).map((artist) => ({
      ...artist,
      artworkCount: this.store.db.artworks.filter((w) => w.artistId === artist.id).length
    }));
    return { items: paged, total, page, limit };
  }
  findOne(idOrSlug) {
    const artist = this.store.db.artists.find((a) => a.id === idOrSlug || a.slug === idOrSlug);
    if (!artist) throw new HttpError(404, "Artist not found");
    const artworks = this.store.db.artworks.filter((w) => w.artistId === artist.id).sort((a, b) => a.year - b.year);
    return { ...artist, artworks };
  }
  create(input) {
    const exists = this.store.db.artists.some(
      (a) => a.name.toLowerCase() === input.name.trim().toLowerCase()
    );
    if (exists) {
      throw new HttpError(409, "An artist with this name already exists");
    }
    const artist = {
      ...input,
      id: `artist-${crypto3.randomUUID().slice(0, 8)}`,
      slug: slugify(input.name),
      sortOrder: this.store.db.artists.length + 1,
      visual: input.visual ?? {
        style: "renaissance",
        palette: ["#5D6B57", "#DFD5C3", "#8B7961", "#2B2A26"],
        motif: "figure"
      },
      quote: input.quote ?? "",
      deathDate: input.deathDate ?? null,
      deathPlace: input.deathPlace ?? null,
      portraitUrl: input.portraitUrl ?? null,
      featured: Boolean(input.featured)
    };
    this.store.db.artists.push(artist);
    this.store.persist();
    return artist;
  }
  update(id, input) {
    const artist = this.store.db.artists.find((a) => a.id === id);
    if (!artist) throw new HttpError(404, "Artist not found");
    Object.assign(artist, input);
    if (input.name) {
      artist.slug = slugify(input.name);
      this.store.db.artworks.forEach((w) => {
        if (w.artistId === id) w.artistName = artist.name;
      });
    }
    this.store.persist();
    return artist;
  }
  remove(id) {
    const idx = this.store.db.artists.findIndex((a) => a.id === id);
    if (idx === -1) throw new HttpError(404, "Artist not found");
    this.store.db.artists.splice(idx, 1);
    this.store.persist();
    return { deleted: true, id };
  }
};

// server/services/artworksService.ts
import crypto4 from "crypto";
function slugify2(text) {
  return text.toLowerCase().normalize("NFD").replaceAll(/[\u0300-\u036f]/g, "").replaceAll(/[^a-z0-9]+/g, "-").replaceAll(/^-+|-+$/g, "");
}
var ArtworksService = class {
  constructor(store) {
    this.store = store;
  }
  findAll(params) {
    let items = [...this.store.db.artworks];
    if (params?.search) {
      const q = params.search.trim().toLowerCase();
      items = items.filter(
        (w) => w.title.toLowerCase().includes(q) || w.artistName.toLowerCase().includes(q) || w.movement.toLowerCase().includes(q) || w.period.toLowerCase().includes(q) || w.country.toLowerCase().includes(q) || w.location.toLowerCase().includes(q) || w.description.toLowerCase().includes(q)
      );
    }
    if (params?.period && params.period !== "All") {
      items = items.filter((w) => w.period.toLowerCase() === params.period.toLowerCase());
    }
    if (params?.movement && params.movement !== "All") {
      items = items.filter((w) => w.movement.toLowerCase() === params.movement.toLowerCase());
    }
    if (params?.country && params.country !== "All") {
      items = items.filter((w) => w.country.toLowerCase() === params.country.toLowerCase());
    }
    if (params?.artistId) {
      items = items.filter((w) => w.artistId === params.artistId);
    }
    if (params?.collectionId) {
      items = items.filter((w) => w.collectionIds.includes(params.collectionId));
    }
    if (params?.yearFrom !== void 0 && !Number.isNaN(params.yearFrom)) {
      items = items.filter((w) => w.year >= params.yearFrom);
    }
    if (params?.yearTo !== void 0 && !Number.isNaN(params.yearTo)) {
      items = items.filter((w) => w.year <= params.yearTo);
    }
    if (params?.popular !== void 0) {
      items = items.filter((w) => w.popular === params.popular);
    }
    if (params?.isLatest !== void 0) {
      items = items.filter((w) => w.isLatest === params.isLatest);
    }
    const total = items.length;
    const limit = Math.max(1, Math.min(100, params?.limit ?? 50));
    const page = Math.max(1, params?.page ?? 1);
    const start = (page - 1) * limit;
    return { items: items.slice(start, start + limit), total, page, limit };
  }
  findOne(idOrSlug) {
    const artwork = this.store.db.artworks.find((w) => w.id === idOrSlug || w.slug === idOrSlug);
    if (!artwork) throw new HttpError(404, "Artwork not found");
    const relatedArtworks = this.store.db.artworks.filter(
      (w) => w.id !== artwork.id && (w.movement === artwork.movement || w.artistId === artwork.artistId || w.period === artwork.period)
    ).slice(0, 6);
    return { ...artwork, relatedArtworks };
  }
  getFilterFacets() {
    const artworks = this.store.db.artworks;
    const artists = this.store.db.artists;
    return {
      periods: Array.from(/* @__PURE__ */ new Set([...artworks.map((w) => w.period), ...artists.map((a) => a.period)])).sort(),
      movements: Array.from(/* @__PURE__ */ new Set([...artworks.map((w) => w.movement), ...artists.map((a) => a.movement)])).sort(),
      countries: Array.from(/* @__PURE__ */ new Set([...artworks.map((w) => w.country), ...artists.map((a) => a.country)])).sort(),
      years: {
        min: Math.min(...artworks.map((w) => w.year)),
        max: Math.max(...artworks.map((w) => w.year))
      }
    };
  }
  create(input) {
    const artist = this.store.db.artists.find((a) => a.id === input.artistId);
    if (!artist) throw new HttpError(404, "Referenced artist not found");
    const artwork = {
      id: `art-${crypto4.randomUUID().slice(0, 8)}`,
      slug: slugify2(input.title),
      title: input.title,
      artistId: artist.id,
      artistName: artist.name,
      year: input.year,
      yearDisplay: input.yearDisplay ?? String(input.year),
      period: input.period,
      movement: input.movement,
      country: input.country,
      medium: input.medium,
      dimensions: input.dimensions ?? "Variable dimensions",
      location: input.location,
      description: input.description,
      historicalBackground: input.historicalBackground ?? input.description,
      interestingFacts: input.interestingFacts ?? [],
      quote: input.quote ?? artist.quote,
      imageUrl: input.imageUrl ?? null,
      visual: input.visual ?? artist.visual,
      collectionIds: input.collectionIds ?? [],
      popular: Boolean(input.popular),
      isLatest: input.isLatest ?? true,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.store.db.artworks.unshift(artwork);
    this.store.db.collections.forEach((col) => {
      if (artwork.collectionIds.includes(col.id) && !col.artworkIds.includes(artwork.id)) {
        col.artworkIds.push(artwork.id);
      }
    });
    this.store.persist();
    return artwork;
  }
  update(id, input) {
    const artwork = this.store.db.artworks.find((w) => w.id === id);
    if (!artwork) throw new HttpError(404, "Artwork not found");
    if (input.artistId && input.artistId !== artwork.artistId) {
      const artist = this.store.db.artists.find((a) => a.id === input.artistId);
      if (!artist) throw new HttpError(404, "Referenced artist not found");
      artwork.artistId = artist.id;
      artwork.artistName = artist.name;
    }
    Object.assign(artwork, input);
    if (input.title) artwork.slug = slugify2(input.title);
    this.store.persist();
    return artwork;
  }
  remove(id) {
    const idx = this.store.db.artworks.findIndex((w) => w.id === id);
    if (idx === -1) throw new HttpError(404, "Artwork not found");
    this.store.db.artworks.splice(idx, 1);
    this.store.db.collections.forEach((c) => {
      c.artworkIds = c.artworkIds.filter((wid) => wid !== id);
    });
    this.store.db.favorites = this.store.db.favorites.filter((f) => f.artworkId !== id);
    this.store.persist();
    return { deleted: true, id };
  }
};

// server/services/collectionsService.ts
import crypto5 from "crypto";
function slugify3(text) {
  return text.toLowerCase().normalize("NFD").replaceAll(/[\u0300-\u036f]/g, "").replaceAll(/[^a-z0-9]+/g, "-").replaceAll(/^-+|-+$/g, "");
}
var CollectionsService = class {
  constructor(store) {
    this.store = store;
  }
  findAll() {
    return [...this.store.db.collections].sort((a, b) => a.sortOrder - b.sortOrder).map((col) => ({
      ...col,
      artworkCount: col.artworkIds.filter(
        (id) => this.store.db.artworks.some((w) => w.id === id)
      ).length
    }));
  }
  findOne(idOrSlug) {
    const collection = this.store.db.collections.find(
      (c) => c.id === idOrSlug || c.slug === idOrSlug
    );
    if (!collection) throw new HttpError(404, "Collection not found");
    const artworks = collection.artworkIds.map((id) => this.store.db.artworks.find((w) => w.id === id)).filter((w) => Boolean(w));
    return { ...collection, artworks };
  }
  create(input) {
    const collection = {
      id: `col-${crypto5.randomUUID().slice(0, 8)}`,
      slug: slugify3(input.title),
      title: input.title,
      subtitle: input.subtitle ?? "Curated Exhibition",
      description: input.description,
      curatorialNote: input.curatorialNote ?? "",
      coverImageUrl: input.coverImageUrl ?? null,
      visual: input.visual ?? {
        style: "impressionism",
        palette: ["#7C8F77", "#E7E1CF", "#7B95AC", "#4F5A45"],
        motif: "horizon"
      },
      artworkIds: input.artworkIds ?? [],
      featured: Boolean(input.featured),
      sortOrder: this.store.db.collections.length + 1
    };
    this.store.db.collections.push(collection);
    this.store.persist();
    return collection;
  }
  update(id, input) {
    const collection = this.store.db.collections.find((c) => c.id === id);
    if (!collection) throw new HttpError(404, "Collection not found");
    Object.assign(collection, input);
    if (input.title) collection.slug = slugify3(input.title);
    this.store.persist();
    return collection;
  }
  remove(id) {
    const idx = this.store.db.collections.findIndex((c) => c.id === id);
    if (idx === -1) throw new HttpError(404, "Collection not found");
    this.store.db.collections.splice(idx, 1);
    this.store.db.artworks.forEach((w) => {
      w.collectionIds = w.collectionIds.filter((cid) => cid !== id);
    });
    this.store.persist();
    return { deleted: true, id };
  }
};

// server/services/favoritesService.ts
var FavoritesService = class {
  constructor(store) {
    this.store = store;
  }
  listForUser(userId) {
    const favIds = new Set(
      this.store.db.favorites.filter((f) => f.userId === userId).map((f) => f.artworkId)
    );
    return this.store.db.artworks.filter((w) => favIds.has(w.id));
  }
  listIdsForUser(userId) {
    return this.store.db.favorites.filter((f) => f.userId === userId).map((f) => f.artworkId);
  }
  add(userId, artworkId) {
    const artwork = this.store.db.artworks.find((w) => w.id === artworkId);
    if (!artwork) throw new HttpError(404, "Artwork not found");
    const exists = this.store.db.favorites.some(
      (f) => f.userId === userId && f.artworkId === artworkId
    );
    if (!exists) {
      this.store.db.favorites.push({
        userId,
        artworkId,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      this.store.persist();
    }
    return { favorited: true, artworkId };
  }
  remove(userId, artworkId) {
    this.store.db.favorites = this.store.db.favorites.filter(
      (f) => !(f.userId === userId && f.artworkId === artworkId)
    );
    this.store.persist();
    return { favorited: false, artworkId };
  }
  toggle(userId, artworkId) {
    const exists = this.store.db.favorites.some(
      (f) => f.userId === userId && f.artworkId === artworkId
    );
    if (exists) {
      return this.remove(userId, artworkId);
    }
    return this.add(userId, artworkId);
  }
};

// server/services/shopService.ts
import crypto6 from "crypto";
var ShopService = class {
  constructor(store) {
    this.store = store;
  }
  findAllProducts(params) {
    let items = [...this.store.db.products];
    if (params?.category && params.category !== "All") {
      items = items.filter((p) => p.category.toLowerCase() === params.category.toLowerCase());
    }
    if (params?.search) {
      const q = params.search.trim().toLowerCase();
      items = items.filter(
        (p) => p.title.toLowerCase().includes(q) || p.artistName.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }
    return items;
  }
  findProductById(id) {
    const product = this.store.db.products.find((p) => p.id === id);
    if (!product) throw new HttpError(404, "Product not found");
    return product;
  }
  createProduct(input) {
    const product = {
      id: `prod-${crypto6.randomUUID().slice(0, 8)}`,
      title: input.title,
      artistName: input.artistName,
      category: input.category,
      price: input.price,
      description: input.description,
      dimensions: input.dimensions ?? "50 \xD7 70 cm",
      material: input.material ?? "Archival Cotton Paper",
      stock: input.stock,
      imageUrl: input.imageUrl ?? null,
      visual: input.visual ?? {
        style: "impressionism",
        palette: ["#7C8F77", "#E7E1CF", "#7B95AC", "#4F5A45"],
        motif: "still-life"
      },
      featured: Boolean(input.featured),
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.store.db.products.unshift(product);
    this.store.persist();
    return product;
  }
  updateProduct(id, input) {
    const product = this.store.db.products.find((p) => p.id === id);
    if (!product) throw new HttpError(404, "Product not found");
    Object.assign(product, input);
    this.store.persist();
    return product;
  }
  removeProduct(id) {
    const idx = this.store.db.products.findIndex((p) => p.id === id);
    if (idx === -1) throw new HttpError(404, "Product not found");
    this.store.db.products.splice(idx, 1);
    Object.keys(this.store.db.carts).forEach((uid) => {
      this.store.db.carts[uid] = this.store.db.carts[uid].filter((i) => i.productId !== id);
    });
    this.store.persist();
    return { deleted: true, id };
  }
  getCart(userId) {
    const rawItems = this.store.db.carts[userId] ?? [];
    const items = [];
    for (const raw of rawItems) {
      const product = this.store.db.products.find((p) => p.id === raw.productId);
      if (product) {
        items.push({
          productId: product.id,
          quantity: raw.quantity,
          product,
          lineTotal: Number((product.price * raw.quantity).toFixed(2))
        });
      }
    }
    const subtotal = Number(items.reduce((sum, i) => sum + i.lineTotal, 0).toFixed(2));
    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    return { items, subtotal, totalItems };
  }
  addToCart(userId, productId, quantity) {
    const product = this.findProductById(productId);
    if (quantity <= 0) throw new HttpError(400, "Quantity must be at least 1");
    const current = this.store.db.carts[userId] ?? [];
    const existing = current.find((i) => i.productId === productId);
    const nextQty = (existing?.quantity ?? 0) + quantity;
    if (nextQty > product.stock) {
      throw new HttpError(400, `Only ${product.stock} left in stock`);
    }
    if (existing) {
      existing.quantity = nextQty;
    } else {
      current.push({ productId, quantity });
    }
    this.store.db.carts[userId] = current;
    this.store.persist();
    return this.getCart(userId);
  }
  updateCartQuantity(userId, productId, quantity) {
    const current = this.store.db.carts[userId] ?? [];
    if (quantity <= 0) {
      this.store.db.carts[userId] = current.filter((i) => i.productId !== productId);
      this.store.persist();
      return this.getCart(userId);
    }
    const product = this.findProductById(productId);
    if (quantity > product.stock) {
      throw new HttpError(400, `Only ${product.stock} left in stock`);
    }
    const existing = current.find((i) => i.productId === productId);
    if (!existing) throw new HttpError(404, "Item not in cart");
    existing.quantity = quantity;
    this.store.persist();
    return this.getCart(userId);
  }
  removeFromCart(userId, productId) {
    const current = this.store.db.carts[userId] ?? [];
    this.store.db.carts[userId] = current.filter((i) => i.productId !== productId);
    this.store.persist();
    return this.getCart(userId);
  }
  clearCart(userId) {
    this.store.db.carts[userId] = [];
    this.store.persist();
    return this.getCart(userId);
  }
};

// server/services/ordersService.ts
import crypto7 from "crypto";
var OrdersService = class {
  constructor(store) {
    this.store = store;
  }
  createOrderFromCart(userId, shippingAddress) {
    const user = this.store.db.users.find((u) => u.id === userId);
    if (!user) throw new HttpError(404, "User not found");
    const cartItems = this.store.db.carts[userId] ?? [];
    if (cartItems.length === 0) {
      throw new HttpError(400, "Your shopping cart is empty");
    }
    const orderItems = cartItems.map((ci) => {
      const product = this.store.db.products.find((p) => p.id === ci.productId);
      if (!product) throw new HttpError(404, `Product ${ci.productId} no longer exists`);
      if (ci.quantity > product.stock) {
        throw new HttpError(400, `Insufficient stock for ${product.title}`);
      }
      return {
        productId: product.id,
        title: product.title,
        price: product.price,
        quantity: ci.quantity,
        category: product.category
      };
    });
    for (const item of orderItems) {
      const product = this.store.db.products.find((p) => p.id === item.productId);
      if (product) product.stock -= item.quantity;
    }
    const totalAmount = Number(
      orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0).toFixed(2)
    );
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const order = {
      id: `ORD-${crypto7.randomUUID().slice(0, 6).toUpperCase()}`,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      items: orderItems,
      totalAmount,
      status: "Pending",
      shippingAddress: shippingAddress.trim(),
      createdAt: now,
      updatedAt: now
    };
    this.store.db.orders.unshift(order);
    this.store.db.carts[userId] = [];
    this.store.persist();
    return order;
  }
  listForUser(userId) {
    return this.store.db.orders.filter((o) => o.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  listAll() {
    return [...this.store.db.orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  updateStatus(orderId, status) {
    const order = this.store.db.orders.find((o) => o.id === orderId);
    if (!order) throw new HttpError(404, "Order not found");
    order.status = status;
    order.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.store.persist();
    return order;
  }
  getAdminStats() {
    const db = this.store.db;
    const totalRevenue = Number(
      db.orders.filter((o) => o.status !== "Cancelled").reduce((sum, o) => sum + o.totalAmount, 0).toFixed(2)
    );
    const recentUsers = [...db.users].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6).map(({ passwordHash: _, ...rest }) => rest);
    const recentOrders = [...db.orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6);
    const activitySeries = [
      { day: "Week 1", visitors: 320, favorites: 42 },
      { day: "Week 2", visitors: 485, favorites: 68 },
      { day: "Week 3", visitors: 412, favorites: 54 },
      { day: "Week 4", visitors: 610, favorites: 89 },
      { day: "Week 5", visitors: 548, favorites: 76 },
      { day: "Week 6", visitors: 692, favorites: 104 }
    ];
    return {
      totals: {
        users: db.users.length,
        artists: db.artists.length,
        artworks: db.artworks.length,
        collections: db.collections.length,
        products: db.products.length,
        orders: db.orders.length,
        favorites: db.favorites.length,
        revenue: totalRevenue
      },
      recentUsers,
      recentOrders,
      activitySeries
    };
  }
};

// server/validators.ts
import { z } from "zod";
var safeUrlSchema = z.string().trim().refine(
  (val) => val.startsWith("/") || val.startsWith("https://") || val.startsWith("http://"),
  { message: "URL must be relative or http(s)" }
).nullable().optional();
var visualSchema = z.object({
  style: z.enum([
    "renaissance",
    "nocturne",
    "watergarden",
    "portrait",
    "cubism",
    "surrealism",
    "impressionism",
    "botanical",
    "landscape",
    "goldleaf",
    "baroque",
    "modern",
    "wave",
    "abstract"
  ]),
  palette: z.tuple([z.string(), z.string(), z.string(), z.string()]),
  motif: z.enum(["horizon", "figure", "floral", "geometric", "spiral", "arch", "waves", "sun", "still-life"]).optional()
}).optional();
var registerDto = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  password: z.string().min(6).max(120)
});
var loginDto = z.object({
  email: z.string().trim().email().max(120),
  password: z.string().min(1).max(120)
});
var claimAdminDto = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  password: z.string().min(8).max(120)
});
var updateProfileDto = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  bio: z.string().trim().max(400).optional()
});
var updateRoleDto = z.object({
  role: z.enum(["VISITOR", "USER", "ADMIN"])
});
var createArtistDto = z.object({
  name: z.string().trim().min(2).max(100),
  birthDate: z.string().trim().min(2).max(40),
  deathDate: z.string().trim().max(40).nullable().optional(),
  birthPlace: z.string().trim().min(2).max(120),
  deathPlace: z.string().trim().max(120).nullable().optional(),
  country: z.string().trim().min(2).max(80),
  movement: z.string().trim().min(2).max(80),
  period: z.string().trim().min(2).max(80),
  bio: z.string().trim().min(10).max(1200),
  quote: z.string().trim().max(300).optional(),
  portraitUrl: safeUrlSchema,
  featured: z.boolean().optional(),
  visual: visualSchema
});
var updateArtistDto = createArtistDto.partial();
var createArtworkDto = z.object({
  title: z.string().trim().min(2).max(160),
  artistId: z.string().trim().min(1),
  year: z.number().int().min(500).max(2030),
  yearDisplay: z.string().trim().max(40).optional(),
  period: z.string().trim().min(2).max(80),
  movement: z.string().trim().min(2).max(80),
  country: z.string().trim().min(2).max(80),
  medium: z.string().trim().min(2).max(120),
  dimensions: z.string().trim().max(80).optional(),
  location: z.string().trim().min(2).max(140),
  description: z.string().trim().min(10).max(1500),
  historicalBackground: z.string().trim().max(1500).optional(),
  interestingFacts: z.array(z.string().trim().max(400)).max(10).optional(),
  quote: z.string().trim().max(300).optional(),
  imageUrl: safeUrlSchema,
  collectionIds: z.array(z.string().trim()).optional(),
  popular: z.boolean().optional(),
  isLatest: z.boolean().optional(),
  visual: visualSchema
});
var updateArtworkDto = createArtworkDto.partial();
var createCollectionDto = z.object({
  title: z.string().trim().min(2).max(120),
  subtitle: z.string().trim().max(160).optional(),
  description: z.string().trim().min(10).max(1200),
  curatorialNote: z.string().trim().max(800).optional(),
  coverImageUrl: safeUrlSchema,
  artworkIds: z.array(z.string().trim()).optional(),
  featured: z.boolean().optional(),
  visual: visualSchema
});
var updateCollectionDto = createCollectionDto.partial();
var createProductDto = z.object({
  title: z.string().trim().min(2).max(160),
  artistName: z.string().trim().min(2).max(120),
  category: z.enum(["Art Prints", "Posters", "Art Books", "Selected Collections"]),
  price: z.number().positive().max(1e5),
  description: z.string().trim().min(5).max(1e3),
  dimensions: z.string().trim().max(80).optional(),
  material: z.string().trim().max(120).optional(),
  stock: z.number().int().min(0).max(1e4),
  imageUrl: safeUrlSchema,
  featured: z.boolean().optional(),
  visual: visualSchema
});
var updateProductDto = createProductDto.partial();
var cartAddDto = z.object({
  productId: z.string().trim().min(1),
  quantity: z.number().int().min(1).max(50)
});
var cartUpdateDto = z.object({
  quantity: z.number().int().min(0).max(50)
});
var createOrderDto = z.object({
  shippingAddress: z.string().trim().min(6).max(300)
});
var updateOrderStatusDto = z.object({
  status: z.enum(["Pending", "Processing", "Shipped", "Delivered", "Cancelled"])
});

// server/openapi.ts
var openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Art Museum \u2014 Digital Art Gallery API",
    version: "1.0.0",
    description: "RESTful API documentation for the Digital Art Museum covering authentication, role-based access control (VISITOR, USER, ADMIN), 32+ famous artists, artworks, curated collections, favorites, museum shop products, shopping cart, orders, and admin analytics."
  },
  servers: [{ url: "/", description: "Current server" }],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    },
    schemas: {
      Role: { type: "string", enum: ["VISITOR", "USER", "ADMIN"] },
      ErrorResponse: {
        type: "object",
        properties: { error: { type: "string" } }
      },
      AuthCredentials: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", format: "email" },
          password: { type: "string", minLength: 6 }
        }
      },
      RegisterDto: {
        type: "object",
        required: ["name", "email", "password"],
        properties: {
          name: { type: "string" },
          email: { type: "string", format: "email" },
          password: { type: "string", minLength: 6 }
        }
      },
      ArtistDto: {
        type: "object",
        required: ["name", "birthDate", "birthPlace", "country", "movement", "period", "bio"],
        properties: {
          name: { type: "string" },
          birthDate: { type: "string" },
          deathDate: { type: "string", nullable: true },
          birthPlace: { type: "string" },
          deathPlace: { type: "string", nullable: true },
          country: { type: "string" },
          movement: { type: "string" },
          period: { type: "string" },
          bio: { type: "string" },
          quote: { type: "string" },
          featured: { type: "boolean" }
        }
      },
      ArtworkDto: {
        type: "object",
        required: ["title", "artistId", "year", "period", "movement", "country", "medium", "location", "description"],
        properties: {
          title: { type: "string" },
          artistId: { type: "string" },
          year: { type: "integer" },
          period: { type: "string" },
          movement: { type: "string" },
          country: { type: "string" },
          medium: { type: "string" },
          dimensions: { type: "string" },
          location: { type: "string" },
          description: { type: "string" },
          historicalBackground: { type: "string" },
          interestingFacts: { type: "array", items: { type: "string" } },
          collectionIds: { type: "array", items: { type: "string" } },
          popular: { type: "boolean" },
          isLatest: { type: "boolean" }
        }
      },
      CollectionDto: {
        type: "object",
        required: ["title", "description"],
        properties: {
          title: { type: "string" },
          subtitle: { type: "string" },
          description: { type: "string" },
          curatorialNote: { type: "string" },
          artworkIds: { type: "array", items: { type: "string" } },
          featured: { type: "boolean" }
        }
      },
      ProductDto: {
        type: "object",
        required: ["title", "artistName", "category", "price", "description", "stock"],
        properties: {
          title: { type: "string" },
          artistName: { type: "string" },
          category: {
            type: "string",
            enum: ["Art Prints", "Posters", "Art Books", "Selected Collections"]
          },
          price: { type: "number" },
          description: { type: "string" },
          dimensions: { type: "string" },
          material: { type: "string" },
          stock: { type: "integer" }
        }
      },
      CartAddDto: {
        type: "object",
        required: ["productId", "quantity"],
        properties: {
          productId: { type: "string" },
          quantity: { type: "integer", minimum: 1 }
        }
      },
      OrderCreateDto: {
        type: "object",
        required: ["shippingAddress"],
        properties: {
          shippingAddress: { type: "string" }
        }
      }
    }
  },
  paths: {
    "/api/health": {
      get: {
        tags: ["Health"],
        summary: "Server health check",
        responses: { 200: { description: "Healthy status" } }
      }
    },
    "/api/auth/status": {
      get: {
        tags: ["Authentication"],
        summary: "Check whether first-run administrator setup is available",
        responses: { 200: { description: "Admin claim status" } }
      }
    },
    "/api/auth/register": {
      post: {
        tags: ["Authentication"],
        summary: "Register a new USER account",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/RegisterDto" } } }
        },
        responses: {
          201: { description: "Account created with JWT token" },
          409: { description: "Email already exists" }
        }
      }
    },
    "/api/auth/claim-admin": {
      post: {
        tags: ["Authentication"],
        summary: "One-time bootstrap claim for the first ADMIN account (locked once claimed or when ADMIN_PASSCODE is set)",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/RegisterDto" } } }
        },
        responses: {
          201: { description: "Admin claimed and authenticated" },
          403: { description: "Disabled because env passcode is configured" },
          409: { description: "Admin already claimed" }
        }
      }
    },
    "/api/auth/login": {
      post: {
        tags: ["Authentication"],
        summary: "Authenticate and receive a JWT bearer token",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/AuthCredentials" } } }
        },
        responses: {
          200: { description: "Authenticated session" },
          401: { description: "Invalid credentials" }
        }
      }
    },
    "/api/auth/me": {
      get: {
        tags: ["Authentication"],
        summary: "Get authenticated user profile",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "User profile" },
          401: { description: "Unauthorized" }
        }
      }
    },
    "/api/auth/profile": {
      patch: {
        tags: ["Authentication"],
        summary: "Update authenticated user profile",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Updated profile" }, 401: { description: "Unauthorized" } }
      }
    },
    "/api/users": {
      get: {
        tags: ["Users"],
        summary: "List all users (ADMIN only)",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "User list" }, 403: { description: "Admin required" } }
      }
    },
    "/api/users/{id}/role": {
      patch: {
        tags: ["Users"],
        summary: "Update a user role (ADMIN only)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Role updated" }, 403: { description: "Admin required" } }
      }
    },
    "/api/artists": {
      get: {
        tags: ["Artists"],
        summary: "List artists with search, filters, and pagination",
        parameters: [
          { name: "search", in: "query", schema: { type: "string" } },
          { name: "movement", in: "query", schema: { type: "string" } },
          { name: "country", in: "query", schema: { type: "string" } },
          { name: "page", in: "query", schema: { type: "integer" } },
          { name: "limit", in: "query", schema: { type: "integer" } }
        ],
        responses: { 200: { description: "Paginated artist list" } }
      },
      post: {
        tags: ["Artists"],
        summary: "Create a new artist (ADMIN only)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/ArtistDto" } } }
        },
        responses: { 201: { description: "Artist created" }, 403: { description: "Admin required" } }
      }
    },
    "/api/artists/{id}": {
      get: {
        tags: ["Artists"],
        summary: "Get artist profile and artworks by ID or slug",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Artist details" }, 404: { description: "Not found" } }
      },
      patch: {
        tags: ["Artists"],
        summary: "Update artist (ADMIN only)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Updated artist" }, 403: { description: "Admin required" } }
      },
      delete: {
        tags: ["Artists"],
        summary: "Delete artist (ADMIN only)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Deleted" }, 403: { description: "Admin required" } }
      }
    },
    "/api/artworks": {
      get: {
        tags: ["Artworks"],
        summary: "List artworks with period, year, artist, movement, country, and search filters",
        parameters: [
          { name: "search", in: "query", schema: { type: "string" } },
          { name: "period", in: "query", schema: { type: "string" } },
          { name: "movement", in: "query", schema: { type: "string" } },
          { name: "country", in: "query", schema: { type: "string" } },
          { name: "artistId", in: "query", schema: { type: "string" } },
          { name: "yearFrom", in: "query", schema: { type: "integer" } },
          { name: "yearTo", in: "query", schema: { type: "integer" } },
          { name: "page", in: "query", schema: { type: "integer" } },
          { name: "limit", in: "query", schema: { type: "integer" } }
        ],
        responses: { 200: { description: "Paginated artworks" } }
      },
      post: {
        tags: ["Artworks"],
        summary: "Create an artwork (ADMIN only)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/ArtworkDto" } } }
        },
        responses: { 201: { description: "Artwork created" }, 403: { description: "Admin required" } }
      }
    },
    "/api/artworks/facets": {
      get: {
        tags: ["Artworks"],
        summary: "Get available filter facets (periods, movements, countries, year bounds)",
        responses: { 200: { description: "Filter facets" } }
      }
    },
    "/api/artworks/{id}": {
      get: {
        tags: ["Artworks"],
        summary: "Get artwork details and related artworks",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Artwork detail" }, 404: { description: "Not found" } }
      },
      patch: {
        tags: ["Artworks"],
        summary: "Update artwork (ADMIN only)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Updated artwork" }, 403: { description: "Admin required" } }
      },
      delete: {
        tags: ["Artworks"],
        summary: "Delete artwork (ADMIN only)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Deleted" }, 403: { description: "Admin required" } }
      }
    },
    "/api/collections": {
      get: {
        tags: ["Collections"],
        summary: "List all curated collections",
        responses: { 200: { description: "Collections list" } }
      },
      post: {
        tags: ["Collections"],
        summary: "Create a collection (ADMIN only)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/CollectionDto" } } }
        },
        responses: { 201: { description: "Collection created" }, 403: { description: "Admin required" } }
      }
    },
    "/api/collections/{id}": {
      get: {
        tags: ["Collections"],
        summary: "Get collection and all included artworks",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Collection detail" }, 404: { description: "Not found" } }
      },
      patch: {
        tags: ["Collections"],
        summary: "Update collection (ADMIN only)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Updated collection" }, 403: { description: "Admin required" } }
      },
      delete: {
        tags: ["Collections"],
        summary: "Delete collection (ADMIN only)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Deleted" }, 403: { description: "Admin required" } }
      }
    },
    "/api/favorites": {
      get: {
        tags: ["Favorites"],
        summary: "List authenticated user favorite artworks",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Favorite artworks" }, 401: { description: "Unauthorized" } }
      }
    },
    "/api/favorites/{artworkId}": {
      post: {
        tags: ["Favorites"],
        summary: "Toggle artwork favorite state",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "artworkId", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Updated favorite state" }, 401: { description: "Unauthorized" } }
      },
      delete: {
        tags: ["Favorites"],
        summary: "Remove artwork from favorites",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "artworkId", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Removed from favorites" }, 401: { description: "Unauthorized" } }
      }
    },
    "/api/products": {
      get: {
        tags: ["Products"],
        summary: "List museum shop products",
        parameters: [
          { name: "category", in: "query", schema: { type: "string" } },
          { name: "search", in: "query", schema: { type: "string" } }
        ],
        responses: { 200: { description: "Product list" } }
      },
      post: {
        tags: ["Products"],
        summary: "Create shop product (ADMIN only)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/ProductDto" } } }
        },
        responses: { 201: { description: "Product created" }, 403: { description: "Admin required" } }
      }
    },
    "/api/products/{id}": {
      get: {
        tags: ["Products"],
        summary: "Get single product details",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Product detail" }, 404: { description: "Not found" } }
      },
      patch: {
        tags: ["Products"],
        summary: "Update product (ADMIN only)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Updated product" }, 403: { description: "Admin required" } }
      },
      delete: {
        tags: ["Products"],
        summary: "Delete product (ADMIN only)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Deleted" }, 403: { description: "Admin required" } }
      }
    },
    "/api/cart": {
      get: {
        tags: ["Cart"],
        summary: "Get current user shopping cart",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Cart contents" }, 401: { description: "Unauthorized" } }
      },
      post: {
        tags: ["Cart"],
        summary: "Add item to cart",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/CartAddDto" } } }
        },
        responses: { 200: { description: "Updated cart" }, 401: { description: "Unauthorized" } }
      },
      delete: {
        tags: ["Cart"],
        summary: "Clear shopping cart",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Cart cleared" } }
      }
    },
    "/api/cart/{productId}": {
      patch: {
        tags: ["Cart"],
        summary: "Update item quantity in cart",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "productId", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Updated cart" } }
      },
      delete: {
        tags: ["Cart"],
        summary: "Remove item from cart",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "productId", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Updated cart" } }
      }
    },
    "/api/orders": {
      get: {
        tags: ["Orders"],
        summary: "List authenticated user orders",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "User order history" }, 401: { description: "Unauthorized" } }
      },
      post: {
        tags: ["Orders"],
        summary: "Place an order from current shopping cart",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/OrderCreateDto" } } }
        },
        responses: { 201: { description: "Order created" }, 400: { description: "Empty cart or insufficient stock" } }
      }
    },
    "/api/admin/orders": {
      get: {
        tags: ["Orders"],
        summary: "List all museum orders (ADMIN only)",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "All orders" }, 403: { description: "Admin required" } }
      }
    },
    "/api/admin/orders/{id}/status": {
      patch: {
        tags: ["Orders"],
        summary: "Update order status (ADMIN only)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Order updated" }, 403: { description: "Admin required" } }
      }
    },
    "/api/admin/stats": {
      get: {
        tags: ["Admin"],
        summary: "Dashboard KPIs, recent users, recent orders, and activity series (ADMIN only)",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Analytics payload" }, 403: { description: "Admin required" } }
      }
    }
  }
};

// server.ts
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res)).catch(next);
  };
}
function getParam(val) {
  return Array.isArray(val) ? val[0] ?? "" : val ?? "";
}
function getQueryString(val) {
  return typeof val === "string" && val.trim().length > 0 ? val : void 0;
}
function getQueryNumber(val) {
  if (typeof val !== "string" || val.trim() === "") return void 0;
  const n = Number(val);
  return Number.isFinite(n) ? n : void 0;
}
function getQueryBool(val) {
  if (val === "true") return true;
  if (val === "false") return false;
  return void 0;
}
function createApp(customStore) {
  const app2 = express();
  const store = customStore ?? new MuseumStore();
  const authService = new AuthService(store);
  const usersService = new UsersService(store);
  const artistsService = new ArtistsService(store);
  const artworksService = new ArtworksService(store);
  const collectionsService = new CollectionsService(store);
  const favoritesService = new FavoritesService(store);
  const shopService = new ShopService(store);
  const ordersService = new OrdersService(store);
  app2.use(express.json({ limit: "1mb" }));
  app2.use(authenticateOptional);
  app2.get("/api/docs.json", (_req, res) => {
    res.json(openApiSpec);
  });
  app2.get(["/api/docs", "/api/docs/"], (_req, res) => {
    res.type("html").send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Art Museum API Documentation</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.17.14/swagger-ui.css" />
    <style>
      body { margin: 0; background: #f8f5ee; }
      .topbar { background-color: #2b2823 !important; }
      .topbar .link { color: #f8f5ee !important; }
    </style>
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.17.14/swagger-ui-bundle.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.17.14/swagger-ui-standalone-preset.js"></script>
    <script>
      window.onload = function () {
        window.ui = SwaggerUIBundle({
          url: '/api/docs.json',
          dom_id: '#swagger-ui',
          deepLinking: true,
          presets: [SwaggerUIBundle.presets.apis, SwaggerUIStandalonePreset],
          layout: 'StandaloneLayout',
        });
      };
    </script>
  </body>
</html>`);
  });
  app2.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      artists: store.db.artists.length,
      artworks: store.db.artworks.length,
      collections: store.db.collections.length
    });
  });
  app2.get("/api/auth/status", asyncHandler((req, res) => {
    res.json(authService.getStatus(req.user?.sub));
  }));
  app2.post("/api/auth/register", asyncHandler((req, res) => {
    const dto = registerDto.parse(req.body);
    const result = authService.register(dto);
    setSessionCookie(req, res, result.token);
    res.status(201).json(result);
  }));
  app2.post("/api/auth/claim-admin", asyncHandler((req, res) => {
    const dto = claimAdminDto.parse(req.body);
    const result = authService.claimAdmin(dto);
    setSessionCookie(req, res, result.token);
    res.status(201).json(result);
  }));
  app2.post("/api/auth/login", asyncHandler((req, res) => {
    const dto = loginDto.parse(req.body);
    const result = authService.login(dto);
    setSessionCookie(req, res, result.token);
    res.json(result);
  }));
  app2.post("/api/auth/logout", (req, res) => {
    clearSessionCookie(req, res);
    res.json({ ok: true });
  });
  app2.get("/api/auth/me", requireAuth, asyncHandler((req, res) => {
    res.json(authService.getMe(req.user.sub));
  }));
  app2.patch("/api/auth/profile", requireAuth, asyncHandler((req, res) => {
    const dto = updateProfileDto.parse(req.body);
    res.json(authService.updateProfile(req.user.sub, dto));
  }));
  app2.get("/api/users", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    const search = getQueryString(req.query.search);
    const roleRaw = getQueryString(req.query.role);
    const role = roleRaw === "VISITOR" || roleRaw === "USER" || roleRaw === "ADMIN" ? roleRaw : void 0;
    res.json(usersService.findAll({ search, role }));
  }));
  app2.patch("/api/users/:id/role", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    const dto = updateRoleDto.parse(req.body);
    res.json(usersService.updateRole(getParam(req.params.id), dto.role, req.user.sub));
  }));
  app2.delete("/api/users/:id", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    res.json(usersService.remove(getParam(req.params.id), req.user.sub));
  }));
  app2.get("/api/artists", asyncHandler((req, res) => {
    const result = artistsService.findAll({
      search: getQueryString(req.query.search),
      movement: getQueryString(req.query.movement),
      country: getQueryString(req.query.country),
      period: getQueryString(req.query.period),
      featured: getQueryBool(req.query.featured),
      page: getQueryNumber(req.query.page),
      limit: getQueryNumber(req.query.limit)
    });
    res.json(result);
  }));
  app2.get("/api/artists/:id", asyncHandler((req, res) => {
    res.json(artistsService.findOne(getParam(req.params.id)));
  }));
  app2.post("/api/artists", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    const dto = createArtistDto.parse(req.body);
    const artist = artistsService.create({
      ...dto,
      deathDate: dto.deathDate ?? null,
      deathPlace: dto.deathPlace ?? null,
      portraitUrl: dto.portraitUrl ?? null,
      quote: dto.quote ?? "",
      featured: Boolean(dto.featured),
      visual: dto.visual ?? {
        style: "renaissance",
        palette: ["#5D6B57", "#DFD5C3", "#8B7961", "#2B2A26"],
        motif: "figure"
      }
    });
    res.status(201).json(artist);
  }));
  app2.patch("/api/artists/:id", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    const dto = updateArtistDto.parse(req.body);
    res.json(artistsService.update(getParam(req.params.id), dto));
  }));
  app2.delete("/api/artists/:id", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    res.json(artistsService.remove(getParam(req.params.id)));
  }));
  app2.get("/api/artworks/facets", (_req, res) => {
    res.json(artworksService.getFilterFacets());
  });
  app2.get("/api/artworks", asyncHandler((req, res) => {
    const result = artworksService.findAll({
      search: getQueryString(req.query.search),
      period: getQueryString(req.query.period),
      movement: getQueryString(req.query.movement),
      country: getQueryString(req.query.country),
      artistId: getQueryString(req.query.artistId),
      collectionId: getQueryString(req.query.collectionId),
      yearFrom: getQueryNumber(req.query.yearFrom),
      yearTo: getQueryNumber(req.query.yearTo),
      popular: getQueryBool(req.query.popular),
      isLatest: getQueryBool(req.query.isLatest),
      page: getQueryNumber(req.query.page),
      limit: getQueryNumber(req.query.limit)
    });
    res.json(result);
  }));
  app2.get("/api/artworks/:id", asyncHandler((req, res) => {
    res.json(artworksService.findOne(getParam(req.params.id)));
  }));
  app2.post("/api/artworks", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    const dto = createArtworkDto.parse(req.body);
    const created = artworksService.create(dto);
    res.status(201).json(created);
  }));
  app2.patch("/api/artworks/:id", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    const dto = updateArtworkDto.parse(req.body);
    res.json(artworksService.update(getParam(req.params.id), dto));
  }));
  app2.delete("/api/artworks/:id", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    res.json(artworksService.remove(getParam(req.params.id)));
  }));
  app2.get("/api/collections", (_req, res) => {
    res.json(collectionsService.findAll());
  });
  app2.get("/api/collections/:id", asyncHandler((req, res) => {
    res.json(collectionsService.findOne(getParam(req.params.id)));
  }));
  app2.post("/api/collections", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    const dto = createCollectionDto.parse(req.body);
    res.status(201).json(collectionsService.create(dto));
  }));
  app2.patch("/api/collections/:id", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    const dto = updateCollectionDto.parse(req.body);
    res.json(collectionsService.update(getParam(req.params.id), dto));
  }));
  app2.delete("/api/collections/:id", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    res.json(collectionsService.remove(getParam(req.params.id)));
  }));
  app2.get("/api/favorites", requireAuth, asyncHandler((req, res) => {
    res.json({
      ids: favoritesService.listIdsForUser(req.user.sub),
      artworks: favoritesService.listForUser(req.user.sub)
    });
  }));
  app2.post("/api/favorites/:artworkId", requireAuth, asyncHandler((req, res) => {
    res.json(favoritesService.toggle(req.user.sub, getParam(req.params.artworkId)));
  }));
  app2.delete("/api/favorites/:artworkId", requireAuth, asyncHandler((req, res) => {
    res.json(favoritesService.remove(req.user.sub, getParam(req.params.artworkId)));
  }));
  app2.get("/api/products", asyncHandler((req, res) => {
    res.json(shopService.findAllProducts({
      category: getQueryString(req.query.category),
      search: getQueryString(req.query.search)
    }));
  }));
  app2.get("/api/products/:id", asyncHandler((req, res) => {
    res.json(shopService.findProductById(getParam(req.params.id)));
  }));
  app2.post("/api/products", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    const dto = createProductDto.parse(req.body);
    res.status(201).json(shopService.createProduct(dto));
  }));
  app2.patch("/api/products/:id", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    const dto = updateProductDto.parse(req.body);
    res.json(shopService.updateProduct(getParam(req.params.id), dto));
  }));
  app2.delete("/api/products/:id", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    res.json(shopService.removeProduct(getParam(req.params.id)));
  }));
  app2.get("/api/cart", requireAuth, asyncHandler((req, res) => {
    res.json(shopService.getCart(req.user.sub));
  }));
  app2.post("/api/cart", requireAuth, asyncHandler((req, res) => {
    const dto = cartAddDto.parse(req.body);
    res.json(shopService.addToCart(req.user.sub, dto.productId, dto.quantity));
  }));
  app2.patch("/api/cart/:productId", requireAuth, asyncHandler((req, res) => {
    const dto = cartUpdateDto.parse(req.body);
    res.json(shopService.updateCartQuantity(req.user.sub, getParam(req.params.productId), dto.quantity));
  }));
  app2.delete("/api/cart/:productId", requireAuth, asyncHandler((req, res) => {
    res.json(shopService.removeFromCart(req.user.sub, getParam(req.params.productId)));
  }));
  app2.delete("/api/cart", requireAuth, asyncHandler((req, res) => {
    res.json(shopService.clearCart(req.user.sub));
  }));
  app2.get("/api/orders", requireAuth, asyncHandler((req, res) => {
    res.json(ordersService.listForUser(req.user.sub));
  }));
  app2.post("/api/orders", requireAuth, asyncHandler((req, res) => {
    const dto = createOrderDto.parse(req.body);
    res.status(201).json(ordersService.createOrderFromCart(req.user.sub, dto.shippingAddress));
  }));
  app2.get("/api/admin/stats", requireAuth, requireRoles("ADMIN"), asyncHandler((_req, res) => {
    res.json(ordersService.getAdminStats());
  }));
  app2.get("/api/admin/orders", requireAuth, requireRoles("ADMIN"), asyncHandler((_req, res) => {
    res.json(ordersService.listAll());
  }));
  app2.patch("/api/admin/orders/:id/status", requireAuth, requireRoles("ADMIN"), asyncHandler((req, res) => {
    const dto = updateOrderStatusDto.parse(req.body);
    res.json(ordersService.updateStatus(getParam(req.params.id), dto.status));
  }));
  app2.use("/api", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found" });
  });
  app2.use((err, _req, res, _next) => {
    if (err instanceof ZodError) {
      res.status(400).json({
        error: "Validation failed",
        details: err.issues.map((i) => ({ path: i.path.join("."), message: i.message }))
      });
      return;
    }
    if (err instanceof HttpError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    console.error("[Museum Server Error]", err);
    res.status(500).json({ error: "Internal server error" });
  });
  return app2;
}
async function startServer() {
  const app2 = createApp();
  const port = Number(process.env.PORT ?? 3e3);
  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app2.use(vite.middlewares);
  } else {
    const distDir = path2.resolve(process.cwd(), "dist");
    app2.use(express.static(distDir));
    app2.get("*", (_req, res) => {
      const indexPath = path2.join(distDir, "index.html");
      if (fs2.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Build output not found. Run npm run build.");
      }
    });
  }
  app2.listen(port, "0.0.0.0", () => {
    console.log(`Art Museum server listening on http://localhost:${port}`);
    console.log(`Swagger API documentation at http://localhost:${port}/api/docs`);
  });
}
var isDirectRun = Boolean(
  process.argv[1] && import.meta.url && path2.resolve(process.argv[1]) === path2.resolve(fileURLToPath(import.meta.url))
);
if (isDirectRun) {
  startServer().catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });
}

// server/vercelHandler.ts
var app = createApp();
var vercelHandler_default = app;
export {
  vercelHandler_default as default
};

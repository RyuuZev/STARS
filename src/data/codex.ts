import { withBasePath } from "@/lib/paths";

export interface CharacterBearer {
  id: string;
  folio: string;
  name: string;
  epithet: string;
  realmTag: string;
  coordinates: string;
  relic: string;
  aetherPct: number;
  earthPct: number;
  bio: string;
  quote: string;
  portraitSrc?: string;
  portraitAlt?: string;
  constellation: {
    points: ReadonlyArray<{ x: number; y: number; size: "major" | "minor" }>;
    edges: ReadonlyArray<readonly [number, number]>;
  };
}

export interface ChronicleChapter {
  id: string;
  folio: string;
  title: string;
  subtitle: string;
  summary: string;
  isPrologue?: boolean;
}

export const HERO_DATA = {
  folio: "FOLIO 0 · THE FIRMAMENT",
  title: "STARS",
  subtitle: "CELESTIAL CODEX",
  epigraph:
    "Di balik kubah langit yang membeku, cahaya emas pernah menjadi hukum—dan bumi hanyalah gema dari bintang-bintang yang gugur.",
  scrollCue: "TURUN KE BUMI",
  image: {
    src: withBasePath("/images/hero-firmament.webp"),
    width: 1376,
    height: 768,
    alt: "Kubah langit malam dengan busur astrolabe emas halus di atas siluet pegunungan gelap",
  },
} as const;

export const AETHER_DATA = {
  folio: "FOLIO I · THE GOLDEN AETHER",
  kicker: "REALM OF HIGH MAGIC · ALTITUDE ∞",
  title: "Alam Emas",
  paragraphs: [
    "Di atas batas awan terbawah terbentang Sol-Vespera—alam tempat sihir tidak diucapkan dengan mantra biasa, melainkan diukur melalui orbit astrolabe dan tinta matahari. Setiap menara observatorium menggantung tanpa tiang, ditopang oleh sumpah kuno yang dipahat di atas cincin emas.",
    "Namun cahaya tinggi selalu menuntut keseimbangan. Emas di langit tidak pernah murah: setiap keajaiban meminjam berat dari ingatan manusia di bawahnya, meninggalkan bayangan panjang setiap kali bintang bergeser dari lintasannya.",
  ],
  triad: [
    {
      numeral: "I",
      label: "HUKUM ORBIT",
      detail: "Waktu bergerak mengikuti kemiringan cincin emas, bukan detik fana.",
    },
    {
      numeral: "II",
      label: "TINTA MATAHARI",
      detail: "Naskah surgawi ditulis memakai debu cahaya yang tak dapat dipadamkan air.",
    },
    {
      numeral: "III",
      label: "MAHAR INGATAN",
      detail: "Semakin terang segel dinyalakan, semakin cepat nama seorang penyihir terhapus di bumi.",
    },
  ],
  image: {
    src: withBasePath("/images/panel-golden-aether.webp"),
    width: 896,
    height: 1200,
    alt: "Kuil observatorium batu dan emas melayang di tengah awan indigo dengan cahaya keemasan",
    caption: "PLATE I · Observatorium Agung Sol-Vespera sebelum Retakan Ketujuh",
  },
} as const;

export const SUNDERING_DATA = {
  folio: "FOLIO II · THE SUNDERING",
  kicker: "EPOCH VII · THE ECLIPSE MERIDIAN",
  title: "Pemisahan Langit",
  paragraphs: [
    "Pada malam gerhana ketujuh, segel pusat yang mengikat Alam Emas dan Bumi Fana retak sepanjang garis meridian utara. Menara-menara observatorium berhenti berputar; lingkaran emas yang selama ribuan tahun menopang langit terbelah dan meluruh sebagai hujan bara ke arah cakrawala.",
    "Sejak malam itu, tangga antara dua dunia runtuh. Para penjaga atas mengunci kubah mereka di balik awan badai, sementara kepingan bintang yang jatuh ke bumi mendingin di dalam lumpur, batu, dan genangan hujan.",
  ],
  quote:
    "Langit tidak runtuh karena murka. Ia retak karena terlalu lama menahan nama-nama yang menolak dilupakan.",
  quoteSource: "Fragmen Ketujuh · Kitab Observatorium",
} as const;

export const BEARERS: ReadonlyArray<CharacterBearer> = [
  {
    id: "kaelen",
    folio: "I",
    name: "Kaelen Vane",
    epithet: "The Astral Cartographer",
    realmTag: "Batas Dua Alam · Twilight",
    coordinates: "RA 04h 19m · DEC +28° 14′",
    relic: "Astrolabe Retak Sol-IV",
    aetherPct: 62,
    earthPct: 38,
    bio: "Kartografer terakhir yang mampu membaca sisa orbit bintang mati hanya dari pantulan tinta di atas kertas basah. Sejak menemukan pecahan relik lembayung di reruntuhan barat, kompasnya selalu menunjuk ke arah gerhana yang belum terjadi.",
    quote:
      "Bintang yang jatuh tidak pernah benar-benar padam; ia hanya menunggu seseorang membaca koordinat lukanya.",
    constellation: {
      points: [
        { x: 150, y: 84, size: "major" },
        { x: 96, y: 142, size: "minor" },
        { x: 204, y: 138, size: "minor" },
        { x: 148, y: 186, size: "major" },
        { x: 112, y: 258, size: "minor" },
        { x: 192, y: 248, size: "minor" },
      ],
      edges: [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
        [3, 4],
        [3, 5],
      ],
    },
  },
  {
    id: "seraphina",
    folio: "II",
    name: "Seraphina Orlov",
    epithet: "Archivist of the Broken Seal",
    realmTag: "Alam Emas · Sol-Vespera",
    coordinates: "RA 11h 52m · DEC +61° 08′",
    relic: "Gulungan Segel Ketujuh",
    aetherPct: 84,
    earthPct: 16,
    bio: "Penjaga arsip tertinggi di kubah Sol-Vespera yang memilih menuruni tangga batu menuju dunia fana setelah mengetahui halaman terakhir kodex sengaja disobek oleh para tetua. Ia membawa gulungan emas yang terikat benang lembayung.",
    quote:
      "Menghafal sejarah langit adalah kutukan yang halus—setiap halaman menuntut detak jantung sebagai mahar.",
    constellation: {
      points: [
        { x: 150, y: 76, size: "major" },
        { x: 108, y: 126, size: "minor" },
        { x: 192, y: 126, size: "minor" },
        { x: 150, y: 176, size: "major" },
        { x: 114, y: 244, size: "minor" },
        { x: 186, y: 244, size: "minor" },
        { x: 150, y: 288, size: "major" },
      ],
      edges: [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
        [3, 4],
        [3, 5],
        [4, 6],
        [5, 6],
      ],
    },
  },
  {
    id: "noctis",
    folio: "III",
    name: "Noctis Reid",
    epithet: "Warden of the Ashen Gate",
    realmTag: "Bumi Fana · Ashen Gate",
    coordinates: "RA 21h 07m · DEC −19° 43′",
    relic: "Segel Sarung Tangan Besi",
    aetherPct: 24,
    earthPct: 76,
    bio: "Penjaga perbatasan paling bawah yang bertahan di antara pelataran batu dan kabut hujan. Di balik jubah besi tuanya terukir segel retak yang meredam sisa sihir liar agar tidak membakar manusia biasa yang melintas di malam hari.",
    quote:
      "Biarkan para penyihir menjaga emas mereka di atas sana. Di bawah hujan ini, besi dan janji lebih jujur dari cahaya.",
    constellation: {
      points: [
        { x: 150, y: 78, size: "minor" },
        { x: 100, y: 152, size: "major" },
        { x: 200, y: 152, size: "major" },
        { x: 150, y: 196, size: "minor" },
        { x: 150, y: 284, size: "major" },
      ],
      edges: [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
        [1, 4],
        [2, 4],
        [3, 4],
      ],
    },
  },
];

export const EARTH_DATA = {
  folio: "FOLIO IV · THE ASHEN EARTH",
  kicker: "MORTAL REALM · ALTITUDE 0",
  title: "Bumi yang Membisu",
  paragraphs: [
    "Seratus empat puluh dua musim setelah Pemisahan, langit malam bagi manusia di bawah hanyalah ruang gelap yang dingin dan tanpa suara. Menara observatorium kuno tinggal menjadi reruntuhan berlumut di tepi kota, digenangi hujan tengah malam dan cahaya bulan pucat.",
    "Namun bumi tidak sepenuhnya bebas dari sihir. Di sela batu pelataran yang pecah, satu demi satu kepingan bintang emas masih ditemukan berkilau redup di dasar air hujan—mengingatkan bahwa pintu antara dua alam tidak pernah dikunci dari dalam.",
  ],
  ledger: [
    {
      axis: "HUKUM",
      aether: "Orbit bintang & sumpah abadiah",
      earth: "Gravitasi, karat, dan waktu fana",
    },
    {
      axis: "CAHAYA",
      aether: "Sinar emas hangat dari kubah atas",
      earth: "Pantulan bulan pucat di atas batu basah",
    },
    {
      axis: "HARGA",
      aether: "Melupakan nama di dunia bawah",
      earth: "Menanggung abu setiap kali segel retak",
    },
  ],
  image: {
    src: withBasePath("/images/panel-mortal-earth.webp"),
    width: 1376,
    height: 768,
    alt: "Pelataran batu kuno basah di malam gelap dengan satu pecahan bintang emas di genangan air",
    caption: "PLATE IV · Sisa pecahan bintang emas di pelataran runtuh, 142 tahun pasca-Pemisahan",
  },
} as const;

export const CHRONICLES: ReadonlyArray<ChronicleChapter> = [
  {
    id: "prologue",
    folio: "PROLOGUE · FOLIO 00",
    title: "Langit yang Retak",
    subtitle: "Prelude of the Falling Gold",
    summary:
      "Malam ketika cincin ketujuh terbelah di puncak Sol-Vespera dan kepingan pertama menyentuh halaman batu di bumi.",
    isPrologue: true,
  },
  {
    id: "chapter-1",
    folio: "CHAPTER I · FOLIO 01",
    title: "Tinta dari Kubah Kuno",
    subtitle: "The Cartographer's Margin",
    summary:
      "Kaelen menyalin koordinat rasi terlarang dari gulungan yang mulai memudar bersama hujan musim gugur.",
  },
  {
    id: "chapter-2",
    folio: "CHAPTER II · FOLIO 02",
    title: "Sumpah Sol-Vespera",
    subtitle: "Descent of the Archivist",
    summary:
      "Seraphina menanggalkan segel kubah untuk membawa naskah asli menembus batas badai menuju dunia manusia.",
  },
  {
    id: "chapter-3",
    folio: "CHAPTER III · FOLIO 03",
    title: "Penjaga Gerbang Abu",
    subtitle: "Iron Beneath Moonlight",
    summary:
      "Di gerbang runtuh yang memisahkan dua alam, Noctis menghentikan kepingan bintang yang hampir membangunkan kota tidur.",
  },
];

export const PROLOGUE_EXCERPT = {
  folio: "PROLOGUE · FOLIO 00",
  title: "Langit yang Retak",
  epigraph:
    "Ketika langit kehilangan porosnya, bukan suara guntur yang pertama kali jatuh ke bumi—melainkan hening yang terlalu berat untuk dipikul malam.",
  paragraphs: [
    "Di puncak menara Sol-Vespera, jarum kuningan pada astrolabe agung berhenti berdetak tepat tiga tarikan napas sebelum gerhana sempurna. Debu emas yang biasanya menari di antara lengkung batu tiba-tiba membeku di udara, seakan seluruh ruang tengah menahan napas menghadapi retakan yang telah lama diramalkan dalam catatan pinggir.",
    "Seraphina menutup mata saat garis cahaya tipis membelah cincin ketujuh dari timur ke barat. Tidak ada api yang membakar kubah, hanya bunyi kaca tua yang pecah begitu pelan namun menggema hingga ke lapisan awan paling bawah. Dari celah itu, benang-benang emas terlepas dari porosnya dan meluncur turun menembus gelap menuju lembah manusia.",
    "Ribuan kaki di bawah badai, di atas pelataran batu yang telah lama ditinggalkan para peramal, Kaelen mengangkat lenteranya ketika setitik cahaya kecil jatuh tanpa suara ke dalam genangan hujan. Pantulannya tidak berpendar seperti emas para bangsawan langit—ia redup, dingin, dan dikelilingi riak air berwarna bulan pucat.",
    "Ia memungut kepingan itu sebelum air sempat membekukan sinarnya. Di ujung jarinya, garis-garis halus segel kuno mulai berdenyut redup dalam warna ungu senja: bukti pertama bahwa kitab langit tidak hancur, melainkan baru saja memulai halamannya di atas tanah fana.",
  ],
} as const;

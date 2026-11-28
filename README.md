# STARS — Celestial Codex

Halaman web lore dan pengantar kisah dark-fantasy bergaya **gulungan naskah kuno (*Celestial Codex*)** yang dibaca secara vertikal dari langit ke bumi: turun dari **Alam Emas (*The Golden Aether*)** melewati **Pemisahan Langit (*The Sundering*)** hingga **Bumi yang Membisu (*The Ashen Earth*)**.

- **Repository:** https://github.com/RyuuZev/STARS
- **GitHub Pages (Target URL):** https://ryuuzev.github.io/STARS/

---

## Fitur & Arah Desain

- **Dua Alam & Temperatur Visual:** Transisi atmosferik bertahap dari nuansa emas hangat dan padat bintang di puncak kubah hingga gelap dingin dan nyaris tanpa bintang di permukaan bumi.
- **Segel Astrolabe Reusable (`CelestialSeal`):** Satu komponen SVG inline dengan empat varian (`hero`, `divider`, `crest`, `fractured`) yang dipakai ulang sebagai pusat hero, pembatas antar-section bersama garis tipis dan bintang 4 sudut, serta pelat arsip.
- **Layout Asimetris 60/40:** Kolom naskah utama dibatasi sekitar `72ch` agar nyaman dibaca, sementara panel ilustrasi keluar dari grid menuju tepi layar.
- **Pure CSS Effects & Motion:** Vignette radial per section, grain SVG `feTurbulence` (4%), bloom tipis elemen emas, starfield `radial-gradient` berulang, garis progres gulir `1px` di bawah header (`animation-timeline: scroll()`), reveal masuk CSS `animation-timeline: view()`, serta dukungan penuh `@media (prefers-reduced-motion: reduce)` tanpa library animasi eksternal.
- **Interaktif Ringan:**
  - **Bearers of the Seal (`CharacterCodex`):** Pergantian profil 3 karakter (*Kaelen Vane*, *Seraphina Orlov*, *Noctis Reid*) dengan pelat rasi bintang & skala afinitas dua alam.
  - **Arsip Bab & Pembaca Prolog (`ChroniclesSection`):** Daftar bab bergaris tipis dengan modal pembaca naskah prolog yang mendukung navigasi keyboard (`Escape`) dan klik luar.
- **BGM Orkestra Hybrid & Scroll-Reactive:**
  - Memutar potongan *Andante maestoso* dari **Gustav Holst — *The Planets, Op. 32: IV. Jupiter*** (`/audio/celestial-theme.mp3`) melalui Web Audio `BiquadFilterNode` (*low-pass* `18000 Hz` di langit → `1100 Hz` di bumi).
  - Autoplay bertahap (mencoba saat mount lalu membuka kunci pada gestur pertama `pointerdown` / `keydown` / `touchstart` / `click`), penyimpanan preferensi mute di `localStorage` (`codex:audio-muted`), jeda otomatis saat tab tidak aktif, serta *fallback* sintesis Web Audio jika berkas MP3 gagal dimuat.

---

## Token Desain & Tipografi

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `bg` | `#070A14` | Latar utama navy gelap |
| `surface` | `#0E1424` | Permukaan panel & modal |
| `gold` | `#F2C14E` | Segel, judul aksen, bintang |
| `gold-dim` | `#B08B3E` | Inskripsi folio & hairline emas |
| `ivory` | `#F5EFE0` | Teks utama & sorotan terang |
| `accent` | `#7B5CD6` | Aksen karakter & tombol CTA |

- **Tipografi Self-Hosted (2 berkas `.woff2`):**
  - `src/fonts/cinzel-latin.woff2` — **Cinzel** untuk judul uppercase dan inskripsi folio.
  - `src/fonts/inter-latin.woff2` — **Inter** untuk teks narasi agar tetap nyaman dibaca di layar.

---

## Struktur Proyek

```text
.
├── .github/workflows/deploy.yml       # Auto-build & deploy ke GitHub Pages
├── public/
│   ├── .nojekyll
│   ├── audio/celestial-theme.mp3      # BGM orkestra (Holst - Jupiter, Public Domain)
│   └── images/
│       ├── hero-firmament.webp
│       ├── panel-golden-aether.webp
│       └── panel-mortal-earth.webp
└── src/
    ├── app/
    │   ├── globals.css                # Token @theme inline, vignette, grain, starfield, CSS motion
    │   ├── layout.tsx                 # Self-hosted font, skip-link, metadata & OpenGraph
    │   └── page.tsx                   # Alur gulungan vertikal Firmament → Earth → Chronicles
    ├── components/
    │   ├── CelestialSeal.tsx          # Satu SVG segel astrolabe reusable
    │   ├── CharacterCodex.tsx         # Showcase interaktif Dramatis Personae (40/60)
    │   ├── ChroniclesSection.tsx      # Daftar bab & modal pembaca prolog
    │   ├── CodexAudioProvider.tsx     # Engine Web Audio, autoplay bertahap, filter scroll
    │   ├── CodexAudioToggle.tsx       # Tombol SOUND · ON/OFF di navbar
    │   ├── CodexNav.tsx               # Header sticky + garis progres gulir
    │   ├── SealDivider.tsx            # Pembatas section garis emas tipis + segel
    │   └── SunderingPlate.tsx         # Pelat arsitektural retakan meridian
    ├── data/
    │   └── codex.ts                   # Teks lore, karakter, tabel dua alam, dan prolog
    ├── fonts/
    │   ├── cinzel-latin.woff2
    │   └── inter-latin.woff2
    └── lib/
        └── paths.ts                   # Helper BASE_PATH & withBasePath untuk GitHub Pages
```

---

## Kustomisasi Konten

- **Mengedit teks cerita, karakter, atau bab:** sunting `src/data/codex.ts`.
- **Menambahkan potret karakter (`.webp`):** letakkan gambar ke `public/images/`, lalu tambahkan `portraitSrc: withBasePath("/images/nama-file.webp")` dan `portraitAlt` pada item `BEARERS` di `src/data/codex.ts`.
- **Mengganti BGM:** timpa `public/audio/celestial-theme.mp3` (format MP3/audio yang didukung browser).

---

## Menjalankan Secara Lokal

Prasyarat: **Node.js 20+** dan **npm**.

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev
```

Buka `http://localhost:3000` di browser.

### Pemeriksaan & Build

```bash
# Type-check TypeScript
npx tsc --noEmit

# Linting
npm run lint

# Static export standar (tanpa basePath)
npm run build
```

Simulasi build static export untuk GitHub Pages (`/STARS`):

```powershell
# PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/STARS"; npm run build
```

```bash
# Bash / macOS / Linux
NEXT_PUBLIC_BASE_PATH=/STARS npm run build
```

---

## Deploy ke GitHub Pages

Workflow `.github/workflows/deploy.yml` sudah tersedia dan otomatis berjalan setiap ada push ke branch `main`.

1. Buka **Settings → Pages** pada repository GitHub.
2. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
3. Pastikan workflow **Deploy STARS Celestial Codex to GitHub Pages** berjalan hingga status hijau, lalu buka `https://ryuuzev.github.io/STARS/`.

---

## Kredit Musik

- **Gustav Holst — *The Planets, Op. 32: IV. Jupiter (Andante maestoso)***, dibawakan oleh *United States Air Force Heritage of America Band* (Public Domain, sumber: Wikimedia Commons).

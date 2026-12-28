# Rencana Eksperimen Web Design — `CURIO // DHABY`
> **Interactive Design Monograph, Micro-Interaction Museum & "Cari Tau" Curiosity Lab**
>
> *Eksperimen sejauh mana kualitas desain, interaksi, visual, dan rekayasa frontend bisa didorong untuk ruang personal **Dhaby Anggika Putra** — terpisah total dari portfolio engineering/klien di `../main` (`abysoft.my.id`).*

---

## 1. Visi & Posisi Proyek: Mengapa Berbeda Total dari `../main`?

Folder `../main` (**Abysoft**) sudah sangat kuat menjalankan perannya sebagai **developer & client portfolio**: fokus pada layanan bisnis, Laravel/Full-Stack, studi kasus proyek produksi, estimator proyek, dan konversi klien lewat WhatsApp dengan estetika **Kinetic Swiss-Industrial Brutalism** (`#E6E6E6` concrete, `#1A1A1A` rebar, `#FF3300` signal orange).

Folder `/experimental` ini mengambil posisi yang **sama sekali berbeda**:

| Dimensi | `../main` (Abysoft) | `/experimental` (`CURIO // DHABY`) |
|---|---|---|
| **Tujuan Utama** | Portfolio developer & akuisisi klien | **Design Portfolio & Interactive Curiosity Lab** — pembuktian puncak estetika, craft, dan eksperimen web |
| **Perasaan Pengunjung** | *"Dia developer solid, ayo kerja bareng."* | *"Gila, web ternyata bisa sehidup, seindah, dan secerdas ini."* |
| **Gaya Visual** | Swiss-Industrial Brutalism (tegas, garis hitam 2px, kontras keras) | **Atmospheric Editorial Tactilism** (galeri museum kontemporer, tipografi editorial serif, cahaya kaca cair, ruang kertas arsip) |
| **Format Interaksi** | Presentasi layanan, proyek, dan kontak | **Eksplorasi & "Cari Tau"** — pengunjung menyentuh, menggeser, membedah fisika gerak, jaringan data, warna, shader, dan membuat poster sendiri |
| **Peran Identitas Dhaby** | CV, pengalaman kerja, tech stack | **Kurator, Desainer, & Pemikir Visual** — Bandung, rasa ingin tahu (sistem, pasar, AI, estetika), manifesto craft |
| **Infrastruktur** | Laravel 10 + MySQL (shared hosting) | **Static-First Creative App** (Vite + React + TypeScript + Three.js/GLSL + GSAP + Lenis + Web Audio) — 0 backend wajib, bisa deploy ke Vercel / Cloudflare Pages / hosting statis |

### Metafora Inti: **Digital *Wunderkammer* (Cabinet of Curiosities)**
Terinspirasi dari perpaduan **website "Cari Tau"** (*The Pudding*, *Bartosz Ciechanowski*, *Neal.fun*), **Design Engineer Craft** (*Rauno Freiberg*, *Emil Kowalski*, *Linear*), dan **Museum Digital kelas Awwwards SOTY** (*Lusion*, *Active Theory*, *Stripe Press*):
- Setiap bagian bukan sekadar *section* landing page, melainkan **Ruang Pamer (Room / Exhibit)** yang bisa dieksplorasi secara taktil.
- Pengunjung tidak hanya membaca — mereka **mencari tahu cara kerja sesuatu secara langsung** melalui simulasi interaktif 60fps.
- Website ini sendiri menjadi **objek pamer desain** berkat mode **X-Ray / Design Spec Inspector** yang membedah anatomi grid, tipografi, warna, dan kurva fisika situs ini secara real-time.

---

## 2. Sistem Desain & Art Direction

### 2.1 Filosofi Visual: **"Atmospheric Editorial Tactilism"**
Menjauhi klise situs AI modern (tidak ada gradasi ungu-cyan neon generik, tidak ada kartu glassmorphism murahan, tidak ada stok foto acak). Sebaliknya, memadukan tiga material dunia nyata ke dalam layar:
1. **Obsidian Darkroom** — Ruang pamer gelap nan dalam di mana cahaya, kaca bias (*caustic glass*), dan tipografi menyala seperti sorotan galeri.
2. **Archival Washi / Fine Print** — Ruang baca terang bernuansa kertas pameran Jepang / buku desain cetak, muncul mulus melalui *scroll-driven theme morphing* saat masuk ke ruang editorial & esai.
3. **Precision Instrument** — Anotasi mikro (`FIG. 01`, koordinat `6.9175° S`, parameter pegas `k=240`, garis registrasi tipis `1px`) yang memberi kesan instrumen presisi tinggi.

### 2.2 Palet Warna (Dual-Material System)

| Token | Hex | Peran & Nuansa |
|---|---|---|
| `--bg-obsidian` | `#0B0B0D` | Latar utama ruang gelap (gallery darkroom) |
| `--bg-basalt` | `#141418` | Permukaan panel elevated & ruang instrumen |
| `--bg-washi` | `#F3EFE6` | Latar ruang editorial terang (kertas arsip hangat) |
| `--ink-ivory` | `#F5F2EB` | Teks utama di atas obsidian (kontras > 15:1) |
| `--ink-charcoal` | `#161513` | Teks utama di atas washi (kontras > 14:1) |
| `--ink-muted` | `#8E8B84` | Metadata, caption, indeks teknis |
| `--accent-amber` | `#E89D5A` | Sorotan lampu galeri hangat (*tungsten spotlight*) & fokus aktif |
| `--accent-celadon` | `#9BB8A6` | Nuansa organik tenang (referensi kabut/vegetasi Bandung) |
| `--accent-vermilion` | `#D94B38` | Stempel arsip / penanda kuratorial (evolusi halus dari oranye `main`) |
| `--hairline` | `rgba(255,255,255,0.10)` | Garis arsitektural ultra-tipis (1px) |

> **Aturan Warna Spektral:** Warna iridisensi/dispersi pelangi **hanya** hadir lewat perhitungan fisika optik di dalam shader WebGL (pembiasan kaca / *chromatic aberration* halus), tidak pernah sebagai CSS gradient dekoratif biasa.

### 2.3 Tipografi (3-Voice Editorial System)
- **Display Serif (Suara Artistik & Monumental):** `Instrument Serif` (reguler & *italic*) — ukuran masif (`clamp(3.2rem, 9vw, 9.5rem)`), *line-height* ketat (`0.88–0.94`), *optical kerning* rapat, memberi wibawa majalah seni & monograf desain.
- **Neo-Grotesque Sans (Suara UI & Narasi):** `Plus Jakarta Sans` — bersih, modern, nyaman dibaca untuk penjelasan "Cari Tau" dan navigasi UI.
- **Precision Monospace (Suara Instrumen & Telemetri):** `JetBrains Mono` — untuk indeks (`01 / 06`), koordinat Bandung, angka metrik, slider parameter fisika, dan mode X-Ray.

### 2.4 Bahasa Gerak (Motion Grammar)
- **Architectural Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` untuk reveal dan transisi ruang (cepat masuk, mendarat sangat lembut tanpa mantul murahan).
- **Real Spring Physics:** Interaksi pointer (drag, dock, dial, magnetic card) memakai solver pegas diferensial nyata (`stiffness`, `damping`, `mass`), bukan CSS transition kaku.
- **Scroll Choreography:** `Lenis` smooth inertia terintegrasi dengan `GSAP ScrollTrigger` — kecepatan scroll mempengaruhi distorsi halus shader dan *skew* editorial di galeri.

---

## 3. Arsitektur Pengalaman: 5 Ruang Pamer (Acts)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  GLOBAL LAYERS (Selalu Aktif & Kohesif di Seluruh Situs)                │
│  [1] Persistent WebGL Shader Stage   [2] Procedural Web Audio Engine    │
│  [3] X-Ray Design Spec Mode (Shift+X) [4] Spatial Command Atlas (⌘K)    │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
        ┌───────────────────────────┼───────────────────────────┐
        ▼                           ▼                           ▼
  ACT I: ATRIUM            ACT II: "CARI TAU" LAB      ACT III: MONOGRAPH
  Living GLSL Hero         4 Interactive Visual         6 Art-Directed Design
  & Spatial Portals        Explainers (Playable)        Exhibits + Poster Maker
        │                           │                           │
        └───────────────────────────┼───────────────────────────┘
                                    ▼
        ┌───────────────────────────────────────────────────────┐
        │  ACT IV: CRAFT SANDBOX        ACT V: BANDUNG NOTEBOOK │
        │  6 Tactile Micro-Interaction  Personal Manifesto,     │
        │  Sculptures (Playable UI)     Taste Shelf & Time Sky  │
        └───────────────────────────────────────────────────────┘
```

---

### ACT I — THE ATRIUM (Pintu Masuk & Panggung Cahaya WebGL)
Pengalaman pertama dalam 3 detik yang langsung membedakan situs ini dari 99% website biasa:
- **Real-Time GLSL Atmospheric Lightfield:** Kanvas Three.js full-screen dengan custom fragment shader (*Obsidian Silk & Liquid Caustics*) yang bereaksi lembut terhadap arah gerakan kursor, klik (gelombang riak optik), dan **waktu lokal Bandung secara real-time** (palet cahaya beradaptasi halus antara fajar, siang berkabut, senja amber, dan malam obsidian).
- **Sculptural Kinetic Headline:** Tipografi serif monumental (*"CURIO — An Archive of Curiosity & Digital Craft"*) dengan efek *masked rise reveal* dan interaksi kedekatan pointer (*subtle optical tracking & italic shift*).
- **Floating Curatorial Portals:** 3–4 kartu indeks melayang dengan efek *specular rim lighting* dan inersia magnetik yang langsung mengantar pengunjung ke ruang pamer pilihan (*Cari Tau*, *Monograph*, *Craft Sandbox*, *Notebook*).
- **Top Instrument Rail:** Jam live Bandung (`WIB`), status atmosfer, tombol **Audio Synth** (dengan waveform animasi halus), tombol **X-Ray**, dan shortcut **`⌘K` Atlas**.

---

### ACT II — RUANG "CARI TAU" (Interactive Visual Explainers)
Jantung dari inspirasi **"website cari tau"** — pengunjung tidak disuruh membaca paragraf panjang, melainkan **mencoba langsung** dan mendapatkan momen *"oh, ternyata begini cara kerjanya!"* melalui 4 modul eksplorasi interaktif:

#### 1. *Anatomy of Motion* — Mengapa UI yang Bagus Terasa "Hidup"?
- **Pengalaman Interaktif:** Pengunjung menarik sebuah bola kaca/logam bermassa, lalu membandingkan langsung 3 mesin gerak: **Linear**, **Cubic-Bezier**, dan **Spring Physics** nyata.
- **Kontrol Live:** Slider `Stiffness`, `Damping`, dan `Mass` + grafik gelombang fase real-time (*oscillation plot*) + efek *interruption test* (klik cepat berkali-kali untuk merasakan mengapa spring tidak pernah "patah" saat arah dibalik di tengah jalan).
- **Audio Feedback:** Opsional nada halus yang pitch-nya mengikuti kecepatan gerak objek.

#### 2. *Invisible Networks* — Bagaimana Jaringan, Pasar, dan Pengaruh Terbentuk?
- **Pengalaman Interaktif:** Terinspirasi dari ketertarikan Dhaby pada grafik kepemilikan saham IDX & sistem data — disulap menjadi **simulasi graf konstelasi force-directed interaktif**!
- **Kontrol Live:** Klik untuk menambah node baru, tarik node untuk melihat gaya gravitasi/tolak-menolak, aktifkan mode **"Ripple Cascade"** (klik satu titik sentral untuk melihat gelombang pengaruh menyebar ke seluruh jaringan), dan ganti lensa skenario (*Klaster Pasar*, *Jaringan Informasi*, *Arsitektur Sistem*).

#### 3. *Optical Color & Light Lab* — Mengapa Warna Digital Sering "Menipu" Mata?
- **Pengalaman Interaktif:** Membedah perbedaan ruang warna **sRGB vs. OKLCH (Perceptual Uniformity)** dan demonstrasi **Simultaneous Contrast Illusion** (dua warna identik terlihat berbeda drastis karena latar belakangnya — pengunjung bisa menggeser jembatan pembanding untuk membuktikannya sendiri!).
- **Kontrol Live:** Slider *Luminance*, *Chroma*, *Hue*, dan *Glass Dispersion* yang secara langsung mewarnai ulang sebuah mini-poster arsitektural di sebelahnya dan menghitung skor kontras WCAG real-time.

#### 4. *How Machines Read Language* — Dari Kalimat ke Vektor Makna
- **Pengalaman Interaktif:** Terinspirasi dari ketertarikan Dhaby di dunia AI & NLP — pengunjung mengetik kalimat pendek (Bahasa Indonesia atau Inggris) dan melihat secara visual:
  1. Pemecahan kalimat menjadi **token berwarna** secara instan.
  2. Peta **Attention Lines** (garis melengkung bercahaya yang menghubungkan kata subjek–predikat–konteks).
  3. Proyeksi posisi kata di **ruang semantik 2D** yang bisa di-hover dan digeser.
- **Arsitektur:** Menggunakan mesin deterministik lokal di browser (*0ms latency*, 100% jalan tanpa API key), dirancang bersih agar kelak bisa dihubungkan ke **Gemini API** jika diinginkan.

---

### ACT III — THE DESIGN MONOGRAPH GALLERY (Portfolio Desain Kelas Agensi)
Sesuai arahan: *"bukan portolio saya, tapi portoflio design yang sangat bagus."*
Ruang ini bergeser mulus ke nuansa **Archival Editorial** dan menampilkan **6 Pameran Desain (Art-Directed Concept & Personal Reinterpretations)** — menunjukkan jangkauan rasa desain (*design range*) mulai dari luxury, arsitektur, data journalism, hingga produk digital:

| No | Judul Pameran | Domain Desain | Fokus Craft Visual & Interaksi |
|---|---|---|---|
| **01** | **KALA — Horology Monograph** | Luxury Editorial & Product | Tipografi serif tajam, *macro metallic sheen*, penceritaan kronologi bergulir lambat |
| **02** | **PAVILION 06 — Bandung Modernism** | Architectural Spatial Web | Estetika kertas Washi & beton hangat, transisi *curtain mask*, tata letak asimetris museum |
| **03** | **ZAKU — Editorial Ledger Edition** | Product Redesign Concept | Reinterpretasi produk pribadi Dhaby (*Zaku*) menjadi pengalaman finansial seindah buku catatan cetak + interaksi chat minimalis ultra-taktil |
| **04** | **CARTONET — IDX Market Cartography** | Editorial Data Journalism | Mengubah data pasar & kepemilikan menjadi peta kartografi bergaya *Swiss print* & *The New York Times Graphics* |
| **05** | **SORA — Botanical Sensory Studio** | Luxury E-Commerce & Brand | Transisi warna organik sesuai mood aroma, komposisi fotografi editorial penuh ruang napas |
| **06** | **ATELIER TYPE — Live Poster Studio** | **Interactive Generative Tool** | **Bukan sekadar pajangan!** Pengunjung bisa memilih layout Swiss/Editorial, mengetik judul sendiri, mengatur kerning, warna pigmen, tekstur kertas, dan **mengunduh poster resolusi tinggi (.PNG)** langsung dari browser! |

**Interaksi Galeri:**
- **Editorial Lens Track & Velocity Skew:** Saat digulir/digeser, kartu pameran bereaksi dengan kemiringan halus berbasis kecepatan scroll dan *image reveal parallax*.
- **Full-Screen Monograph Drawer:** Mengklik setiap pameran membuka halaman *case study* desain lengkap — lengkap dengan *Art Direction Breakdown*, *Color Swatch Strip*, *Typography Specimen*, *Interactive Prototype Preview*, dan visual eksklusif hasil art-direction khusus (bukan stok foto generik!).

---

### ACT IV — THE CRAFT SANDBOX (Museum Mikro-Interaksi Taktil)
Ruang bermain interaktif bergaya **Design Engineering Showcase** (terinspirasi dari `rauno.me/craft` & standar interaksi Apple/Linear). Tersusun dalam grid pameran asimetris dengan **6 artefak UI yang seluruhnya bisa dimainkan langsung**:

1. **Precision Rotary Dial** — Kenop putar analog di layar yang bisa diputar pakai mouse drag / scroll wheel, lengkap dengan *magnetic detent snap* setiap 15° dan suara *mechanical click* sintetis dari Web Audio API.
2. **Liquid Refraction Magnifier** — Lensa kaca taktil yang bisa digeser di atas komposisi tipografi & pola geometris, menampilkan distorsi pembiasan cahaya dan *chromatic rim* real-time.
3. **Physics-Driven Magnification Dock** — Dock ikon presisi dengan kurva pembesaran Gaussian berbasis jarak pointer + pantulan pegas halus saat diklik.
4. **Proximity Kinetic Typography** — Grid huruf besar yang ketebalan, kemiringan, dan skalanya bergelombang secara real-time mengikuti posisi kursor seperti permukaan kain/air.
5. **Interactive 3D Shader Material Orb** — Bola 3D Three.js yang bisa diputar 360° dan diganti materialnya secara instan: *Obsidian Silk*, *Liquid Mercury*, *Frosted Amber Glass*, dan *Iridescent Ceramic*.
6. **Tactile State-Machine Pill** — Demonstrasi transisi *morphing* satu tombol melalui 5 state (*Idle → Hold to Charge → Processing Waveform → Morphing Success Seal → Reset*) dengan koreografi *timing* milidetik yang memuaskan.

---

### ACT V — THE BANDUNG NOTEBOOK (Sentuhan Pribadi Dhaby)
Penutup yang tenang, jujur, dan sangat personal — tanpa berubah menjadi CV:
- **Design Manifesto:** Esai pendek penuh karakter tentang *"Membangun Software yang Layak Disentuh, Bukan Sekadar Dipakai"* (mendukung toggle **ID / EN**).
- **Curated Shelf of Curiosities:** Rak kurasi interaktif bergaya punggung buku/arsip vinyl yang bisa ditarik keluar — berisi referensi desain, arsitektur, prinsip tipografi, dan buku/ide yang membentuk selera visual Dhaby.
- **Bandung Live Horizon Card:** Menampilkan jam lokal Bandung (`WIB`), koordinat `6.9175° S, 107.6191° E`, gradien langit atmosferik yang berubah mengikuti jam matahari nyata, dan tautan sunyi namun elegan ke kembaran engineering-nya (`abysoft.my.id`), GitHub, & LinkedIn.
- **Monumental Colophon Footer:** Tipografi penutup `CURIO // DHABY` berukuran penuh dengan detail teknis (*"Crafted with WebGL, Spring Physics & Web Audio — 0 Stock Templates"*) dan tombol *smooth return to Atrium*.

---

## 4. Empat Lapisan Sistem Khas (Signature Global Features)

Inilah detail tersembunyi yang membuat pengalaman terasa seperti **karya pemenang penghargaan desain**:

1. **X-Ray / Design Spec Inspector (`Shift + X` atau tombol di navbar)**
   - Mengaktifkan overlay arsitektural transparan di atas website yang sedang berjalan!
   - Menampilkan garis kolom grid 12-kolom, bounding box struktural, HUD live FPS & scroll velocity, dan tooltip spesifikasi desain saat hover ke elemen apa pun (nama font, ukuran, warna hex, nilai spring/easing).
   - Menjadikan situs ini sekaligus **website "Cari Tau" tentang desain situs itu sendiri**.
2. **Procedural Web Audio Engine (Zero File MP3 / WAV)**
   - Seluruh suara dihasilkan secara matematis menggunakan **Web Audio API** (`OscillatorNode`, `BiquadFilter`, envelope ADSR): klik kayu lembut untuk hover, detent mekanis untuk rotary dial, harmoni lembut saat berpindah ruang.
   - **Default: OFF** (menghormati etika UX), dengan indikator halus mengundang pengunjung menyalakannya untuk pengalaman penuh.
3. **Spatial Command Atlas (`⌘K` / `Ctrl+K`)**
   - Palet perintah cepat bergaya Linear/Raycast untuk melompat instan ke ruang mana pun (*Atrium*, *Cari Tau*, *Monograph*, *Poster Studio*, *Craft Sandbox*, *Notebook*), mengganti bahasa (`ID / EN`), menyalakan Audio, atau mengaktifkan mode X-Ray.
4. **Scroll-Driven Atmosphere Morphing**
   - Warna latar, warna aksen, dan uniform shader WebGL bertransisi secara halus saat pengunjung berpindah antar ruang (*Obsidian Darkroom* → *Deep Basalt Lab* → *Archival Washi Gallery* → *Obsidian Sandbox* → *Warm Dusk Notebook*).

---

## 5. Peta Pemanfaatan Seluruh Skill & Kapabilitas

Untuk menjawab tantangan *"sejauh mana kamu bisa, terinspirasi dari semua skill yang kamu punya"*, proyek ini memadukan seluruh kapabilitas secara nyata (bukan gimik):

| Kapabilitas / Skill | Penerapan Nyata di `CURIO // DHABY` |
|---|---|
| **Art Direction & Bespoke Image Generation** (`image-generator` / Nano Banana) | Menghasilkan seri visual editorial eksklusif yang 100% seragam secara pencahayaan & palet untuk ke-6 pameran di *Design Monograph Gallery* (horology macro, Bandung brutalist-tropical pavilion, botanical vessel, abstract glass sculpture) — **nol foto stok pasaran**. |
| **Creative Coding & Custom GLSL Shaders** | Menulis vertex & fragment shader GLSL khusus di Three.js (fluid lightfield, chromatic refraction, interactive 3D material orb) yang berjalan mulus 60fps. |
| **Interactive Explainers ("Cari Tau")** | Membangun 4 simulasi sains/desain/komputasi interaktif (fisika pegas, teori graf, persepsi warna OKLCH, visualisasi token & attention bahasa). |
| **Micro-Interaction & Tactile UI Engineering** | Membangun 6 komponen sandbox bermutu *design engineer* + Poster Generator dengan ekspor Canvas-to-PNG resolusi tinggi. |
| **Procedural Sound Design** | Synthesizer audio ringan berbasis Web Audio API murni tanpa membebani ukuran bundle. |
| **Performance, LCP & Accessibility QA** (`chrome-devtools`, `a11y-debugging`, `debug-optimize-lcp`) | Setelah pembangunan selesai, situs akan diaudit langsung di Chrome: verifikasi visual desktop & mobile, audit kontras & navigasi keyboard (a11y), pengecekan LCP & frame rate, serta memastikan 0 error di console. |
| **Opsi Ekstensi AI (Fase Opsional)** (`gemini-api-dev`) | Modul *How Machines Read Language* & *Curiosity Explorer* dirancang dengan antarmuka adapter bersih — default 100% jalan offline/statis, namun siap disambungkan ke Gemini API jika suatu hari ingin diberi fitur "Cari Tau Apa Saja" dinamis secara live. |

---

## 6. Arsitektur Teknis & Struktur Proyek

### Stack Pilihan
- **Build & Core:** `Vite 6` + `React 19` + `TypeScript` (strict mode)
- **Styling:** `Tailwind CSS` + custom CSS variables & layered design tokens
- **3D & Shaders:** `three` (vanilla Three.js controller terisolasi dalam React wrapper agar stabil, ringan, tanpa konflik peer dependency, kontrol penuh atas RAF loop & memory disposal)
- **Motion & Scroll:** `gsap` (`ScrollTrigger`) + `lenis` + custom lightweight spring physics solver (`src/lib/spring.ts`)
- **Typography:** Self-hosted / Google Fonts preload untuk `Instrument Serif`, `Plus Jakarta Sans`, dan `JetBrains Mono`
- **Icons:** Custom minimalist geometric SVG icons (konsisten *stroke-width* `1.5px`)
- **Deployment Target:** Static output (`dist/`) — langsung siap deploy ke **Cloudflare Pages**, **Vercel**, **Netlify**, atau bahkan subfolder di shared hosting tanpa butuh Node.js di server!

### Struktur Direktori yang Direncanakan
```text
experimental/
├── DESIGN_PLAN.md                 # Dokumen rencana ini
├── index.html                     # Entry HTML, meta SEO/OG, font preload
├── package.json
├── vite.config.ts
├── tsconfig.json
├── public/
│   ├── favicon.svg                # Monogram geometris CURIO // DHABY
│   └── images/exhibits/           # Aset visual editorial hasil art-direction khusus
└── src/
    ├── main.tsx
    ├── App.tsx                    # Orchestrator ruang, transisi tema & global state
    ├── styles/
    │   ├── tokens.css             # Dual-material color tokens, spacing, type scale
    │   └── global.css             # Hairlines, grain overlay, reduced-motion, X-Ray CSS
    ├── data/
    │   ├── i18n.ts                # Konten bilingual ID / EN yang puitis & tajam
    │   ├── monographs.ts          # Data 6 pameran desain + spec breakdown
    │   └── notebook.ts            # Manifesto, rak kurasi selera, tautan personal
    ├── lib/
    │   ├── sound.ts               # Procedural Web Audio synthesizer (0 MP3)
    │   ├── spring.ts              # Real-time spring physics solver (RK4 / semi-implicit Euler)
    │   ├── colorScience.ts        # Konversi & kalkulasi OKLCH, sRGB, kontras WCAG
    │   └── tokenizer.ts           # Mesin visualisasi token & attention lokal
    ├── components/
    │   ├── webgl/
    │   │   ├── AtriumStage.tsx    # Persistent GLSL Liquid Lightfield backdrop
    │   │   ├── MaterialOrb.tsx    # Interactive 3D shader sphere (Craft Sandbox)
    │   │   └── shaders.ts         # Custom GLSL vertex & fragment shaders
    │   ├── chrome/
    │   │   ├── TopRail.tsx        # Smart minimal header, Bandung clock, Audio/X-Ray/⌘K
    │   │   ├── CustomCursor.tsx   # Context-aware editorial cursor (desktop pointer only)
    │   │   ├── CommandAtlas.tsx   # Spatial ⌘K command palette
    │   │   └── XRayOverlay.tsx    # Live Grid, Typography & FPS Inspector mode
    │   ├── sections/
    │   │   ├── AtriumHero.tsx     # Act I — Hero & Floating Spatial Portals
    │   │   ├── CariTauLab.tsx     # Act II — Hub 4 Interactive Visual Explainers
    │   │   ├── MonographGallery.tsx # Act III — 6 Exhibits + Full-Screen Case Study Drawer
    │   │   ├── CraftSandbox.tsx   # Act IV — 6 Playable Micro-Interaction Sculptures
    │   │   └── BandungNotebook.tsx # Act V — Manifesto, Curated Shelf & Colophon Footer
    │   ├── explainers/
    │   │   ├── MotionAnatomy.tsx  # Spring vs Bezier vs Linear physics lab
    │   │   ├── NetworkCanvas.tsx  # Interactive Force-Directed Graph & Ripple Cascade
    │   │   ├── OpticalColorLab.tsx # OKLCH + Simultaneous Contrast Illusion Lab
    │   │   └── LanguageSpace.tsx  # Live Tokenizer + Attention Arcs + 2D Meaning Map
    │   └── sandbox/
    │       ├── RotaryDial.tsx     # Tactile analog dial with mechanical audio detents
    │       ├── RefractionLens.tsx # Draggable chromatic glass magnifier
    │       ├── PhysicsDock.tsx    # Gaussian spring magnification dock
    │       ├── KineticType.tsx    # Proximity wave typography matrix
    │       ├── StatePill.tsx      # Hold-to-confirm morphing state machine
    │       └── PosterStudio.tsx   # Live Editorial Poster Maker + PNG Export
    └── hooks/
        ├── useBandungTime.ts      # Live WIB clock & solar-phase palette calculation
        ├── useLenisScroll.ts      # Lenis + GSAP ScrollTrigger sync + velocity tracker
        └── useReducedMotion.ts    # Deteksi & kepatuhan prefers-reduced-motion
```

---

## 7. Standar Kualitas, Performa & Aksesibilitas

1. **Target 60fps yang Realistis & Adaptif:**
   - WebGL membatasi `pixelRatio` di `Math.min(window.devicePixelRatio, 2)`.
   - Setiap canvas WebGL/2D memakai `IntersectionObserver` — **otomatis pause** saat tidak terlihat di viewport agar CPU/GPU laptop & HP tetap dingin.
   - Graceful fallback: jika WebGL tidak tersedia di perangkat lama, otomatis turun ke lapisan gradien CSS atmosferik tanpa layar rusak/hitam.
2. **Responsivitas Mobile & Touch-First:**
   - Custom cursor dan efek hover-only otomatis nonaktif pada `pointer: coarse`.
   - Seluruh eksperimen (*Rotary Dial*, *Motion Anatomy*, *Network Graph*, *Poster Studio*) mendukung `PointerEvents` (`pointerdown`, `pointermove`, `pointerup`) sehingga sama asyiknya disentuh di layar HP maupun mouse/trackpad desktop.
3. **Aksesibilitas (WCAG AA/AAA):**
   - Kepatuhan penuh pada `prefers-reduced-motion: reduce` (animasi scroll dimatikan, shader tampil sebagai frame artistik statis, transisi langsung tanpa jeda).
   - Navigasi keyboard lengkap (`Tab`, `Escape` untuk tutup drawer/`⌘K`, `Shift+X` untuk X-Ray), semantic landmarks, dan kontras teks terverifikasi.
4. **Zero-Jank & Clean Engineering:**
   - Tidak ada preloader palsu yang memblokir LCP; konten *above-the-fold* tampil langsung dalam < 500ms.
   - Code-splitting otomatis (modul berat seperti Three.js Material Orb / Poster Studio dimuat bersih tanpa menghambat render awal).

---

## 8. Roadmap Eksekusi Bertahap

Pengerjaan akan dibagi menjadi **6 Fase Terukur** agar setiap lapisan benar-benar matang dan bisa diuji visualnya:

- [ ] **Fase 1 — Pondasi Proyek, Design Tokens & Global Chrome**
  - Setup Vite + React + TypeScript + Tailwind + Three.js + GSAP + Lenis.
  - Membangun sistem token Dual-Material (`obsidian` ↔ `washi`), tipografi, `TopRail`, `CommandAtlas (⌘K)`, `SoundEngine` (Web Audio), `XRayOverlay`, dan `CustomCursor`.
- [ ] **Fase 2 — Act I: The Atrium (GLSL Shader & Kinetic Hero)**
  - Menulis custom GLSL *Obsidian Silk & Liquid Caustics* shader yang responsif terhadap pointer, klik, scroll, dan waktu lokal Bandung.
  - Membangun Kinetic Editorial Hero + Floating Curatorial Portals.
- [ ] **Fase 3 — Act II: Ruang "Cari Tau" (4 Interactive Visual Explainers)**
  - Membangun *Anatomy of Motion*, *Invisible Networks*, *Optical Color & Light Lab*, dan *How Machines Read Language* — semua 100% interaktif dan responsif touch/mouse.
- [ ] **Fase 4 — Act III: Design Monograph Gallery & Bespoke Visuals**
  - Menghasilkan seri visual art-directed eksklusif menggunakan `image-generator` (Nano Banana) untuk pameran desain agar tampil layaknya editorial studio sungguhan.
  - Membangun galeri *velocity-skew*, Full-Screen Case Study Drawer, dan **Atelier Type — Live Poster Studio (dengan export PNG)**.
- [ ] **Fase 5 — Act IV & V: Craft Sandbox + The Bandung Notebook**
  - Membangun 6 artefak mikro-interaksi (*Rotary Dial*, *Refraction Lens*, *Physics Dock*, *Kinetic Type*, *3D Material Orb*, *State Pill*).
  - Membangun *Bandung Notebook* (Manifesto ID/EN, Curated Shelf, Live Horizon Card, Colophon Footer) serta transisi *scroll-driven theme morphing*.
- [ ] **Fase 6 — Polish, Browser Visual QA, Performance & A11y Audit**
  - Build produksi (`npm run build`), verifikasi TypeScript & bundle size.
  - Inspeksi langsung di browser (desktop & mobile viewport), pengujian seluruh interaksi, audit aksesibilitas, pengecekan LCP/FPS, dan perbaikan detail terakhir hingga benar-benar rapi.

---

## 9. Keputusan Cepat Sebelum Eksekusi

Sebelum mulai menulis kode di Fase 1, silakan tinjau rencana ini dan beri tahu jika ada yang ingin disesuaikan:

1. **Nama / Judul Situs:** Cocok dengan **`CURIO // DHABY`** (Digital *Wunderkammer* & Design Monograph), atau ingin nama lain (misal `ATELIER.DHABY`, `MONOGRAPH`, `ABY.LAB`, dll.)?
2. **Bahasa Utama:** Default **Bahasa Indonesia** dengan toggle ke **English** (bilingual), atau default **English** bergaya galeri internasional dengan toggle ID?
3. **Aset Visual Editorial:** Setuju kita buatkan **visual art-directed khusus** (via AI image generation) untuk 6 pameran di *Design Monograph Gallery* agar tidak memakai stok foto sama sekali?
4. **Cakupan Eksekusi:** Langsung bangun **seluruh 6 fase lengkap** secara bertahap, atau ingin mulai dari prototipe visual inti dulu (Fase 1–2) untuk merasakan atmosfernya sebelum lanjut ke ruang lainnya?

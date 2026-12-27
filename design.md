# Design System Specification — OddCommon Reference Architecture

> **Status:** Complete Multi-Page Live-DOM & Visual Reference Specification  
> **Primary Live Reference:** `https://www.oddcommon.com/` (inspected at `1440×900` desktop viewport across `/`, `/work`, `/work/cleoai`, `/expertise`, `/commoners`, `/careers`, and `/contact`)  
> **Awwwards Reference (Current Build — SOTD):** `https://www.awwwards.com/sites/oddcommon-website` (*Site of the Day — Mar 13, 2025*, **7.54/10** + *Developer Award* **7.31/10**)  
> **Awwwards Reference (Legacy Build — HM):** `https://www.awwwards.com/sites/oddcommon` (*Honorable Mention — Nov 19, 2021*, palette `#000`, `#ffffff`, `#ECD06F`, React/Gatsby)  
> **Purpose:** Panduan mutlak (*single source of truth*) untuk men-generate kode frontend website company profile bergaya Swiss-Brutalist Editorial × Creative Tech Studio — stack-agnostic (siap diterapkan ke Next.js, Vite+React, SvelteKit, Astro, maupun Vanilla HTML/CSS/JS).

---

## 1. Visual Direction & Awwwards Benchmark

### 1.1 Awwwards Audit Summary (`oddcommon-website`, Mar 2025)
| Dimensi | Nilai Terukur |
|---|---|
| **Overall SOTD Score** | **7.54 / 10** (Design `7.66` · Usability `7.26` · Creativity `7.76` · Content `7.51`) |
| **Developer Award Score** | **7.31 / 10** (Semantics `7.20` · Animations `7.40` · Accessibility `7.20` · WPO `7.40` · Responsive `7.40` · Markup `7.20`) |
| **Highlighted Elements** | 1. *Cursor animation on the logo* (Mouse Interaction) · 2. *Menu* (Fixed Bottom Bar + Kinetic Flip) · 3. *Horizontal scroll navigation* (Scroll) · 4. *Meet the team* (`/commoners` & `.person-block`) |
| **Tags & Categories** | Business & Corporate · Design Agencies · Technology · Clean · Interaction Design |

### 1.2 Core Aesthetic Principles
- **Swiss Editorial Grid meets Kinetic Brutalism:** Seluruh halaman dibingkai dalam sel-sel persegi tajam (`border-radius: 0px`) yang dipisahkan oleh garis hairline `1px` (`--border-color`), tanpa drop-shadow, tanpa card melayang, dan tanpa gradient latar belakang.
- **High-Contrast Monochromatic Base + Electric Acid-Yellow Signal:** Permukaan dominan menggunakan off-white kertas bertekstur film-grain (`#f4f4f4` / `#fff`) dan charcoal ink (`#252424`) — bukan pure `#000000` — dengan **satu aksen tunggal** kuning elektrik (`#ffea28`) yang dipakai secara disiplin untuk marquee header, eyebrow bar, CTA arrow tile, custom cursor, badge section heading, dan hover state.
- **Tactile Analog Noise Layer:** Seluruh viewport dilapisi tekstur noise piksel statis beranimasi (`noise.png`, `image-rendering: pixelated`, `opacity: 0.07` pada light mode / `0.05` pada dark mode) agar permukaan terasa seperti kertas cetak risograph/editorial, bukan kanvas digital flat.
- **Gallery-First Framing:** Pada desktop (`>= 1024px` & tinggi `>= 640px`), homepage terkunci di antara **Fixed Top Header (`78px`)** dan **Fixed Bottom Navigation Bar (`78px`)**, menciptakan jendela kanvas horizontal `calc(100svh - 156px)` yang digulir secara horizontal menggunakan scroll wheel vertikal (via Lenis). Semua subpage (`/work`, `/expertise`, `/commoners`, `/careers`, `/contact`, detail studi kasus) mengalir vertikal dalam margin `--side-padding: 40px` dengan top header tetap fixed dan bottom nav auto-hide saat scroll turun.
- **Editorial Photography Treatment:** Foto anggota tim (*Commoners*) selalu **hitam-putih (B&W) high-contrast**, sedangkan fotografi studi kasus dan kantor (`/contact`) berwarna penuh (*full-bleed*) agar kontras terhadap kanvas monokrom.
- **Geometric Brand Motif (`O` / `D`):** Mask lingkaran (`50%`) dan setengah-pil (`0 50% 50% 0` / `50% 0 0 50%`) di atas kotak kuning `1:1` muncul secara konsisten di Hero dan Banner `/expertise`.

---

## 2. Color Tokens (CSS Variables)

Semua nilai diekstrak langsung dari `:root` dan `[data-theme="dark"]` pada stylesheet produksi `oddcommon.com`.

```css
:root {
  /* === Raw Brand Primitives === */
  --black: #252424;       /* Primary Charcoal Ink (JANGAN gunakan #000000 untuk teks/surface) */
  --yellow: #ffea28;      /* Electric Acid Yellow Accent */
  --full-white: #ffffff;  /* Noise Backdrop Layer (Light Mode) */
  --white: #f4f4f4;       /* Primary Light Surface / Off-White Canvas */
  --light-gray: #c8c8c8;  /* Hairline Grid Border (Light Mode) & Secondary Ink (Dark Mode) */
  --gray: #757575;        /* Muted Secondary Ink (Light Mode — dipakai pada detail notes) */
  --dark-gray: #363636;   /* Hairline Grid Border (Dark Mode) */

  /* === Semantic Tokens (Light Mode Default) === */
  --foreground-color: var(--black);
  --background-color: var(--white);
  --border-color: var(--light-gray);
  --mid-color: var(--gray);
  --fg-color: var(--foreground-color);
  --bg-color: var(--background-color);
  --accent-color: var(--yellow);
  --noise-bg-color: var(--full-white);
  --scrim-dark: rgba(0, 0, 0, 0.5);              /* Case-study banner solidBg overlay */
  --indicator-shade: rgba(55, 55, 55, 0.2);      /* Carousel progress track (Light) */

  /* === Layout Dimensions === */
  --header-height: 70px;
  --side-padding: 20px;

  /* === Motion & Easing Tokens === */
  --evil-ease: cubic-bezier(0.666, 0, 0.237, 1);
  --power4-in: ease-in;
  --power4-in-out: ease-in-out;
  --power4-out: ease-out;
}

@media (min-width: 768px) and (min-height: 640px) {
  :root {
    --header-height: 78px;
    --side-padding: 40px;
  }
}

@media (max-height: 512px) {
  :root {
    --header-height: 45px !important;
  }
}

[data-theme="light"] {
  --foreground-color: var(--black);
  --background-color: var(--white);
  --border-color: var(--light-gray);
  --mid-color: var(--gray);
  --noise-bg-color: var(--full-white);
  --fg-color: var(--foreground-color);
  --bg-color: var(--background-color);
  --indicator-shade: rgba(55, 55, 55, 0.2);
}

[data-theme="dark"] {
  --foreground-color: var(--white);
  --background-color: var(--black);
  --border-color: var(--dark-gray);
  --mid-color: var(--light-gray);
  --noise-bg-color: var(--black);
  --fg-color: var(--foreground-color);
  --bg-color: var(--background-color);
  --indicator-shade: hsla(0, 0%, 78%, 0.2);
}
```

### 2.1 Color Role & Contrast Matrix
| Pairing | Foreground | Background | Ratio | Status & Penggunaan |
|---|---|---|---|---|
| Primary Copy (Light) | `#252424` | `#f4f4f4` | **13.94:1** | AAA — Semua heading & body copy light mode |
| Primary Copy (Dark) | `#f4f4f4` | `#252424` | **13.94:1** | AAA — Semua heading & body copy dark mode |
| Accent Banner / Marquee / CTA Tile | `#252424` | `#ffea28` | **12.50:1** | AAA — Eyebrow bar, marquee, arrow button, cursor icon, work summary |
| Curtain Hover Inversion (Light) | `#ffea28` | `#252424` | **12.50:1** | AAA — Teks nama/judul saat hover kartu `/commoners` & `FloatList` `/work` |
| Curtain Hover Inversion (Dark) | `#252424` | `#f4f4f4` | **13.94:1** | AAA — Teks saat hover kartu `/commoners` & `FloatList` dark mode |
| Muted Detail Copy (Light) | `#757575` | `#f4f4f4` | **4.19:1** | Catatan sekunder non-kritis (seperti fine-print di `/careers`); untuk WCAG AA strict pada `14px`, gelap-kan sedikit ke `#666666` (`5.2:1`) |
| **FORBIDDEN** Yellow on Light | `#ffea28` | `#f4f4f4` | **1.11:1** | **DILARANG** — Jangan pernah menaruh teks `#ffea28` di atas background terang |

---

## 3. Typography Scale

### 3.1 Font Families
Situs menggunakan tepat **2 keluarga huruf** (Neo-Grotesque Sans + Technical Monospace):

```css
/* Primary Editorial Sans (Variable Font 300–900) */
--font-sans: "Roobert", "Plus Jakarta Sans", "Inter", -apple-system, sans-serif;

/* Technical UI / Eyebrow / Navigation / Metrics Monospace (300, 400, 700) */
--font-mono: "GTFlexa", "Space Mono", "IBM Plex Mono", ui-monospace, monospace;
```

- **Live Loaded Assets:**
  - `Roobert` (`RoobertVFUprights.woff2`, `font-weight: 300 900`, `format("woff2-variations")`)
  - `GTFlexa` (`GT-Flexa-Mono-Light.woff2` weight `300`, `GT-Flexa-Mono-Regular.woff2` weight `400`)
- **Open-Source Fallback Pairing:** Gunakan **`Plus Jakarta Sans`** atau **`DM Sans`** (`-0.02em` tracking) untuk `--font-sans`, dan **`IBM Plex Mono`** atau **`JetBrains Mono`** untuk `--font-mono`.

### 3.2 Complete Measured Type Scale (`1440×900` Desktop Reference)

Pada **Homepage (Horizontal Track)**, ukuran teks diskalakan proporsional terhadap tinggi kanvas bersih (`100svh - header*2`), dengan basis desain `700px`:
$$\text{size} = \text{calc}\!\left(\frac{N}{700} \cdot 100\text{vh} - \text{var(--header-height)} \times 2 \times \frac{N}{700}\right)$$

| Role / Token | Tag / Selector | Font Family | Computed (`1440×900`) | Fluid Formula (Desktop) | Weight | Line Height | Letter Spacing | Transform |
|---|---|---|---|---|---|---|---|---|
| **Impact KPI Metric** | `.case-study-impact .animated-header` (*1.1M*) | `GTFlexa` | `100px` | `6.94vw` (mobile `4.6875rem` / `300`) | `700` | `1.0` | `-0.02em` | `none` |
| **Hero Display** | `.magic-marquee-block .copy` (*Creating belief*) | `Roobert` | `90.34px` | `calc(12.14286vh - var(--header-height)*2*85/700)` | `400` | `1.2` (`108.4px`) | `-0.02em` | `none` |
| **Page / Marquee Display (`h1`)** | `.banner-text`, `.marqueeContainer .copy`, `.featured-item-title` | `Roobert` | `85px` | `5.90278vw` (mobile `3.125rem`) | `400` | `1.2` (`102px`) | `-0.02em` | `none` |
| **Section Headline (`h3` Large)** | `.homepage-copy-block h3` (*An independent...*, *Reach Out*) | `Roobert` | `69.09px` | `calc(9.28571vh - var(--header-height)*2*65/700)` | `400` | `1.2` (`82.9px`) | `-0.02em` | `none` |
| **Feature / Badge Heading (`h3` Light)** | `.animated-header` (*Project Impact*, *The Team*, *Join the commoners*) | `Roobert` | `64.94px` | `4.51vw` (mobile `2.5rem`) | `300` | `1.2` (`77.9px`) | `-0.02em` | `none` |
| **Card Title / Subhead (`h3` Med)** | `.commoner-bio h3`, `/careers h3`, `/contact h3`, `/expertise h3`, Awards | `Roobert` | `36px` – `38.26px` | `max(2.25rem, 2.5vw)` (subpage) / `calc(5.14286vh - ...*36/700)` (home) | `500` | `1.2` (`43.2px`) | `-0.01em` | `none` |
| **Section Subhead Bar (`h2` Mono)** | `.sub-heading` (*BENEFITS*, *PERKS*, *WERK WERK WERK*) | `GTFlexa` | `21.6px` | `1.5vw` (tablet `max(1rem, 1.11vw)`) | `400` | `1.35` (`29.2px`) | `0px` | `uppercase` |
| **Editorial Lead Body (`p` Large)** | `.homepage-copy-block p`, `.featured-item-description`, `.copy-section .note` | `Roobert` | `20px` – `21.26px` | `max(1.25rem, 1.39vw)` (subpage) / `calc(2.85714vh - ...*20/700)` (home) | `400` | `1.6` (`32–34px`) | `-0.02em` (sub) / `0.02em` (home) | `none` |
| **Homepage Eyebrow / Hover Name** | `.homepage-copy-block .copy-edge`, `.person-block .copy` | `GTFlexa` | `19.13px` | `calc(2.57143vh - var(--header-height)*2*18/700)` | `400` | `1.35` (`25.8px`) | `0px` | `uppercase` |
| **Case Study Hover Banner** | `.case-study-block .copy-banner` | `GTFlexa` | `17px` | `calc(2.28571vh - var(--header-height)*2*16/700)` | `400` | `1.35` (`23px`) | `0px` | `uppercase` |
| **Standard Body / Role (`p`)** | `.commoner-description p`, `/careers p`, `/contact p`, `/expertise p` | `Roobert` | `16px` | `max(1rem, 1.11vw)` | `400` | `1.45` (`23.2px`) | `-0.02em` | `none` |
| **Nav / List Row / Credits (`a`/`nav`)** | `header nav`, `.nav-item`, `.float-list-item`, `.case-study-team` | `GTFlexa` | `16px` (`1rem`) | `1rem` / `max(1rem, 1.11vw)` | `400` | `1.35` (`21.6px`) | `0px` | `uppercase` |
| **Muted Fine-Print (`p` Small)** | `.grid-cell-content-details` (`/careers` benefit notes) | `Roobert` | `14.4px` | `max(0.8rem, 1vw)` | `400` | `1.45` (`20.9px`) | `-0.02em` | `none` |
| **Eyebrow / Service Pill (`label`)** | `.eyebrow-container`, `.tag .animated-copy`, `.label.menu` | `GTFlexa` | `13px` (`0.8125rem`) | `max(0.8125rem, 0.902vw)` | `400` | `1.35` (`17.6px`) | `0px` | `uppercase` |

---

## 4. Layout Grid, Spacing & Structural Framing

### 4.1 Persistent Viewport Frame (Desktop `>= 1024px` & `min-height: 640px`)
1. **Top Fixed Header (`.header`):**
   - `position: fixed; top: 0; height: 78px; width: 100%; z-index: 100;`
   - Grid internal: `display: grid; grid-template-columns: repeat(3, 1fr); align-content: center; padding: 0 40px;`
   - **Kolom 1 (Kiri):** Breadcrumb monospace uppercase dinamis (`HOME`, `HOME/WORK`, `HOME/WORK/CLEO AI`, `HOME/COMMONERS`, `HOME/CAREERS`, `HOME/CONTACT`).
   - **Kolom 2 (Tengah):** Logo mark SVG `ODC` (`width: 48px; height: 32px; justify-self: center;`).
   - **Kolom 3 (Kanan):** Theme toggle button (`32×32px` hit target, lingkaran solid `16px` yang membesar ke `24px` saat hover). Pada mobile/tablet, tampilkan pill button `MENU` (`width: 53px; height: 26px/32px; border-radius: 30px; border: 1px solid var(--fg-color)`).
   - Garis pemisah bawah: `1px solid var(--border-color)` full-width.
2. **Bottom Fixed Navigation Bar (`.nav-wrapper`, Desktop Only):**
   - `position: fixed; bottom: 0; height: 78px; width: 100%; padding: 0 40px; z-index: 100;`
   - 5 link horizontal `display: flex; justify-content: space-between; align-items: center;`: `WORK` · `EXPERTISE` · `COMMONERS` · `CAREERS` · `CONTACT`.
   - Auto-hide behavior saat scroll ke bawah di subpage: `.lenis-down .nav-wrapper { transform: translateY(100%); transition: transform .3s var(--evil-ease); }`.

### 4.2 Homepage Horizontal Scroll Architecture (`/`)
- **Container:** `.homepage-container` (`overflow: scroll hidden; scrollbar-width: none;`) membungkus `.homepage-inner`:
  - **Desktop (`min-aspect-ratio: 1.1/1`, `min-width: 1024px`, `min-height: 640px`):** `display: flex; flex-flow: row; height: calc(100svh - var(--header-height) * 2); width: fit-content; gap: 0;` (`744px` tinggi track di `1440×900`, total lebar ~`12.500px+`).
  - **Mobile / Narrow Viewport:** Fallback otomatis ke **vertical scroll** (`flex-flow: column; gap: 20px; padding: 0 var(--side-padding);`).
- **2-Row Modular Grid Chunks (`.two-row-chunk`):**
  - Desktop: `display: grid; grid-template-rows: 50% 50%; height: 100%; gap: 0;` (`372px` per baris pada viewport `900px`).
  - Modul utama:
    - **3D Interactive Logo Block (`.logo-block`):** `grid-column: span 5` (`~859×372px`).
    - **Hero Statement Marquee (`.magic-marquee-block`):** `grid-column: span 10` (`~1719×372px`), 2 baris teks (`Creating belief` rata kiri, `through digital experience` rata kanan) + kotak kuning `1:1` berisi foto di-mask `O` (`50%`) atau `D` (`0 50% 50% 0`).
    - **Case Study Tile (`.case-study-block`):** `span 2` (small), `span 4` (default), `span 5` (large) — crossfade gambar diam ke `<video>` autoplay saat hover.
    - **Editorial Copy Block (`.homepage-copy-block-container`):** Full-height (`744px`), `aspect-ratio: 42 / 36` (large: *THIS IS US*, *Reach Out*) atau `33 / 58` (small: *NEWS / B Corp™*). Terdiri dari Top Yellow Eyebrow (`~64px`), Middle Copy Container (`padding: ~42.5px`), dan Bottom CTA Bar (`~64px`) dengan kotak panah kuning `↗` (`64×64px`) di kanan.
    - **Person Tile (`.person-block`):** `grid-column: span 2` (`344×372px`).
    - **Interactive WebGL Interludes:** `SoftBodies` (`670/580`), `Fabric` (`1340/580`), `Runners` (`span 10`).

### 4.3 Subpage Shared Framing & Hairline Overlay (`.animated-borders`)
- **Outer Margin:** `padding: 0 var(--side-padding)` (`40px` desktop, `20px` mobile; lebar konten bersih `1345px–1360px` pada `1440px`).
- **Universal Marquee Header (`.marqueeContainer`):** Dipakai sebagai pembuka di `/work`, `/commoners`, `/careers`, `/contact`, dan *Next Project* footer studi kasus.
  - Background solid `--accent-color` (`#ffea28`), teks `--black` (`#252424`), `height: 10vw` (`144px` desktop; `85px` mobile), `gap: 3.47222vw`, separator slash `/` (`padding-left: 2.43vw`).
- **Hairline Border Overlay (`.animated-borders`):**
  Alih-alih CSS `border` standar yang menggandakan ketebalan garis (`2px`) saat dua sel bertemu, setiap sel membungkus overlay `pointer-events: none; z-index: 20;` berisi `div.top`, `div.bottom` (`height: 1px; width: 100%`), `div.left`, `div.right` (`width: 1px; height: 100%`) dengan `background: var(--border-color)`.
- **Border Radius & Gap Rules:**
  - **Cards, Containers, Media, Arrow Buttons:** `border-radius: 0px` (MUTLAK).
  - **Measured Exceptions Only:**
    1. `border-radius: 50%`: Custom cursor (`28px`), dark mode dot (`16px→24px`), mask dekoratif huruf `O`.
    2. `border-radius: 0 50% 50% 0` / `50% 0 0 50%`: Mask dekoratif huruf `D` (`top-d` / `bottom-d`).
    3. `border-radius: 9999px`: Service pill tags (`.tag .border`) di `/work` & studi kasus, serta carousel progress indicator (`0.55vw` tinggi).
    4. `border-radius: 30px`: Mobile `MENU` pill button.
    5. `border-radius: 0.347vw` (`~5px`): Inline yellow `.cta-button` di dalam artikel studi kasus.

---

## 5. Anatomi Komponen "Meet the Team" (Commoners)

OddCommon mengimplementasikan **dua pola komponen anggota tim** yang saling melengkapi (keduanya telah diuji dengan simulasi hover langsung di DOM).

### 5.1 Varian A — Dedicated Team Directory Card (`/commoners` — Split-Tile Curtain Inversion)

Disusun dalam **2 kolom** (`grid-template-columns: repeat(2, 1fr)`, ukuran kartu `672.5×291px` di `1440px`, `gap: 0px`).

```html
<a href="/commoners/ron" class="commoner-container ready-for-hover" data-cursor="pointer">
  <div class="animated-borders" aria-hidden="true">
    <div class="top"></div>
    <div class="left"></div>
  </div>
  <!-- Kolom Kiri (50% = 336.25×291px): Foto B&W -->
  <div class="head-shots">
    <div class="head-shots-inner">
      <picture class="container fill"><img class="image" src="portrait-bw.jpg" alt="Ron White" /></picture>
    </div>
  </div>
  <!-- Kolom Kanan (50% = 336.25×291px): Bio Panel -->
  <div class="commoner-bio">
    <div class="animated-borders" aria-hidden="true"><div class="left"></div></div>
    <h3 class="animated-copy">Ron White</h3>
    <div class="commoner-description"><p class="animated-copy">Lead Technical Artist</p></div>
  </div>
</a>
```

| Elemen / Properti | Idle State | Active Hover State | Transisi & Easing |
|---|---|---|---|
| **Container (`.commoner-container`)** | `grid-template-columns: 1fr 1fr; color: var(--fg-color)` (`#252424`) | `color: var(--accent-color)` (`#ffea28` light / `#252424` dark) | `color 0.15s ease-in-out 0.1s` |
| **Curtain (`::after`)** | `height: 0; bottom: 0; left: 0; width: 100%; background: var(--fg-color); z-index: 0;` | **`height: 100%`** (menyapu naik dari bawah ke atas) | `height 0.25s ease-in-out` |
| **Portrait (`.head-shots-inner`)** | `transform: scale(1)` (B&W `object-fit: cover`) | **`transform: scale(1.05)`** + mount optional WebGL hover canvas | `transform 0.5s ease-in-out` |
| **Name (`h3`)** | `Roobert` `36px` (`max(2.25rem, 2.5vw)`), `500`, `padding: 1.46vw 1.88vw` | Berubah warna ke `#ffea28` (light) / `#252424` (dark) | Inherit `0.15s ease-in-out 0.1s` |
| **Job Title (`.commoner-description p`)** | `Roobert` `16px` (`max(1rem, 1.11vw)`), `400`, pinned bawah (`justify-content: space-between`), `padding: 0 30px 30px` | Berubah warna ke `#ffea28` (light) / `#252424` (dark) | Inherit `0.15s ease-in-out 0.1s` |
| **Custom Cursor (`.cursor`)** | Titik kuning `scale(0.428571)` (`12px`) | `28×28px` (`scale(1)`) dengan ikon panah diagonal **`↗`** | `0.05s` / segments `0.2s` |

### 5.2 Varian B — Homepage Horizontal Grid Tile (`.person-block` — Full-Bleed Portrait & Top Mono Reveal)

Sel `344×372px` (`grid-column: span 2`, `border-radius: 0`, `overflow: hidden`).

| Elemen / Properti | Idle State | Hover State (`.hoverable:hover` / `.hovered`) | Transisi & Easing |
|---|---|---|---|
| **Portrait (`.image-wrapper`)** | `transform: scale(1.02)` | **`transform: scale(1)`** (zoom-out halus) | `transform 0.4s ease-out` |
| **Name (`.copy .name`)** | `opacity: 0; translateY(1.11vw)` (`16px`); `GTFlexa` `19.13px` uppercase `#ffea28` | **`opacity: 1; translateY(1.67vw)`** (`24px`), centered di atas potret | `1.2s var(--power4-out)` (exit `0.6s`) |
| **Job Title (`.copy .job-title`)** | `opacity: 0; translateY(1.11vw)` (`16px`); `GTFlexa` `19.13px` uppercase `#ffea28` | **`opacity: 1; translateY(1.67vw)`** (`24px`), staggered di bawah nama | `1.2s var(--power4-out)` **`0.1s` delay** |
| **Mobile Fallback (`:not(.hoverable).inview`)** | Tersembunyi | Otomatis muncul saat `.inview` (`scale(1) translateY(-8%)`, `0.6s ease-out`) | IntersectionObserver driven |

---

## 6. Blueprint Halaman Tambahan (`/work`, Case Study, `/expertise`, `/careers`, `/contact`)

Bagian ini mendokumentasikan anatomi exact dari seluruh halaman utama lain di `oddcommon.com` agar website company profile terasa utuh dari halaman depan hingga halaman kontak.

### 6.1 Halaman Portofolio (`/work`)
1. **Header:** Yellow `MarqueeHeader` (`Selected Work / Selected Work / ...`).
2. **Featured Work List (`.featured-item` — Asymmetric `55% / 45%` Split):**
   - **Baris Atas (`.featured-item-content`):** `display: flex;` pada desktop (`>= 1024px`).
     - **Kiri (`width: 55%`):** Judul proyek raksasa (`Roobert 400`, `5.90278vw` ≈ `85px`, `lh: 1.2`, `ls: -0.02em`, `padding: 0.5em`, rata kiri).
     - **Kanan (`width: 45%`):** Terbagi 3 baris yang dipisahkan hairline `1px`:
       1. **Yellow Summary Box (`.featured-item-description`):** Latar `#ffea28`, teks `#252424`, `Roobert 400`, `max(1.25rem, 1.39vw)` (`~20px`), `lh: 1.6`, `padding: 1em`.
       2. **Client Row (`.meta-list`):** `GTFlexa 16px` uppercase, `justify-content: space-between` (`CLIENT:` kiri · `CLEO AI` kanan), `padding: 1em`.
       3. **Services Row (`.featured-item-services`):** `SERVICES:` kiri + flex-wrap list `.tag` pills rata kanan (`gap: 0.25em`).
   - **Service Pill Tag (`.tag`):**
     - `padding: 4px 8px` (`0.28vw 0.56vw` desktop), `GTFlexa 13px` (`max(0.8125rem, 0.902vw)`) uppercase `white-space: nowrap`.
     - Border kapsul `.border` (`1px solid var(--fg-color); border-radius: 9999px`) dianimasikan dengan radial reveal: `clip-path: circle(0px at 0px 50%)` → `circle(400% at 0px 50%)` (`transition: clip-path 2s ease-out`).
   - **Baris Bawah (`.featured-item-media`):** Media showcase ultrawide **`aspect-ratio: 32 / 9`**, `overflow: hidden`.
3. **Other Work Interactive List (`.float-list-container`):**
   - Dibuka oleh yellow `MarqueeHeader` kedua (`Other Work /`).
   - Baris tabel penuh (`height: 64px`, `padding: 1.2em`, `GTFlexa 16px` uppercase, `justify-content: space-between`: Nama Proyek kiri · Kategori kanan).
   - **Hover State:** Identik dengan `/commoners` — tirai solid `::after` (`var(--fg-color)`) menyapu naik `height: 0 -> 100%` (`0.25s ease-in-out`), teks berbalik ke `#ffea28` (light) / `#252424` (dark), dan sebuah preview thumbnail mengambang **persegi `1:1` (`width: 40%`, `position: fixed; z-index: 10000; pointer-events: none`)** mengikuti posisi kursor.

### 6.2 Halaman Detail Studi Kasus (`/work/[slug]`, ref: `/work/cleoai`)
1. **Case Study Hero:** Menggunakan kembali komponen `55% / 45%` `.featured-item-content` (tanpa marquee, breadcrumb menjadi `HOME/WORK/CLEO AI`) + full-bleed hero image/video.
2. **Editorial Narrative Section (`.copy-section`):**
   - `padding: 5.56vw 20.83vw 5.56vw 5.56vw` (memberi ruang negatif ekstra di kanan ~21% lebar viewport untuk kenyamanan baca editorial), `gap: 3.47vw`.
   - Lead statement: `Roobert 500`, `36px` (`max(2.25rem, 2.5vw)`); Paragraf pendukung: `Roobert 400`, `20px` (`max(1.25rem, 1.39vw)`).
3. **Asymmetric 5-Template Masonry Grid (`.masonry-section`):**
   - Desktop: `grid-template-rows: repeat(2, 1fr); gap: 1.39vw` (`20px`); `padding: 2.78vw` (`40px`); rasio kolom khas **`0.5273fr`** vs **`1fr`** (`layout-2X1`, `layout-2X2`, `layout-X21`, `layout-1X2`, `layout-12X`).
   - Mobile: `grid-template-columns: repeat(2, 1fr); grid-template-rows: repeat(4, 1fr); gap: 10px; padding: 20px`.
4. **Mixed Content & Depth Carousel (`.mixed-content-section` & `.carousel-section`):**
   - Blok konten 1/2/3 kolom (`padding: 2.78vw`) dengan hairline internal.
   - Carousel `aspect-ratio: 16 / 9` (`--asset-width: 70%`, `--asset-height: 90%`): slide non-aktif ter-scale mundur `scale(calc(1 - var(--offset) * 0.1))` + `filter: blur(2px)`, tombol panah persegi kuning `2.5vw × 2.5vw` berbingkai `#252424`, dan progress indicator pill (`width: 0.55vw` idle → `1.11vw` adjacent → `6.94vw` active).
5. **Project Impact (`.case-study-impact`):**
   - Badge heading inline berlatar `#ffea28` (`padding: 1.74vw 1.74vw 2.08vw`, `Roobert 300`, `4.51vw` ≈ `65px`).
   - Baris metrik (`flex-direction: row; justify-content: space-between; align-items: center; padding: 2.99vw 2.08vw`): angka KPI raksasa **`GTFlexa 700` `6.94vw` (`~100px`)** di kiri (`1.1M`) + deskripsi `20px` (`max-width: 30ch`) di kanan.
6. **Recognition / Awards (`.case-study-results`):**
   - Badge heading kuning inline + baris penghargaan: kotak logo `10.42vw × 10.42vw` di kiri (otomatis `filter: grayscale(1) invert(1)` pada `[data-theme="dark"]`) + judul award rata kanan (`Roobert 500`, `36px`).
7. **Project Team Credits (`.case-study-team`):**
   - Badge heading kuning **rata kanan** (`justify-content: flex-end`), diikuti grid 2 kolom (`repeat(2, 1fr)`, tinggi baris `~72px`, `padding: 1.74vw 1.39vw`), masing-masing sel menampilkan `ROLE` (kiri) dan `NAME` link (kanan) dalam `GTFlexa 16px` uppercase.
8. **Next Project Teaser (`.next-case-study`):** Yellow marquee banner (`Next Project / [Title] / [Summary]`) + media teaser `aspect-ratio: 32 / 9`.

### 6.3 Halaman Keahlian / Layanan (`/expertise`)
1. **3-Row Kinetic Alternating Banner (`.banner-desktop`):**
   - 3 baris horizontal masing-masing `height: 10.1389vw` (`~146px` pada `1440px`) dipisahkan hairline `1px`.
   - Teks display `h1` `85px` (`5.90278vw`, `Roobert 400`) berselang-seling posisi kiri → kanan → kiri (*People* · *Craft* · *Experience*), dipasangkan dengan kotak persegi kuning `10.14vw × 10.14vw` di sisi berlawanan yang berisi foto ber-mask `68%` bentuk `O`, `top-d`, dan `bottom-d`.
2. **2-Column Capability & Principles Grid:**
   - Menggunakan `.content-page-block` (`width: 50%` desktop, `100%` untuk `.full-width`).
   - Setiap blok memiliki `.eyebrow-container.copy-edge` (`height: 4.17vw` ≈ `60px`, `GTFlexa 13px` uppercase; varian `.highlighted` berlatar `#ffea28`, varian prinsip `1️⃣ PRINCIPLE` berlatar transparan dengan border hairline) + `.text-container` (`padding: 2.78vw`, `h3` `36px` + `p` `16px`) + optional Lottie visual di kolom sebelah.

### 6.4 Halaman Karir (`/careers`)
1. **Header & Manifesto:** Yellow `MarqueeHeader` (*The way of the commoner*) + blok manifesto lebar terbatas (`max-width: 58.33vw`, `h3` `36px` + `p` `16px`).
2. **Yellow Section Subhead Bar (`.sub-heading`):**
   - Full-width banner `#ffea28` (`padding: 1.67vw 3.33vw`, `GTFlexa 1.5vw` ≈ `21.6px` uppercase, misal `BENEFITS`, `PERKS`, `US SALARIES`).
3. **4-Column Dense Architectural Grid (`.benefits-list-container`):**
   - Breakpoints: `1 col` (mobile) → `repeat(3, 1fr)` (`>= 1024px`) → **`repeat(4, 1fr)`** (`>= 1280px`), `gap: 0px`, dipisahkan `.animated-borders`.
   - Anatomi sel (`.grid-cell`, `padding: 2.78vw` ≈ `40px`):
     - `h3`: `Roobert 500`, `36px`, `lh: 1.2` (diawali emoji ekspresif yang relevan bila sesuai tone brand, atau nomor indeks mono `01`–`10` untuk tone korporat yang lebih formal).
     - Summary copy: `Roobert 400`, `16px`, `margin-top: 15px`.
     - Fine-print detail (`.grid-cell-content-details`): `Roobert 400`, `14.4px` (`max(0.8rem, 1vw)`), `color: var(--gray)`, `padding-top: 1.11vw` (`16px`).

### 6.5 Halaman Kontak (`/contact`)
1. **Header:** Multilingual yellow `MarqueeHeader` (*Hello / What's up / Hi / ...*).
2. **Direct Contact 2-Column Row (No Bloated Form!):**
   - 2 sel sejajar `50% / 50%` (`padding: 2.78vw`): `New Projects` (`mailto:hello@...`) | `Media` (`mailto:press@...`). Link menggunakan underline tipis bawaan (`color: var(--fg-color)`, hover `color: var(--mid-color)`).
3. **Office Split Modules (50% Info / 50% Full-Bleed City Photography):**
   - **Kolom Kiri (`50%`):** Top yellow eyebrow bar (`NYC OFFICE` / `LONDON OFFICE`, `height: 60px`, `GTFlexa 13px`) + `padding: 2.78vw` berisi `h3` `36px` (*Straight from Brooklyn*) + alamat multi-baris `16px`.
   - **Kolom Kanan (`50%`):** Fotografi kota/kantor berwarna penuh (*full-bleed*, `object-fit: cover`, `border-radius: 0`, nol padding).

---

## 7. Aturan Animasi, Tech Stack & Easing

### 7.1 Detected Tech & Motion Stack (Verified via `window` & DOM)
| Layer | Teknologi Terdeteksi di Live Site | Peran Teknis |
|---|---|---|
| **Framework & Hosting** | **SvelteKit** (`/_app/immutable/...`) + **Vercel** + **DatoCMS** | SSR/CSR routing, scoped component styling, focal-point media crops |
| **Animation Engine** | **GSAP `3.12.2`** (`window.gsapVersions`) + **SplitText** (`.linesParent > .lines > .words`) | Masked line/word reveal, hairline border draw-in, timeline sequencing |
| **Smooth & Horizontal Scroll** | **Lenis `1.1.19`** (`window.lenisVersion`, `<html class="lenis">`) | Inertial smooth scrolling; vertical wheel → horizontal scroll di homepage desktop |
| **3D & Vector Motion** | **Three.js `r158`** (`window.__THREE__`, 4 WebGL canvases) + **Lottie Player** (di `/expertise`) | 3D Logo Hero, SoftBodies, Runners, Fabric, portrait hover shader, diagram vektor |

### 7.2 Official CSS Easing Curves (Exact Production Values)
```css
:root {
  /* Sharp architectural snap — dipakai untuk panel, banner, & nav hide */
  --evil-ease: cubic-bezier(0.666, 0, 0.237, 1);

  /* Fallbacks untuk browser lama */
  --power4-in: ease-in;
  --power4-in-out: ease-in-out;
  --power4-out: ease-out;
}

@supports (animation-timing-function: linear(0, 1)) {
  :root {
    --power4-in: linear(0, .0024 29.91%, .008 38.03%, .0179 44.72%, .035 51.16%, .0595 56.88%, .0922 62.08%, .1338 66.88%, .1914 71.85%, .262 76.5%, .3461 80.88%, .4447 85.04%, .5587 89.01%, .689 92.82%, .8359 96.48%, 1);
    --power4-in-out: linear(0, .0012 14.95%, .0089 22.36%, .0297 28.43%, .0668 33.43%, .0979 36.08%, .1363 38.55%, .2373 43.07%, .3675 47.01%, .5984 52.15%, .7121 55.23%, .8192 59.21%, .898 63.62%, .9297 66.23%, .9546 69.06%, .9733 72.17%, .9864 75.67%, .9982 83.73%, 1);
    --power4-out: linear(0, .1641 3.52%, .311 7.18%, .4413 10.99%, .5553 14.96%, .6539 19.12%, .738 23.5%, .8086 28.15%, .8662 33.12%, .9078 37.92%, .9405 43.12%, .965 48.84%, .9821 55.28%, .992 61.97%, .9976 70.09%, 1);
  }
}
```

### 7.3 Core Interaction & Motion Recipes
1. **Bottom Navigation Kinetic Text Flip (`.link-container`):** 2 `<span>` di dalam `overflow: hidden` — `.link-unhovered` (`translateY(0 -> -100%)`) & `.link-hovered` (`translateY(100% -> 0)`, `text-decoration: line-through`). Hover IN: `0.7s var(--power4-out)` · Hover OUT: `0.7s var(--power4-in-out)`.
2. **Case Study Card Hover (`.case-study-block`):** Thumbnail `.image-wrapper` fade out (`0.1s` in / `0.5s var(--evil-ease)` out), `.video-wrapper` fade in; `.copy-banner` slide naik (`0.55s var(--evil-ease)`), `.copy` di dalamnya menyusul (`0.3s var(--evil-ease)`).
3. **Curtain Wipe Inversion (`/commoners` & `/work` `FloatList`):** Pseudo-element `::after` `bottom: 0; height: 0 -> 100%` (`0.25s ease-in-out`), perubahan teks `color 0.15s ease-in-out 0.1s` (delay `0.1s` agar teks berubah tepat saat tirai menyentuhnya).
4. **Service Pill Border Draw-In (`.tag .border`):** `clip-path: circle(0px at 0px 50%)` → `circle(400% at 0px 50%)` (`2s ease-out` dengan staggered `--delay`).
5. **Theme Switch Transition (`[data-theme]`):** `transition: background-color 0.2s, border-color 0.2s, color 0.2s` (SVG path: `fill 0.2s`).
6. **Analog Film Grain Loop (`.noise::after`):** `animation: 0.2s step-start infinite noise` (4-step 180° axis flips pada `noise.png`).
7. **Custom Morphing Cursor (`.cursor`, Desktop `>= 1024px`):** Lingkaran `28×28px` kuning `#ffea28` berbingkai `1px` `#252424`, idle `scale(0.428571)` (`12px`), morph ke `scale(1)` + 10 segmen CSS `1px` membentuk ikon `pointer (↗)`, `left (←)`, `right (→)`, `plus (+)`, `shuffle`, `move`.
8. **Reduced Motion Mandate (`@media (prefers-reduced-motion: reduce)`):** Nonaktifkan seluruh animasi/transisi (`animation-duration: 1ms !important; transition-duration: 0s !important`), sembunyikan `.cursor-container`, kembalikan kursor native, dan matikan loop film grain.

---

## 8. Strict Do's & Don'ts (Panduan Mutlak Implementasi Frontend)

### ✅ STRICT DO'S (WAJIB DILAKUKAN)
1. **Gunakan Zero-Gap Architectural Grid + `1px` Hairlines:** Pisahkan seluruh modul, kartu tim, daftar proyek, benefit, dan kantor menggunakan garis hairline `1px` (`--border-color`), bukan gap lebar atau drop shadow.
2. **Kunci Palet pada 3 Warna Inti:** Off-white `#f4f4f4`, Charcoal `#252424`, dan Electric Yellow `#ffea28` (plus abu-abu border `#c8c8c8` / `#363636`). Pertahankan rasio kontras `>= 12:1` untuk teks utama & aksen.
3. **Pisahkan Peran 2 Font Secara Tegas:**
   - `Roobert` (Sans) **hanya** untuk Display Headline, Subhead, Nama Tim, dan Body Copy (tracking negatif `-0.02em` pada heading).
   - `GTFlexa` (Monospace, **selalu `UPPERCASE`**, tracking `0px`) **hanya** untuk Breadcrumb, Navigasi, Eyebrow Bar, Service Pill Tags, CTA Bar, Project Credits, dan Angka KPI Impact (`700`).
4. **Sediakan Dual-Theme Native (`[data-theme="light" | "dark"]`):** Pastikan seluruh komponen menggunakan semantic CSS variables (`--fg-color`, `--bg-color`, `--border-color`, `--accent-color`) dan invert logo award di dark mode (`filter: grayscale(1) invert(1)`).
5. **Gunakan Fotografi B&W Konsisten untuk Tim:** Semua potret anggota tim wajib B&W (`filter: grayscale(100%) contrast(1.08)`) agar teks kuning `#ffea28` dan tirai kontras saat hover langsung menjadi focal point.
6. **Terapkan Exact Easing & Masked Reveal:** Gunakan `--power4-out` / `--evil-ease` dengan clip `overflow: hidden` dan hormati `prefers-reduced-motion`.
7. **Sediakan Fallback Vertikal Responsif:** Horizontal scroll hanya aktif pada `@media (min-aspect-ratio: 1.1/1) and (min-width: 1024px) and (min-height: 640px)`. Di bawah batas tersebut, homepage wajib mengalir vertikal (`gap: 20px`).

### ❌ STRICT DON'TS (DILARANG KERAS)
1. **JANGAN gunakan `border-radius` pada kartu, gambar, atau section** (`rounded-xl`, `rounded-2xl`, `12px`/`16px`). Radius hanya diizinkan pada 5 pengecualian terukur di Bagian 4.3 (cursor/dot/mask `O`/`D`, service pill `9999px`, mobile `MENU` pill `30px`, inline `.cta-button` `5px`).
2. **JANGAN gunakan `box-shadow`, glassmorphism (`backdrop-filter: blur`), atau gradient warna-warni:** Seluruh kedalaman visual harus berasal dari tipografi, garis hairline `1px`, kontras B&W, film grain, dan blok kuning solid.
3. **JANGAN gunakan pure black `#000000` sebagai teks/surface utama:** Selalu gunakan `--black: #252424`.
4. **JANGAN letakkan teks `#ffea28` di atas background terang `#f4f4f4`:** Kontrasnya hanya `1.11:1`. Teks kuning hanya boleh di atas `#252424` atau fotografi gelap.
5. **JANGAN buat efek hover kartu standar (lift `-4px` + shadow):** Wajib gunakan pola OddCommon — **bottom-up solid curtain wipe (`height: 0 -> 100%`) + color inversion + subtle portrait scale** pada direktori tim & daftar proyek, atau **top yellow mono reveal + `scale(1.02 -> 1)`** pada horizontal track.
6. **JANGAN buat form kontak korporat yang berat di halaman `/contact` jika meniru struktur OddCommon:** Utamakan layout editorial langsung (email inquiry 2 kolom + blok lokasi kantor 50/50 dengan foto full-bleed); bila proyek membutuhkan form, bungkus dengan hairline `1px` dan input kotak `border-radius: 0` tanpa shadow.
7. **JANGAN blokir scroll pengguna di horizontal track:** Wheel vertikal harus diterjemahkan mulus ke translasi horizontal (Lenis / custom handler) dan tetap mendukung navigasi keyboard & touch tanpa scroll trap.

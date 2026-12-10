# Zoo Toss Landing — Design Direction

Panduan untuk siapa pun yang menambah atau mengubah landing page Zoo Toss, supaya hasilnya tetap satu bahasa
visual dengan yang sudah ada. Baca sekali sebelum mulai, lalu pakai **Checklist** di bagian akhir tiap kali
menambah sesuatu.

> Art direction: **"Sunny Voxel Diorama"** dengan gaya UI **Chunky Voxel**: cerah, kotak-kotak, tebal,
> mainan. Rasanya seperti UI di dalam game Zoo Toss, bukan website korporat.

---

## 1. Prinsip utama

1. **Visual dari game asli.** Hewan, makanan, lingkungan, dan panorama dirender dari model game
   (`prototype-merge/src`) lewat render tool (§8). Jangan pakai stok foto, ilustrasi AI, atau aset buatan sendiri
   yang gayanya beda. Pengecualian yang sudah disetujui: awan voxel dan tepi tanah voxel (disusun dari warna
   dan gaya game).
2. **Orisinal.** Jangan meniru nama, logo, karakter, atau aset game lain.
3. **1 layar = 1 section.** Isi utama section harus muat satu layar desktop (diukur di 1510×824, 1280×720) tanpa
   ketutup navbar. Konten pendukung (mis. 3 kartu fitur) boleh lanjut di bawah lipatan.
4. **Clean tapi hidup.** Latar terang dan lega, tapi selalu ada gerak kecil yang ramah (awan, makanan
   melayang, hewan melompat). Gerak harus halus dan tidak mengganggu baca.
5. **Semua komponen satu keluarga.** Outline navy tebal + elevasi navy padat (bayangan "3D" tanpa blur) +
   sudut membulat. Kalau komponen baru tidak punya tiga ciri ini, kemungkinan besar dia salah gaya.

---

## 2. Warna

Token ada di `src/app/globals.css` (`:root`) dan berasal dari `prototype-merge/src/palette.json`.
Selalu pakai variabel, jangan hex baru.

| Token | Hex | Pakai untuk |
|---|---|---|
| `--zt-primary` | `#FF7A1A` | Tombol utama, tab/pill aktif, tombol panah |
| `--zt-primary-band` | `#E8670F` | Pita bawah tombol oranye |
| `--zt-primary-d` | `#C2560B` | Oranye tua (bayangan/aksen) |
| `--zt-ink` | `#1B2233` | Outline, elevasi, teks di atas krem, frame video/panel |
| `--zt-panel` | `#FFF4DC` | Badan kartu, navbar, pill tidak aktif |
| `--zt-panel-d` | `#F2DFB8` | Bagian dalam panel, tombol sekunder (mis. tombol suara) |
| `--zt-sky` | `#7CCBFF` | Langit (dasar gradasi zona langit) |
| `--zt-secondary` | `#3CCB5A` | Hijau positif (jarang dipakai di landing) |
| `--zt-accent` | `#FF3D7F` | Pop Pink: aksen kecil saja |
| `--zt-legendary` | `#FFC21A` | Emas: rarity Legendary, kata "Stablecoin." di motto, focus ring |
| `--zt-mythic` | `#19E6C1` | Rarity Mythic |

**Warna rarity** (badge kartu hewan): Common `#B8C2CC` · Rare `#2F8CFF` · Epic `#A24BFF` ·
Legendary `#FFC21A` · Mythic `#19E6C1`.

**Warna aksen biome** ada di `src/data/biomes-v3.ts` (`accent`), dipakai untuk latar potret hewan:
`color-mix(in srgb, var(--biome-accent) 55%, var(--zt-panel))`.

**Latar:**
- Hero memakai panorama render game.
- Gameplay dan Animals ada di `.sky-zone` dengan gradasi `#D7EFFF → #EBF7FF → #F6FBFF → #FFFFFF`.
- Jangan pakai latar putih polos atau gelap untuk section baru di zona langit.

---

## 3. Tipografi

| Peran | Font | Aturan |
|---|---|---|
| Judul section, judul kartu, tombol, badge, tab | **Luckiest Guy** (`--zt-font-title`) | Huruf besar semua, `letter-spacing` 0.03–0.06em |
| Teks isi, link navbar | **Fredoka** 500–700 (`--zt-font-ui`) | Kalimat biasa, warna ink 82% di atas krem |

**Judul section:**
- Pakai class `.zt-section-title`: `clamp(28px, 3.4vw, 56px)`, putih, stroke navy tebal, bayangan navy di bawah.
- Copy pendek dan bersemangat, maksimal sekitar 6 kata. Contoh: "THROW. CATCH. BATTLE.", "CATCH THEM ALL ACROSS 9 BIOMES".

**Teks putih di atas warna/gambar wajib punya outline navy:** `-webkit-text-stroke` + `paint-order: stroke fill`.

Copy landing berbahasa **Inggris**.

---

## 4. Komponen

Pakai ulang komponen yang sudah ada sebelum membuat yang baru.

| Komponen | Class / file | Ciri |
|---|---|---|
| Tombol utama | `.zt-play` | Muka oranye + pita bawah oranye tua, outline 3px navy, elevasi `--lift` navy. Hover naik, klik turun. |
| Navbar island | `Navbar.tsx`, `.nav-island` / `.nav-inner` | Kapsul krem mengambang di atas tengah: logo + link section + tombol suara + Play Now. HP: link disembunyikan. |
| Tombol bulat | `.nav-sound`, `.animals-arrow` | Lingkaran, outline 3px, elevasi 3–4px. Krem (sekunder) atau oranye (aksi). |
| Frame media | `.gameplay-frame`, `.animals-stage` | Border navy tebal `clamp(8px, .9vw, 12px)`, radius 18, elevasi `0 10px 0 ink` + bayangan lembut. |
| Kartu | `.feature-card`, `.animal-card` | Krem, outline 3px, radius 14, elevasi `0 6px 0 ink`. Gambar di atas dibatasi garis 3px. |
| Pill tab | `.biome-tab` | Kapsul krem: ikon bulat 30px + label. Aktif = oranye dengan teks putih ber-stroke. |
| Badge | `.rarity-badge` | Pill kecil, latar warna rarity, teks putih ber-stroke. |

**Ukuran outline/elevasi yang konsisten:**
- Outline: 3px untuk komponen kecil, 8–12px untuk frame besar.
- Elevasi: 3–4px untuk tombol kecil, 6px untuk kartu, 10px untuk frame.
- Radius: 10 (tombol), 14 (kartu), 18 (frame), 999 (pill/bulat).

---

## 5. Layout & jarak

**Struktur halaman** (`src/app/page.tsx`):
- `Navbar` (fixed)
- `Hero`
- `.sky-zone`, yang berisi `.ground-edge`, `SkyDecor`, `GameplayOverview`, dan `AnimalsBiomes`
- `MotionLayer` (tanpa markup)

**Jarak dan lebar:**
- Ruang navbar: `--nav-clear: 104px`. Section "1 layar" memakai `min-height: 100svh` + `padding-top: var(--nav-clear)`
  dengan isi di tengah vertikal, dan `scroll-margin-top: 0`.
- Lebar konten maksimal sekitar **1120–1200px**, padding samping 24px.
- Jarak bawah antar section: `clamp(120px, 17vh, 208px)`. Jangan dipersempit, AD minta napas yang lega.
- Media besar (video) dibatasi tinggi layar: `width: min(100%, calc((100svh - 270px) * 16/9))`.
- Isi horizontal yang banyak dibuat **1 baris + geser** (carousel dengan panah), bukan grid yang memanjang ke
  bawah. Contoh: kartu hewan.

**Breakpoint:**
- `820px`: grid jadi 1–2 kolom, section tidak dipaksa 1 layar di HP.
- `640px`: navbar versi HP.
- `1100px` dan `1360px`: dekor makanan dikecilkan atau disembunyikan.

**Responsif wajib dicek** di 1920×1030, 1510×824 (layar AD @100%), 1280×720, dan 375×812. Tidak boleh ada
scroll horizontal.

---

## 6. Gerak (motion)

Semua gerak ada di CSS (`globals.css`, blok *Landing "hidup"*) dan `src/components/v2/MotionLayer.tsx`.

| Efek | Cara pakai |
|---|---|
| Muncul saat scroll | Tambah atribut `data-reveal="pop"` (judul), `"rise"` (media/panel), atau `"toss"` (kartu, beri `style={{"--i": i}}` untuk jeda berurutan) |
| Parallax | `data-parallax` + variabel `--depth` (0.05 untuk awan, 0.12–0.22 untuk makanan) |
| Melayang | Makanan: `prop-float` 4–5.5s. Awan: `cloud-drift` / `cloud-cross` 70–120s |
| Hewan hero | Layer terpisah dengan `actor-hop` (lompat kecil + squash), durasi 1.4–2.8s, jeda acak |
| Hover kartu hewan | Hewan melompat (`portrait-hop`). Legendary/Mythic dapat kilau (`shimmer`) |
| Klik area kosong | Lempar makanan voxel (memantul lalu hilang). Elemen interaktif tidak memicu lemparan |

**Aturan gerak:**
- Easing memantul untuk hal "mainan": `cubic-bezier(0.34, 1.56, 0.64, 1)`. Halus untuk masuk:
  `cubic-bezier(0.22, 1, 0.36, 1)`.
- Durasi interaksi 0.12–0.6s. Loop dekor lambat dan tidak sinkron (pakai `--delay` negatif atau acak).
- **Wajib hormati `prefers-reduced-motion`.** Animasi baru harus ditambahkan ke blok `@media (prefers-reduced-motion: reduce)`.
- Jangan animasikan teks yang sedang dibaca, dan jangan pakai gerak cepat/berkedip.

---

## 7. Suara

- Ada di `src/lib/sfx.ts`. Suaranya disintesis Web Audio, sama dengan game (`prototype-merge/src/audio.js`), jadi tanpa file audio.
- `playPop()` untuk tombol/tab/link (otomatis lewat `MotionLayer`), `playThrow()` untuk lemparan.
- Default nyala. Pengunjung bisa mematikan lewat tombol speaker di navbar (tersimpan di `localStorage`).
- Suara baru hanya boleh berupa efek pendek di bawah 0.3 detik yang dipicu aksi pengguna. Tidak ada musik otomatis.

---

## 8. Aset & pipeline render

**Render tool:** `art-direction/tools/landing-render/`
- Jalankan: Vite di port 5195. `render.js` mengimpor modul game dari `prototype-merge/src` apa adanya
  (`prototype-merge` **read-only**, jangan diubah).
- Hasil tersimpan di `art-direction/output/landing/` dalam PNG. Nama file: huruf kecil, angka, tanda hubung, maksimal 1 subfolder.
- Fungsi yang tersedia di konsol (`window.ZT`):
  - `runPortraits()`: potret 68 hewan (sama dengan Index di game)
  - `runFoods(ids)`: makanan dari `foods.json`
  - `runClouds(n)`: awan voxel
  - `runHeroLayers(shot, w, h, prefix)`: panorama hero tanpa hewan + layer per hewan
  - `runBiomes()`: latar biome
  - `HERO3`, `FEAT`: shot hero dan kartu fitur

**Konversi ke `public/images/`:** WebP, kualitas sekitar 82 (foto/panorama) atau 88 (alpha). Ukuran:

| Aset | Ukuran |
|---|---|
| Panorama desktop | 2560×1440 |
| Panorama HP | 1080×2340 |
| Potret hewan | 320px |
| Makanan | maks 192px |
| Awan | 360px |

Potong ke batas isi (bounding box) untuk aset beralpha.

**Lokasi aset:**

| Folder | Isi |
|---|---|
| `public/images/hero3/` | Panorama dasar + `actors/` (layer hewan) |
| `public/images/animals/` | Potret hewan (`<id-hewan>.webp`, underscore jadi `-`) |
| `public/images/biome-env/` | Latar biome `<id>-{desktop,mobile}.webp` |
| `public/images/biomes/` | Thumbnail tab biome |
| `public/images/features/` | Ilustrasi kartu fitur |
| `public/images/props/` | Makanan & awan |
| `public/images/ground-edge.svg` | Tepi tanah voxel (tile berulang) |

**Data:** `src/data/biomes-v3.ts` di-generate dari `prototype-merge/src/gameData.js` (ZONES). Kalau game menambah
hewan/biome, generate ulang file ini lalu render potretnya. Jangan mengetik data hewan manual.

**Gambar layer hero:** posisi tiap hewan (x, y, w dalam piksel render) ada di `SCENES` di `HeroBackdrop.tsx`.
Urutannya **jauh → dekat**. Kalau panorama dirender ulang, angka-angka ini ikut diperbarui dari output
`runHeroLayers`.

---

## 9. Jangan

- ❌ Latar gelap atau putih polos untuk section baru. Pakai zona langit.
- ❌ Bayangan blur sebagai "elevasi" utama. Elevasi = bayangan navy padat. Blur hanya pelengkap tipis.
- ❌ Font lain selain Luckiest Guy / Fredoka, atau judul huruf kecil.
- ❌ Ikon/ilustrasi dari library stok yang gayanya bukan voxel.
- ❌ Grid panjang yang membuat section lebih dari 1 layar. Pakai carousel.
- ❌ Teks putih tanpa outline di atas gambar.
- ❌ Animasi yang tidak dimatikan saat reduced-motion.
- ❌ Mengubah file di `prototype-merge/`.

---

## 10. Checklist sebelum merge

- [ ] Warna hanya dari token. Komponen punya outline navy + elevasi navy + radius standar.
- [ ] Judul pakai `.zt-section-title`. Teks putih ber-outline. Copy Inggris, pendek.
- [ ] Isi utama section muat 1 layar di 1510×824 dan 1280×720, tidak ketutup navbar.
- [ ] Tidak ada scroll horizontal di 375×812. Grid turun ke 1–2 kolom di bawah 820px.
- [ ] Gambar dari render game (atau aset yang sudah disetujui AD), WebP, ukuran sesuai §8.
- [ ] Elemen baru diberi `data-reveal` yang sesuai. Gerak baru ada di blok reduced-motion.
- [ ] Tombol/tab baru memakai `<button>`/`<a>` asli (otomatis dapat suara pop dan tidak memicu lemparan).
- [ ] `npx tsc --noEmit`, `npx eslint`, dan `npx next build` lolos.
- [ ] Ide baru di luar panduan ini → tanyakan AD dulu.

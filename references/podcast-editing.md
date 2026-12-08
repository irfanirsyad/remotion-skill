# Panduan Kategori Video Podcast (`podcast-editing`)

Panduan editing video podcast kelas **Motion Editor Profesional** (terinspirasi gaya editorial `@brandlogistics` / Opus 5.5) di Remotion — mendukung penuh **Landscape (`1920x1080`, 16:9)**, **Portrait (`1080x1920`, 9:16)**, atau **Both (dual composition)**, dengan visual yang selalu disesuaikan ke tema podcast.

---

## 1. Standar Utama: Pro Editorial & Anti-AI-Look

Visual podcast **dilarang terlihat kaku seperti template/UI buatan AI** (kotak SaaS datar, lingkaran polosan, fade lambat, atau background flat). Terapkan **8 Aturan Pro Motion Editor** di bawah ini untuk setiap proyek podcast:

1. **Adaptif 100% Terhadap Tema Podcast (Jangan Template Kaku):**
   - **Semua elemen visual** (metafora objek, palet warna, pencahayaan/spotlight, tekstur, hingga gaya kartu/dokumen) **wajib diturunkan langsung dari tema & isi pembicaraan podcast yang sedang diedit** — jangan mendaur ulang objek yang sama untuk tema berbeda.
   - Contoh adaptasi per tema:
     - *Cashless / Fintech* → kartu contactless/QR minimalis, gelombang NFC halus, perbandingan waktu/biaya.
     - *Bisnis / Produktivitas* → grafik pertumbuhan bersih, roda gigi sistem metalik, dokumen strategi 3D miring.
     - *Refleksi / Spiritual / Mental Health* → cahaya hangat & ruang lapang, kertas catatan editorial dengan sapuan stabilo lembut.
     - *Sains / Kesehatan / Tech* → lapisan X-Ray halus, diagram alur bersih, data callout.
2. **Kedalaman 3D, Bevel, & Cahaya Studio (Anti-Flat):**
   - Beri `perspective(1100px)` + kemiringan halus (`rotateX`/`rotateY`), *specular top-edge highlight* (`inset 0 1px 0 rgba(255,255,255,0.22)`), gradien material sesuai tema, serta bayangan lantai lembut agar objek terasa fisik, bukan flat CSS div.
3. **Film Grain & Vignette Halus (Disesuaikan Mood Tema):**
   - Tambahkan tekstur *subtle film grain* (2–4% opacity, deterministik) + vignette tepi lembut agar transisi antara footage kamera nyata dan motion graphics menyatu secara sinematik.
4. **Transisi & Kemunculan Visual Wajib Smooth (Buttery Editorial Motion):**
   - Setiap kemunculan visual (tipografi, kartu, objek, subtitle) dan perpindahan scene (speaker ↔ cutaway) wajib menggunakan **kurva halus tanpa hentakan kasar**:
     - Perpindahan scene: **12–16 frame** smooth scale-glide (`1.03 → 1.0`) + opacity ease `Easing.bezier(0.22, 1, 0.36, 1)` + micro-blur halus (`≤3px`), bukan cut kaget atau fade linear.
     - Kemunculan & kepergian elemen: `spring({ damping: 24–26, stiffness: 130–160, mass: 1 })` (halus, tanpa pantulan berlebihan) + exit glide & fade **12–14 frame** yang simetris.
     - Sesuaikan tempo dengan nada podcast (lebih tenang/mengalir untuk refleksi & edukasi; sedikit lebih ritmis namun tetap halus untuk bisnis/tech).
5. **Micro-Parallax Berkelanjutan:**
   - Tidak ada frame yang "mati/beku". Latar spotlight, objek utama, dan tipografi bergerak dengan *micro-drift* halus berbeda kecepatan (berbasis `frame`) untuk kesan kamera hidup.
6. **Tipografi Editorial Berwibawa:**
   - Hierarki kontras tinggi: eyebrow kecil ber-tracking lebar (`0.12em`), headline ultra-bold (`900`, tracking rapat `-0.04em`), dan sorotan **1 warna aksen** (disesuaikan tema podcast) hanya pada kata punchline.
7. **Subtitle Bersih + Scrim Bawah (Tanpa Kotak Berat):**
   - Teks uppercase ringkas di bawah tengah dengan *subtle bottom gradient scrim* (gelap transparan di 15% bawah frame) agar selalu terbaca tajam bahkan di atas meja putih/baju terang, tanpa pill box besar yang mengganggu.
8. **Ruang Negatif ≥ 40% (Rapi, Bukan Polosan):**
   - Tahan diri dari menumpuk banyak elemen sekaligus, tetapi tetap hidupkan layar dengan *ambient light sweep*, partikel/grid halus deterministik, *specular sheen* pada kartu, dan indikator progres agar frame tidak terasa kosong/statis.
9. **Wajib Permainan Kamera Dinamis (Zoom In/Out, Pan & Reframe):**
   - Dilarang hanya memakai *linear punch-in* datar (`1.0 → 1.03`).
   - **Pada Talking Head:** terapkan *beat-synced zoom in/out* halus (`1.0 → 1.08 → 1.02`) di kalimat penekanan, serta *smooth horizontal pan/reframe* (`translateX`) saat `MicroLabelCallout` muncul di sisi kanan/kiri agar komposisi terasa seperti kameramen + editor sungguhan.
   - **Pada Cutaway Motion Graphic:** arahkan fokus kamera dengan *camera push-in*, *focus pan* (mis. fokus ke sisi kiri saat bahas poin A, lalu *glide* ke kanan saat poin B masuk), dan *pull-out reveal* agar mata penonton dipandu secara sinematik.
10. **Wajib Sound Design Lengkap (BGM Atmosferik + SFX di Setiap Visual):**
    - **BGM / Backsound:** wajib pasang BGM sesuai mood tema podcast (volume `0.08–0.13` di bawah suara pembicara, fade-in/out halus, tanpa mengganggu kejelasan bicara).
    - **SFX Kontekstual per Visual & Beat:** setiap perpindahan scene, kemunculan kartu/badge, animasi berat/ringan, tap jari, dan pergeseran angka **wajib** diberi SFX yang cocok (contoh: *soft whoosh* untuk transisi cutaway, *heavy thud* untuk objek berat/friction, *crisp digital pop/chime* untuk UI/badge/callout, *tap click* & *counter tick* untuk transaksi/angka, *vanish sweep* untuk elemen menghilang).
    - Bila folder `public/media/audio/` kosong, buat/generate aset `.wav` bersih secara prosedural dan pasang dengan `<Sequence from={frame}><Audio src={staticFile(...)} volume={...} /></Sequence>`.

---

## 2. Mode Orientasi & Durasi

Atur di `format-spec.json` (`templates/format-spec.example.json`):

| Field | Opsi | Kegunaan |
|---|---|---|
| `orientation` | `landscape` (`1920x1080`) | Episode penuh / segmen YouTube & Spotify Video (16:9) |
| `orientation` | `portrait` (`1080x1920`) | Klip vertikal TikTok, Reels, YouTube Shorts (9:16) |
| `orientation` | `both` | 1 proyek Remotion menghasilkan 2 `<Composition>`: `PodcastLandscape` + `PodcastPortrait` dari timeline yang sama |
| `podcastMode` | `podcast-clip` (30–90 dtk) | Hook tajam di 3 dtk pertama, 2–4 cutaway/callout, subtitle selalu aktif |
| `podcastMode` | `podcast-full` (3–60+ mnt) | Ritme tenang, chapter marker, lower-third di awal segmen, cutaway hanya di poin kunci |

---

## 3. Skenario Sumber Rekaman (`public/media/raw/` & `vo/`)

1. **Single-Cam (1 file video wide / mixed cuts):**
   - **Landscape:** tampil penuh (`fit="cover"`), beri *punch-in zoom* halus (`1.0 → 1.04`) agar hidup; letakkan `KineticCallout` di sisi ruang kosong (kanan/kiri pembicara) dan kartu perbandingan di tengah atas saat *wide shot*.
   - **Portrait:** *auto-crop* fokus pembicara aktif, atau split-screen atas-bawah dari 1 sumber video.
2. **Multi-Cam (`cam-host.mp4`, `cam-guest.mp4`, opsional `cam-wide.mp4`):**
   - Pindah kamera mengikuti pembicara aktif (`activeSpeaker: "host" | "guest" | "both"`). Split-screen kiri-kanan di Landscape, atas-bawah di Portrait (`templates/PodcastLayout.tsx`).
3. **Audio-Only Podcast (hanya `.mp3`/`.wav` di `public/media/vo/`):**
   - Tampilkan kartu pembicara minimalis di atas Dark Spotlight Stage, waveform deterministik (`@remotion/media-utils`), dan cutaway visual tema.

---

## 4. Menyesuaikan Gaya Visual ke Tema Podcast

Struktur editorial (tipografi kinetik + cutaway panggung gelap + kartu perbandingan + dokumen 3D miring) tetap konsisten, sedangkan **palet warna, metafora visual, dan aksen** selalu disesuaikan dengan tema podcast:

| Tema Podcast | Palet Panggung | Warna Aksen | Contoh Metafora Visual Cutaway |
|---|---|---|---|
| **Bisnis, Finansial, Cashless, Tech** | Navy Gelap (`#060911` → `#132240`) | Coral-Orange (`#FF6B3D`) atau Electric Blue (`#38BDF8`) | Kartu tap-to-pay/QR 3D, perbandingan angka besar (`25 → 5`), dokumen strategi miring, roda gigi sistem |
| **Refleksi, Spiritual, Pengembangan Diri** | Charcoal Hangat (`#090B10` → `#161D2C`) | Amber Gold (`#E8A855`) + Coral (`#FF6B3D`) | Inti cahaya & beban terlepas, perbandingan ruang sempit vs lapang, catatan hati bergaya kertas editorial |
| **Edukasi, Sains, Kesehatan** | Slate Gelap (`#0A0F1A` → `#17253B`) | Cyan (`#22D3EE`) atau Emerald (`#10B981`) | Lapisan X-Ray, alur langkah bernomor (`1 → 2 → 3`), diagram mekanisme bersih |
| **Misteri, Investigasi, Sejarah** | Noir (`#07080B` → `#14161D`) | Crimson (`#EF4444`) | Arsip dokumen miring dengan stabilo merah, garis waktu kronologis, spotlight sempit |
| **Kreatif, Pop Culture, Ngobrol Santai** | Warm Dark (`#121016` → `#231C28`) | Warm Gold (`#FACC15`) | Kartu perbandingan dinamis, kutipan kinetik besar, B-roll bersih |

---

## 5. Penempatan Adaptif (Landscape vs Portrait)

- **Landscape (`1920x1080`):**
  - `KineticCallout`: ruang kosong kiri/kanan pembicara (`x ~ 1060` bila pembicara di kiri).
  - `ComparisonCards`: tengah atas (`top ~ 100px`) pada *wide shot* dua pembicara.
  - `DarkStage Cutaway`: penuh `1920x1080` dengan visual di kiri & headline di kanan (atau sebaliknya, berselang-seling agar dinamis).
- **Portrait (`1080x1920`):**
  - `KineticCallout` / `TopicVisualCard`: area atas (`top ~ 230px`) di dalam safe zone agar wajah pembicara dan subtitle bawah tetap bersih.
  - `DarkStage Cutaway`: susun vertikal (visual 3D/metafora di atas, headline kinetik besar di bawahnya).

---

## 6. Strategi Render Episode Panjang (`podcast-full`)

- Gunakan `<OffthreadVideo>` (`templates/RawClip.tsx`) agar sinkronisasi frame tetap presisi hingga durasi puluhan menit.
- Untuk episode >10 menit di mesin standar, render per chapter (`--frames=0-8999`, dst.) lalu gabungkan lossless dengan `ffmpeg -f concat`.

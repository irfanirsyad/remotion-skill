# 🎬 Remotion 3D & Editorial Motion Graphics for Social Media & Podcasts

![Remotion](https://img.shields.io/badge/Remotion-v4.0-0B84F3?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)
![Output](https://img.shields.io/badge/Output-1080p%20%40%2030fps%20(16%3A9%20%7C%209%3A16)-10B981?style=flat-square)
![Deterministic](https://img.shields.io/badge/Animation-100%25%20Deterministic-FF6B3D?style=flat-square)

**Remotion 3D & Editorial Motion Graphics Toolkit** adalah sistem produksi video berbasis kode (*code-driven video production*) menggunakan **Remotion**, **React**, dan **TypeScript** untuk menghasilkan video pendek media sosial (TikTok, Instagram Reels, YouTube Shorts) dan **Video Podcast Editorial** (YouTube & Spotify Video) secara deterministik, rapi, dan siap unggah dalam kualitas Full HD.

Repository ini mencakup **AI Agent Skill & Production Playbook** (`SKILL.md`), **pustaka komponen reusable** (`templates/`), **panduan arsitektur & desain gerak** (`references/`, `docs/`), serta **proyek produksi nyata** yang siap dijalankan di lokal.

---

## ✨ Fitur & Keunggulan Utama

- **100% Deterministik Berbasis Frame:** Seluruh posisi, rotasi, gerak kamera, transisi, partikel ambient, dan subtitle dihitung murni dari `frame` dan `fps` (tanpa `Date.now()`, CSS transition, atau `Math.random()` tanpa seed).
- **Pro Editorial Motion (Anti-Template & Anti-Polosan):**
  - **Adaptif Terhadap Tema:** Palet warna, pencahayaan studio, aset HD, dan metafora visual diturunkan langsung dari konteks narasi.
  - **Dynamic Camera Choreography:** Permainan kamera hidup (*beat-synced zoom in/out*, *horizontal pan/reframe* saat callout muncul, *focus pan* pada cutaway, dan *micro-breathing* halus).
  - **Sound Design Terintegrasi:** BGM atmosferik dengan *dynamic ducking* di bawah vokal + SFX kontekstual yang ter-sinkronisasi presisi ke setiap transisi, kemunculan kartu/ikon, tap, dan perubahan angka.
- **Multi-Orientasi & Multi-Format:** Mendukung **Landscape 16:9 (`1920x1080`)**, **Portrait 9:16 (`1080x1920`)**, atau *dual composition* (`both`) dalam satu proyek.
- **Beragam Gaya Visual & Preset:** Podcast Editorial, Motion Graphic & Kinetic Typography, 3D Motion (`@remotion/three`), Code-Driven Lyric & Terminal Visualizer, X-Ray Scan, Pixel Art 8-bit, Comic Book, Paper Cutout, hingga Stickman 2D.

---

## 📂 Struktur Repository

```text
remotion-3d-sosmed/
├── SKILL.md                          # Playbook & workflow utama produksi video Remotion (Step 0–8)
├── GLOSSARY.md                       # Istilah baku domain (Format, Gaya Visual, Preset, Auto-Pick)
├── docs/
│   └── adr/                          # Architecture Decision Records (ADR)
├── references/                       # Panduan teknis mendalam
│   ├── podcast-editing.md            # 10 Aturan Pro Motion Editor untuk Video Podcast
│   ├── camera-animasi.md             # Spring, bezier easing, & gerak kamera 2D/3D
│   ├── gaya-animasi.md               # Katalog Gaya Visual, Preset Remotion, & Auto-Pick 5 Sinyal
│   ├── media-input.md                # Standar folder media & normalisasi FFmpeg
│   ├── naskah.md                     # Formula hook 2 detik & struktur naskah per scene
│   ├── vo-subtitle.md                # Sinkronisasi VO, subtitle, BGM, & SFX
│   ├── riset-aset.md                 # Kurasi aset HD CC0/bebas royalti & standar .glb
│   ├── render-spec.md                # Spesifikasi codec H.264, CRF, & safe zone platform
│   └── qa-checklist.md               # Checklist validasi sebelum render final
├── templates/                        # Komponen React/Remotion & skema JSON siap pakai
│   ├── PodcastLayout.tsx             # Layout podcast adaptif 16:9 & 9:16 + Lower-Third + TopicBar
│   ├── TopicVisualCard.tsx           # Kartu visual kontekstual minimalis
│   ├── Camera2D.tsx / CameraRig.tsx  # Kamera virtual 2D & kamera 3D keyframe
│   ├── Model3D.tsx                   # Loader model 3D .glb deterministik (auto-center & scale)
│   ├── RawClip.tsx                   # Wrapper <OffthreadVideo> dengan trim & fit mode
│   ├── SubtitleHighlight.tsx         # Subtitle per kata dengan highlight aksen
│   ├── KineticText.tsx               # Starter tipografi kinetik
│   ├── CodeLyric.tsx                 # Visualizer lirik kode & terminal beat-sync
│   └── *.example.json                # Skema format-spec, style-card, scene-plan, assets-manifest
├── podcast-keuangan-cashless/        # Proyek Podcast #1: Cashless & Pemicu Konsumtif (16:9, 45s)
└── podcast-bahagia-landscape/        # Proyek Podcast #2: Bahagia Bukan Tentang Memiliki (16:9)
```

---

## 🎯 Showcase Proyek Produksi

### 1. Podcast Keuangan — *Cashless & Pemicu Konsumtif* (`podcast-keuangan-cashless/`)
Segmen podcast 45 detik (`1920x1080 @ 30fps`) dengan tema finansial modern yang memvisualisasikan kontras antara **gesekan transaksi fisik yang berat** (*High Friction*) vs **kemudahan satu tap di layar ponsel** (*Zero Friction*):

| Konsep Motion Graphic | Deskripsi Visual, Kamera & Audio |
|---|---|
| **1. Friction vs. Zero Friction** | Sisi kiri menampilkan aset HD dompet kulit & mesin ATM dengan easing berat + *heavy thud SFX* sinkron pada kata kunci *tarik tunai*, *debit*, dan *credit card*; sisi kanan menampilkan smartphone HD meluncur ringan (*spring overshoot*) dengan QRIS, E-Wallet, dan Paylater. Kamera melakukan *focus pan* dari kiri ke kanan lalu *wide reveal*. |
| **2. The One-Tap Domino** | Dimulai dari satu tap jari pada layar ponsel (*tap click + fintech chime*) → *camera zoom-in* ke titik tap → ripple konsentris & garis vertikal memicu 4 mini-card tagihan kecil berderet rapi dengan *tick cascade SFX* sementara estimasi saldo turun secara numerik. |
| **3. Wallet Vanishing Trick** | Dompet fisik HD memudar (*fade + scale down + blur* + *vanish sweep SFX*) saat kata *"dompet"* diucapkan, sementara smartphone HD naik ke pusat frame diikuti badge `QRIS`, `E-Wallet`, dan `Paylater` dengan *stagger* cepat (~100 ms per elemen). |
| **4. Micro-Label Callout** | Layer kartu kaca semi-transparan di sisi gelap kanan dengan *leader line* tipis (`Tunai / Debit / Kredit` → `QRIS / Paylater / E-Wallet`) disertai *pan/reframe* & *emphasis zoom-in* tanpa menutupi wajah pembicara. |

### 2. Podcast Refleksi — *Bahagia Bukan Tentang Memiliki* (`podcast-bahagia-landscape/`)
Proyek podcast editorial landscape (`1920x1080 @ 30fps`) dengan cutaway panggung gelap, kartu perbandingan 3D miring, dokumen editorial, tipografi kinetik, serta *film grain* & vignette sinematik.

---

## 🚀 Cara Menjalankan Proyek Lokal

### Prasyarat
- **Node.js** `>= 18.x`
- **npm** `>= 9.x`

### 1. Clone Repository & Instalasi Dependensi
```bash
git clone https://github.com/irfanirsyad/remotion-skill.git
cd remotion-skill/podcast-keuangan-cashless
npm install
```

### 2. Preview Interaktif di Remotion Studio
```bash
npm run studio
```
Buka browser di `http://localhost:3000` untuk meninjau timeline, gerak kamera, sinkronisasi audio/SFX, dan subtitle secara real-time.

### 3. Render Preview Still Frames (QA Visual)
```bash
npm run still:1-intro
npm run still:2-friction
npm run still:3-vanish
npm run still:4-micro
npm run still:5-domino
```

### 4. Render Video Final MP4 Full HD (1920x1080 @ 30fps)
```bash
npm run render
```
Output akhir akan tersimpan di `out/podcast-keuangan-cashless-16x9.mp4` dengan encoding **H.264 (`crf=18`, `yuv420p`)** dan audio **AAC `192 kbps`** yang kompatibel penuh dengan YouTube, Spotify Video, Instagram, dan TikTok.

---

## 🛠️ Tech Stack

- **Video Engine:** [Remotion v4](https://www.remotion.dev/) (`@remotion/cli`, `remotion`)
- **UI & Motion:** React 18, TypeScript 5.6, SVG Vector Icons, CSS 3D Perspective
- **Audio & Media:** Procedural WAV Sound Design (BGM + Contextual SFX), FFmpeg (`OffthreadVideo` CFR 30fps pipeline)

---

## 📋 Catatan Repository Hygiene (GitHub)
- Folder `node_modules/`, file arsip `.zip`, dan raw footage mentah berukuran besar (`>100 MB`) secara otomatis diabaikan melalui `.gitignore` agar repository tetap ringan dan kompatibel dengan batas ukuran file GitHub.
- Untuk menjalankan ulang render dengan footage sumber Anda sendiri, letakkan klip segmen di `public/media/raw/`.

---

## 📄 Lisensi
Proyek ini bebas digunakan untuk pembelajaran, pengembangan pipeline konten, dan produksi video kreatif. Pastikan atribusi dan lisensi footage/aset pihak ketiga tetap dipatuhi sesuai ketentuan masing-masing pemilik hak cipta.

---
name: remotion-3d-sosmed
description: Membuat video pendek maupun video podcast dengan Remotion untuk TikTok, Instagram Reels, YouTube Shorts, YouTube, dan Spotify Video (support Portrait 9:16 1080x1920, Landscape 16:9 1920x1080, dan dual composition) dari riset topik tren sampai panduan render MP4 siap upload — mencakup pemilihan Format Video (Motion Graphic & Kinetic Typography, Code-Driven Lyric & Terminal Visualizer, 3D Motion & Depth Scene, Narrative/Video Editing, Video Podcast & Talkshow Editing dengan Visual Tema Kontekstual minimalis, Custom/Hybrid), pemilihan Gaya Visual & Preset Remotion (X-Ray, pixel art 8-bit, Stickman, vektor 2D, comic book, paper cutout, minimalis, flat design, isometric, kinetic typography, code lyric, podcast studio minimalis, 3D diorama/toy, whiteboard, garis satu, blueprint, UI produk, infografis, dan gaya custom — termasuk Auto-Pick otomatis), dukungan semua media per folder (referensi video, raw mentahan, VO, audio, gambar, model 3D), kurasi aset HD, naskah/lirik per scene, timing VO/beat, kode Remotion lengkap, panduan preview & QA lokal, dan perintah render Full HD. Gunakan skill ini setiap kali pengguna ingin membuat video sosmed, edit video podcast (landscape/portrait), riset topik tren video, konten TikTok/Reels/Shorts/YouTube, video lirik kode/terminal, promo, motivasi, edukasi/explainer, animasi stickman, X-Ray, pixel art 8-bit, motion graphics 2D atau 3D, atau menyebut Remotion, aset 3D HD, naskah video, VO, subtitle, gaya animasi, kamera 3D, atau "video siap upload", walaupun tidak menyebut kata "skill".
---

# Remotion untuk Sosial Media & Video Podcast (2D, 3D, & Code Visualizer)

Mengubah satu topik (atau hasil riset tren / rekaman podcast) menjadi proyek kode Remotion **Portrait (`1080x1920`), Landscape (`1920x1080`), atau keduanya (`both`) @ 30 fps** yang deterministik, rapi, dan siap dirender menjadi MP4 siap unggah. Bahasa default: Indonesia (santai, jelas, tidak kaku) kecuali pengguna meminta lain. Istilah baku proyek tercatat di `GLOSSARY.md`.

## Prinsip yang tidak boleh dilanggar

1. **Deterministik.** Semua posisi, rotasi, kamera, ketikan teks, dan animasi adalah fungsi dari `frame` dan `fps`. Dilarang memakai `Date.now()`, `useFrame` milik R3F, `requestAnimationFrame`, CSS transition/animation, atau `Math.random()` tanpa seed (pakai `random('seed')` dari `remotion`). Berlaku untuk gaya 3D maupun 2D.
2. **Gerak selalu ber-easing & kamera hidup (Anti-Statis).** Tidak ada gerakan linear dan dilarang membiarkan kamera diam/polosan. Pakai `spring()` atau `interpolate()` dengan `Easing.bezier` untuk *zoom in/out* di beat penting, *pan/reframe* saat callout muncul, dan *micro-parallax* berkelanjutan. Detail di `references/camera-animasi.md` dan `references/podcast-editing.md`.
3. **Wajib Sound Design (BGM + SFX Kontekstual, Anti-Polosan).** Setiap proyek video **wajib** memiliki backsound/BGM rendah (8–15% di bawah VO) yang sesuai mood tema **serta SFX ter-sinkronisasi** di setiap transisi scene, kemunculan visual/card/ikon, perubahan angka, dan beat kata kunci. Jika pengguna tidak menyediakan file SFX/BGM, hasilkan aset audio `.wav` bersih secara prosedural ke `public/media/audio/` dan pasang via `<Audio>` + `<Sequence>`.
4. **Pemahaman dalam 2 detik.** Hook harus jelas di 1–3 detik pertama; tiap scene punya satu ide.
4. **Subtitle adalah VO, teks tambahan hanya untuk data/kata kunci.** Jangan menampilkan kalimat VO yang sama dua kali di layar (terutama pada *Kinetic Typography* dan *Code-Driven Lyric*).
5. **Aset asli, klaim jujur.** Logo, foto produk, sumber tren, dan angka harus dari pengguna atau sumber resmi berlisensi aman (CC0/CC-BY). Jangan mengarang statistik, testimoni, atau UI palsu.
6. **Persetujuan bertahap (5 Checkpoint).** Jangan melompat ke generate kode sebelum format, gaya, hook, dan naskah/lirik disetujui.

## Alur kerja (Step 0 – Step 8)

Ikuti urutan ini. Untuk pertanyaan ke pengguna, pakai alat pilihan cepat (tombol) bila tersedia; maksimal 3 pertanyaan per putaran dan selalu beri jawaban rekomendasi.

### 0. Intake & Riset Topik Tren (opsional)

Jika pengguna **belum punya topik** atau meminta ide yang sedang ramai, jalankan **Riset Topik Tren** di `references/riset-aset.md` (pencarian web terbaru sesuai niche & platform → sajikan 3–5 opsi topik tren beserta sumber, sudut hook 2 detik, dan rekomendasi format/gaya → pengguna memilih 1). Setelah topik jelas, lengkapi hanya info yang belum diketahui:

| Hal | Pilihan umum | Default |
|---|---|---|
| Topik / tujuan | bebas atau hasil Riset Topik Tren | wajib diisi |
| Tujuan & nada | edukasi/explainer, motivasi, promo produk/UMKM, musik/lirik, teknologi/produk digital, cerita/humor | tanya |
| Platform & Orientasi | Portrait 9:16 (`1080x1920`: TikTok/Reels/Shorts), Landscape 16:9 (`1920x1080`: YouTube/Spotify Podcast), atau `both` (dual composition) | Portrait 9:16 (atau `both` untuk Podcast) |
| Durasi | 15 / 30 / 45 / 60 detik (short), 30–90 detik (`podcast-clip`), 3–60+ menit (`podcast-full`) | 30 detik |
| VO / Audio | suara AI (TTS), rekaman sendiri, atau lagu/beat ber-timestamp | tanya |
| Aset brand & folder media | folder media pengguna (`reference/`, `raw/`, `vo/`, `audio/`, `images/`, `models/`, `fonts/` — atau folder lokal seperti `referensi video/`, `Raw Mentahan video/`, `VO/`), warna, logo, watermark | scan otomatis (`references/media-input.md`) |
| Bahasa | Indonesia / Inggris | Indonesia |

Resolusi default: **1080x1920 (Portrait 9:16)** atau **1920x1080 (Landscape 16:9)**, **30 fps**. Lihat `references/render-spec.md`.

### 1. Pilih Format / Kategori Video ◄── Checkpoint 1
Tanyakan format utama lewat pilihan cepat bila belum disebut (rekomendasikan 1 opsi berdasarkan topik & audio di Step 0):
- **Motion Graphic & Kinetic Typography** (`motion-graphic`) — edukasi, explainer, data/chart, tipografi dinamis.
- **Code-Driven Lyric & Terminal Visualizer** (`code-lyric`) — lirik per kata/baris, tampilan editor/terminal/syntax, beat-sync.
- **3D Motion & Depth Scene** (`3d-motion`) — R3F / `<ThreeCanvas>`, kamera kedalaman 3D, produk atau objek 3D HD.
- **Narrative / Video Editing Style** (`narrative-editing`) — storytelling, potongan scene cepat, pacing ala short-form.
- **Video Podcast & Talkshow Editing** (`podcast-editing`) — editing podcast bergaya **Pro Editorial Motion** (referensi `@brandlogistics` / Opus 5.5: tipografi kinetik, cutaway panggung gelap ber-spotlight & lantai reflektif, kartu/dokumen 3D, *film grain* & vignette, transisi & kemunculan visual **smooth** tanpa hentakan, serta subtitle bersih ber-scrim — seluruh metafora visual, palet, dan atmosfer **100% disesuaikan dengan tema podcast** yang sedang diedit). Mendukung `landscape` 16:9, `portrait` 9:16, dan `both`. Detail di `references/podcast-editing.md`.
- **Custom / Hybrid Format** (`custom-hybrid`) — gabungan format sesuai kebutuhan.

**Minta konfirmasi format video & orientasi (`portrait` / `landscape` / `both`)**, lalu kunci hasilnya ke `format-spec.json` memakai bentuk `templates/format-spec.example.json`.

### 2. Pilih Gaya Visual & Preset Remotion ◄── Checkpoint 2
1. Bila pengguna sudah menyebut gaya **atau menyertakan file di folder referensi (`reference/`)**, ekstrak ciri visual/pacing-nya (`references/media-input.md` — peran `reference-only`, tidak ikut dirender) lalu cocokkan ke `references/gaya-animasi.md` atau jalur **Gaya Custom** dan kunci Preset Remotion-nya.
2. Bila pengguna belum menyebut gaya (atau ragu), tanyakan lewat pilihan cepat dengan **Auto-Pick di opsi pertama**:
   - **Pilihkan otomatis (Rekomendasi / Auto-Pick)** — jalankan **5 Sinyal Auto-Pick** (**Format** → **Aset wajib** → **Tema/Domain** → **Nada** → **Tie-breaker 2D**) dari `references/gaya-animasi.md`, tampilkan **1 gaya terbaik + alasan singkat (1–2 kalimat) + Preset Remotion-nya + 1 alternatif cadangan**, lalu minta **konfirmasi cepat 1 klik**.
   - **Pilih Manual** — tampilkan grup gaya yang paling cocok dengan `format-spec.json` (Ilustrasi & Karakter 2D / Teknis, Sistem & Desain Bersih / Teks, Tekstur & 3D) atau jalur **Gaya Custom** dari referensi pengguna.
3. Kunci ke **Kartu Gaya** (`style-card.json` mengikuti `templates/style-card.example.json`), termasuk blok `selection` (`mode`, `reason`) dan `remotion` (`packages`, `template`, `cameraComponent`, `fpsStep`).
4. Sertakan **spesifikasi still contoh** (frame hook) untuk dikonfirmasi sebelum lanjut. Satu video = satu Gaya Visual utama; *Pinjam Elemen Minor* diperbolehkan selama palet dan tipografi tetap mengikuti Kartu Gaya.

### 3. Ide dan Hook ◄── Checkpoint 3
Beri **3 opsi hook + sudut pandang** (satu kalimat tiap opsi) yang selaras dengan `format-spec.json` dan `style-card.json`. Pengguna memilih satu. Panduan hook dan preset per jenis konten ada di `references/naskah.md`.

### 4. Naskah / Lirik / Timeline per Scene ◄── Checkpoint 4
Tulis tabel per scene: nomor scene, durasi estimasi, kalimat VO **atau** baris lirik/syntax, visual (sesuai Gaya Visual), gerak kamera, teks/kata kunci layar, dan SFX/beat. Hitung jumlah kata terhadap durasi (lihat `references/naskah.md`). **Minta persetujuan naskah/lirik** sebelum lanjut, lalu simpan sebagai `scene-plan.json` (`templates/scene-plan.example.json`).

### 5. Kurasi Aset HD, Media Pengguna, Audio, Voice Over & Timing
- **Inspeksi Media Pengguna (`references/media-input.md`):** cek semua file dari folder pengguna (`reference/`, `raw/`, `vo/`, `audio/`, `images/`, `models/`, `fonts/`), pisahkan tegas peran `reference-only` vs `renderable`, dan berikan perintah normalisasi `ffmpeg` bila ada video mentahan VFR/HEVC/`.mkv` atau audio non-standar.
- **Kurasi & Unduh Aset HD (`references/riset-aset.md`):** inventarisasi aset tambahan per scene dari `scene-plan.json` (model 3D `.glb` HD, tekstur PBR/HDRI 1K–2K, ikon/vektor SVG, tekstur kertas, SFX/BGM) di sumber ramah lisensi (**CC0 / bebas royalti komersial**), unduh langsung ke `public/media/` untuk tautan langsung, beri tautan manual bila situs butuh login (mis. Sketchfab), lalu catat semua media pengguna & unduhan di `assets-manifest.json` (`templates/assets-manifest.example.json`).
- **Audio, VO, Lirik & Beat Timing (`references/vo-subtitle.md`):**
  - **Suara AI (TTS):** siapkan script TTS bersih / hasilkan audio per scene atau keseluruhan, lalu ukur durasi nyata.
  - **Rekaman sendiri:** terima audio, bersihkan senyap awal/akhir, transkripsi untuk waktu per kata.
  - **Lirik / Beat-sync (`code-lyric`):** kunci timestamp per baris/kata dan BPM (`beatIntervalFrames`).
- **Durasi frame scene (`durationInFrames`) selalu mengikuti durasi audio/beat nyata**, bukan sebaliknya.

### 6. Generate Code Remotion Lengkap ◄── Checkpoint 5
Hasilkan kode Remotion deterministik yang lengkap dan siap dipakai/disalin ke proyek lokal (komposisi `1080x1920 @ 30 fps`), lalu **minta review struktur & kode**:
1. **Daftar paket NPM (`remotion.packages`) & struktur folder `public/media/`** (`reference/`, `raw/`, `vo/`, `audio/`, `images/`, `models/`, `fonts/`) untuk seluruh media pengguna dan aset tambahan (gaya `svg-2d` tidak butuh paket 3D; gaya `r3f`/`hybrid` memakai `@remotion/three`, `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`; gaya garis-tergambar memakai `@remotion/paths`; GIF memakai `@remotion/gif`). Bila proyek belum ada: `npx create-video@latest`.
2. **Kode komponen scene** sesuai `format-spec.json` dan `style-card.json`:
   - Video mentahan (`raw/`): muat lewat `templates/RawClip.tsx` (`<OffthreadVideo>`, trim `startFromSec`/`endAtSec`, fit `cover` atau `contain-blur`, mute default agar tidak bentrok VO).
   - Video Podcast (`podcast-editing`): gunakan `templates/PodcastLayout.tsx` (adaptif `landscape`/`portrait`, single/split-screen, *punch-in zoom*, `PodcastLowerThird`, `PodcastTopicBar`) dan `templates/TopicVisualCard.tsx` untuk visual tema kontekstual smooth & minimalis (side-panel di Landscape, top-card di Portrait); daftarkan 2 `<Composition>` di `Root.tsx` bila `orientation: "both"`.
   - Starter 2D: `KineticText.tsx`, `CodeLyric.tsx`, `XRayScan.tsx`, `PixelCanvas.tsx`, `ComicPanel.tsx`, `PaperCutoutLayer.tsx`, `Stickman.tsx` (terapkan `remotion.fpsStep` bila stop-motion/retro).
   - Starter 3D (`r3f`/`hybrid`): `<ThreeCanvas width height>` + pencahayaan wajib + `templates/Model3D.tsx` (`autoNormalize`, `preloadModel3D`) untuk model `.glb` HD.
3. **Kode `Root.tsx`, kamera (`Camera2D.tsx` / `CameraRig.tsx`), subtitle/lyric sync (`SubtitleHighlight.tsx` / `CodeLyric.tsx`), dan audio mix** (`<Audio>` untuk VO, BGM 10–15% saat VO aktif, dan SFX di titik transisi) yang disusun dengan `<Series>` / `<Sequence>`.

### 7. Panduan Preview & QA Lokal
Sajikan panduan perintah terminal dan daftar periksa mandiri agar pengguna dapat memverifikasi hasil secara lokal (atau jalankan langsung bila Node/Remotion tersedia di lingkungan ini):
- **Buka Remotion Studio:** `npx remotion studio` untuk mengecek timeline, transisi, dan sinkronisasi VO/lirik/beat.
- **Render still frame hook, tengah, dan akhir:** `npx remotion still <CompositionId> out/still-hook.png --frame=<n>` (ulangi untuk tengah & akhir).
- **Checklist QA (`references/qa-checklist.md`):** cek determinisme (tidak berkedip), safe zone 1080x1920 (tidak tertutup UI TikTok/Reels/Shorts), kontras teks/subtitle, dan tidak ada audio clipping.

### 8. Panduan Render Final & Serah-Terima
Berikan paket serah-terima lengkap (lihat detail di `references/render-spec.md`):
- **Perintah CLI render final MP4 Full HD 1080x1920:** `npx remotion render <CompositionId> out/video-final.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p` (beserta opsi flag performa seperti `--concurrency` atau `--gl=angle` untuk 3D).
- **Caption siap posting** (hook + 2–3 baris + CTA + atribusi aset CC-BY bila ada di `assets-manifest.json`).
- **3–5 hashtag relevan** dan **ringkasan satu paragraf** tentang asumsi yang diambil (termasuk alasan pemilihan format & Auto-Pick bila digunakan).

## Peta referensi (baca sesuai kebutuhan)

| File | Kapan dibaca |
|---|---|
| `GLOSSARY.md` | Istilah domain baku (Format Video, Gaya Visual, Preset Remotion, Kartu Gaya, Auto-Pick, Riset Tren, Manifest Aset) |
| `references/podcast-editing.md` | Kategori Video Podcast (`landscape`/`portrait`/`both`, single/multi-cam/audio-only, Visual Tema Kontekstual minimalis) |
| `references/media-input.md` | Struktur folder semua media (`reference/`, `raw/`, `vo/`, `audio/`, `images/`, `models/`, `fonts/`), dukungan format, normalisasi `ffmpeg` |
| `references/riset-aset.md` | Riset topik tren per niche/platform, sumber aset 3D/2D HD CC0, standar `.glb` Remotion |
| `references/gaya-animasi.md` | Memilih Gaya Visual & Preset Remotion, matriks Auto-Pick 5 sinyal, tabel preset, gaya custom |
| `references/naskah.md` | Menyusun ide, hook, naskah/lirik, preset per jenis konten |
| `references/vo-subtitle.md` | Menyiapkan VO, timing kata/lirik/beat, subtitle, musik, efek suara |
| `references/camera-animasi.md` | Gerak kamera, spring/easing, transisi, 3D dan 2D yang halus |
| `references/render-spec.md` | Resolusi, fps, codec, safe zone, perintah render & flag performa |
| `references/qa-checklist.md` | Sebelum preview lokal dan sebelum render final |
| `templates/format-spec.example.json` | Bentuk data spesifikasi format video (Step 1) |
| `templates/style-card.example.json` | Bentuk data Kartu Gaya (Step 2, termasuk `selection` dan `remotion`) |
| `templates/scene-plan.example.json` | Bentuk data rencana scene (Step 4) |
| `templates/assets-manifest.example.json` | Bentuk data Manifest Aset (Step 5: path lokal, sumber, lisensi, atribusi) |
| `templates/CameraRig.tsx` | Kamera 3D keyframe yang smooth |
| `templates/Camera2D.tsx` | Kamera virtual 2D (zoom, geser, rotasi halus) |
| `templates/Model3D.tsx` | Loader model 3D `.glb` HD deterministik (`useGLTF` + auto-center & auto-scale) |
| `templates/RawClip.tsx` | Wrapper video mentahan (`<OffthreadVideo>`) deterministik dengan trim, fit `cover`/`contain-blur`, dan mute default |
| `templates/PodcastLayout.tsx` | Layout Video Podcast adaptif (`landscape` 16:9 & `portrait` 9:16), split-screen, *punch-in zoom*, Lower-Third, dan Topic Bar |
| `templates/TopicVisualCard.tsx` | Kartu Visual Tema Kontekstual smooth & minimalis (mis. tema cashless), adaptif side-panel (Landscape) / top-card (Portrait) |
| `templates/SubtitleHighlight.tsx` | Subtitle per kata dengan highlight |
| `templates/CodeLyric.tsx` | Starter Code-Driven Lyric & Terminal Visualizer (ketik deterministik + beat pulse) |
| `templates/KineticText.tsx` | Starter Kinetic Typography (kata muncul sinkron frame dengan penekanan kata kunci) |
| `templates/XRayScan.tsx` | Starter efek X-Ray 2D (lapisan luar/dalam + garis pemindai deterministik) |
| `templates/PixelCanvas.tsx` | Starter Pixel Art 8-bit (grid tajam + `PixelSprite` + `useSteppedFrame`) |
| `templates/ComicPanel.tsx` | Starter Comic Book (panel tinta tebal, halftone, `SpeechBubble` ber-spring) |
| `templates/PaperCutoutLayer.tsx` | Starter Paper Cutout (stop-motion `fpsStep`, bayangan kertas, goyang ber-seed) |
| `templates/Stickman.tsx` | Tokoh Stickman SVG berbasis sudut sendi |

## Bila alat atau akses tidak tersedia
- Tidak ada Node/Remotion di lingkungan ini: tulis seluruh file proyek lengkap di Step 6 lalu serahkan panduan perintah lokal di Step 7 dan Step 8.
- Layanan TTS tidak bisa diakses dari sini: siapkan naskah bersih per scene dan petunjuk singkat membuat audio, atau minta rekaman/lagu dari pengguna.
- Render 3D lambat atau gagal di mesin tanpa GPU: lihat bagian render di `references/render-spec.md` atau gunakan preset `svg-2d` melalui Auto-Pick.

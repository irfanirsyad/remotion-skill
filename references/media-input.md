# Panduan Input Media (All Media Support)

Skill ini mendukung semua jenis media dari pengguna (video referensi, video mentahan/B-roll, voice over, musik/SFX, gambar/logo, model 3D, dan font) yang dikelompokkan dalam folder terpisah agar tidak pernah tertukar antara **bahan referensi** dan **aset yang dirender**.

---

## 1. Struktur Folder Standar & Pemetaan Folder Pengguna

Saat membangun proyek Remotion, simpan media di bawah `public/media/` (agar langsung terbaca oleh `staticFile()`):

```text
public/media/
├── reference/   ← Referensi video/gambar (HANYA untuk analisa gaya, pacing, palet — TIDAK dirender)
├── raw/         ← Video mentahan, B-roll, screen recording (masuk ke timeline via RawClip.tsx)
├── vo/          ← Rekaman voice over pengguna (sumber durasi frame & transkripsi kata)
├── audio/       ← BGM, lagu ber-beat, dan SFX
├── images/      ← Foto produk, logo, watermark, screenshot UI, tekstur, SVG, GIF
├── models/      ← Model 3D (.glb/.gltf) dan HDRI (.hdr)
└── fonts/       ← Font kustom (.ttf, .otf, .woff2)
```

### Pemetaan fleksibel nama folder pengguna
Jika pengguna sudah menaruh file dengan nama folder lokal (mis. `referensi video/`, `Raw Mentahan video/`, `VO/`, `Mentahan/`, `Audio/`, `Foto/`), petakan otomatis di Step 0 ke peran yang sesuai tanpa memaksa pengguna mengganti nama folder mentahnya lebih dulu:
- `referensi*` / `ref*` / `contoh*` → peran **`reference-only`** (`public/media/reference/`)
- `raw*` / `mentahan*` / `broll*` / `footage*` / `screen*` → peran **`renderable` (`raw-video`)** (`public/media/raw/`)
- `vo*` / `voice*` / `suara*` / `narasi*` → peran **`renderable` (`vo`)** (`public/media/vo/`)
- `bgm*` / `musik*` / `music*` / `sfx*` / `audio*` → peran **`renderable` (`audio`)** (`public/media/audio/`)
- `foto*` / `gambar*` / `image*` / `logo*` / `svg*` → peran **`renderable` (`image`)** (`public/media/images/`)
- `3d*` / `model*` / `glb*` → peran **`renderable` (`model-3d`)** (`public/media/models/`)

> **Aturan Keras:** File dengan peran `reference-only` **dilarang** dimasukkan ke `<OffthreadVideo>`, `<Img>`, atau `<Audio>` pada komposisi final, kecuali pengguna secara eksplisit menyatakan punya hak pakai dan memindahkannya ke folder `raw/` atau `images/`.

---

## 2. Matriks Dukungan Format Media

| Kategori | Format Didukung Langsung di Remotion | Format Perlu Konversi Dulu (`ffmpeg` / ImageMagick) | Cara Muat di Remotion |
|---|---|---|---|
| **Video Mentahan (`raw/`)** | `.mp4` (H.264/AAC, CFR), `.webm` (VP8/VP9) | `.mov` (HEVC/ProRes), `.mkv`, `.avi`, `.ts`, video HP ber-VFR | `templates/RawClip.tsx` (`<OffthreadVideo>`) |
| **Referensi Video (`reference/`)** | `.mp4`, `.mov`, `.webm`, `.png`, `.jpg`, `.webp` | — *(hanya dianalisa, tidak dirender)* | Ekstraksi ciri ke `style-card.json` & `format-spec.json` |
| **Voice Over & Audio (`vo/`, `audio/`)** | `.mp3`, `.wav`, `.m4a` (AAC), `.ogg` | `.flac`, `.wma`, `.opus`, `.amr` (konversi ke `.wav`/`.mp3`) | `<Audio src={staticFile(...)} />` |
| **Gambar & Vektor (`images/`)** | `.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`, `.avif` | `.heic`, `.heif`, `.psd`, `.tiff` (konversi ke `.png`/`.webp`) | `<Img src={staticFile(...)} />` atau komponen SVG |
| **GIF Animasi (`images/`)** | `.gif` (via `@remotion/gif` agar sinkron `frame`) | — | `<Gif src={staticFile(...)} />` |
| **Model 3D & HDRI (`models/`)** | `.glb` (self-contained), `.hdr` (1K–2K) | `.fbx`, `.obj`, `.blend` (ekspor ke `.glb` dulu) | `templates/Model3D.tsx` (`useGLTF`) |
| **Font Kustom (`fonts/`)** | `.woff2`, `.ttf`, `.otf` | — | `@remotion/fonts` atau `@font-face` + `staticFile()` |

---

## 3. Alur Inspeksi Media di Step 0 & Step 5

1. **Scan semua folder media** yang diberikan pengguna di Step 0, lalu rangkum temuannya dalam satu tabel kecil (nama file, peran `reference-only` vs `renderable`, format, dan status kompatibilitas).
2. **Cek metadata video/audio (bila `ffprobe` tersedia):**
   ```bash
   ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,avg_frame_rate -of default=noprint_wrappers=1 "public/media/raw/video.mp4"
   ```
   - Jika `r_frame_rate` berbeda jauh dari `avg_frame_rate` (indikasi VFR dari rekaman HP) atau codec bukan H.264, sarankan normalisasi ke MP4 H.264 CFR 30 fps sebelum render final.
3. **Normalisasi opsional dengan `ffmpeg`:**
   - **Video mentahan (VFR / `.mov` / `.mkv` → MP4 H.264 CFR 30 fps):**
     ```bash
     ffmpeg -i input.mov -c:v libx264 -pix_fmt yuv420p -r 30 -crf 18 -c:a aac -b:a 192k public/media/raw/video-clean.mp4
     ```
   - **Audio non-standar (`.amr` / `.flac` / `.wma` → WAV 48 kHz):**
     ```bash
     ffmpeg -i input.m4a -ar 48000 -ac 1 public/media/vo/voiceover.wav
     ```
4. **Catat seluruh media ke `assets-manifest.json`** (`templates/assets-manifest.example.json`) dengan field `role` (`"reference-only"` atau `"renderable"`) agar Step 4–6 tahu persis file mana yang masuk timeline.

---

## 4. Cara Memakai Video Mentahan (`raw/`) di Komposisi Remotion

- Selalu gunakan **`templates/RawClip.tsx`** (membungkus `<OffthreadVideo>`), **bukan** tag `<video>` HTML atau `<Video>` standar, agar setiap frame akurat dan tidak berkedip saat render paralel.
- Untuk footage **horizontal (16:9)** di kanvas vertikal **9:16 (1080x1920)**:
  - Pilih `fit="cover"` jika subjek berada di tengah dan aman di-crop.
  - Pilih `fit="contain-blur"` jika seluruh frame harus terlihat utuh (mis. screen recording atau video presentasi) dengan latar blur yang rapi.
- Biarkan `volume={0}` (default) bila menggunakan VO terpisah dari `public/media/vo/`; naikkan `volume` (mis. `0.15`–`0.25`) hanya bila suara ambient video mentahan memang dibutuhkan.

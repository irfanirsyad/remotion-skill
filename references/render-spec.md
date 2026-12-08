# Spesifikasi Render untuk Sosial Media

## Daftar isi
1. Spesifikasi utama
2. Safe zone
3. Perintah render
4. Render 3D yang lambat atau gagal
5. Tips kualitas 3D
6. Ukuran file dan unggahan

## 1. Spesifikasi utama

| Item | Nilai default | Catatan |
|---|---|---|
| Resolusi Portrait (9:16) | **1080 x 1920** (Full HD vertikal) | Default untuk TikTok, Reels, Shorts, dan `podcast-clip`. Alternatif HD: 720 x 1280 |
| Resolusi Landscape (16:9) | **1920 x 1080** (Full HD horizontal) | Default untuk YouTube, Spotify Video, dan `podcast-full` (atau mode `both` bersama Portrait) |
| Frame rate | **30 fps** | 60 fps hanya jika pengguna meminta dan mesin kuat; platform sering mengompres ulang |
| Codec video | H.264 (`h264`) | Paling kompatibel dengan TikTok, Reels, Shorts, YouTube, Spotify |
| Pixel format | `yuv420p` | Wajib agar terputar di semua perangkat |
| CRF | 16-18 | Makin kecil makin bagus dan makin besar file; 18 aman (20-22 untuk podcast panjang) |
| Audio | AAC, 48 kHz, 192 kbps | Stereo |
| Durasi | 15-60 detik (short) / 30-90 detik (`podcast-clip`) / 3-60+ menit (`podcast-full`) | Sesuaikan dengan `format-spec.json` |

## 2. Safe zone

### A. Portrait 9:16 (`1080 x 1920`)

Antarmuka TikTok/Reels/Shorts menutupi bagian layar. Pegangan aman:

| Area | Batas aman (px) |
|---|---|
| Atas | biarkan sekitar 220 px kosong dari konten penting |
| Bawah | biarkan sekitar 420 px (caption, nama akun, tombol) |
| Kanan | biarkan sekitar 140 px (tombol suka, komentar, bagikan) |
| Kiri | sekitar 60 px |

Subtitle diletakkan di sekitar 62-72% tinggi layar (di atas area bawah). Pada Video Podcast portrait, `TopicVisualCard` diletakkan di area atas (`top ~230 px`) agar wajah pembicara dan subtitle tetap bersih.

### B. Landscape 16:9 (`1920 x 1080` — YouTube / Podcast)

| Area | Batas aman (px) |
|---|---|
| Atas | sekitar 54–70 px (tempat `PodcastTopicBar` / logo) |
| Bawah | sekitar 90–130 px (ruang scrubber/progress bar player & subtitle bawah) |
| Kiri & Kanan | sekitar 80–90 px (ruang `PodcastLowerThird` & `TopicVisualCard` samping) |

## 3. Perintah render

Draft cepat (skala setengah, kualitas rendah):

```bash
npx remotion render src/index.ts Main out/draft.mp4 --scale=0.5 --crf=28
```

Still untuk QA:

```bash
npx remotion still src/index.ts Main out/hook.png --frame=20
npx remotion still src/index.ts Main out/mid.png --frame=300
```

Final:

```bash
npx remotion render src/index.ts Main out/video.mp4 \
  --codec=h264 --crf=18 --pixel-format=yuv420p \
  --audio-codec=aac --audio-bitrate=192k
```

Final dual composition (mode `both` — Podcast Landscape 16:9 + Portrait 9:16):

```bash
npx remotion render src/index.ts PodcastLandscape out/podcast-16x9.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p
npx remotion render src/index.ts PodcastPortrait  out/podcast-9x16.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p
```

Ganti `src/index.ts` dan ID komposisi proyek sesuai `Root.tsx` (`width=1080, height=1920` untuk portrait; `width=1920, height=1080` untuk landscape; `fps=30`).

## 4. Render 3D yang lambat atau gagal

- Scene 3D dirender lewat browser headless. Di mesin tanpa GPU/driver, tambahkan opsi `--gl` sesuai dokumentasi Remotion untuk versi yang terpasang (misalnya `--gl=angle`, atau `--gl=swangle` bila hanya ada render perangkat lunak). Cek dokumentasi terbaru sebelum memastikan.
- Kurangi beban: matikan bayangan yang tidak perlu, kurangi jumlah lampu, batasi poligon, kompres tekstur secukupnya.
- Naikkan `--concurrency` secara bertahap; jika memori habis, turunkan.
- Render per bagian jika perlu (`--frames=0-299`) lalu gabungkan dengan `ffmpeg`, hanya bila terpaksa.

## 5. Tips kualitas 3D

- Pencahayaan: satu lampu utama, satu lampu isi lembut, dan lingkungan (environment) halus. Kontras jelas antara subjek dan latar.
- Aktifkan antialias; gunakan material standar/fisik dengan roughness yang masuk akal, bukan semuanya mengilap.
- Palet maksimal 3 warna + netral. Kontras teks dan latar minimal 4,5:1.
- Hindari gaya generik: neon berlebihan, gradien ungu-biru, kartu kaca di mana-mana, orbit bercahaya, kecuali memang arahan brand pengguna.
- Latar bersih (gradien lembut, noise halus) membantu subjek 3D menonjol di layar kecil.

## 6. Ukuran file dan unggahan

- Video 30-60 detik pada CRF 18 biasanya puluhan MB; bila terlalu besar, naikkan CRF ke 20-23.
- Unggah dengan file asli (bukan hasil rekam layar). Platform akan mengompres ulang; kualitas sumber yang bagus tetap membantu.
- Siapkan cover/thumbnail dari frame hook dengan teks pendek bila pengguna menginginkannya.

# Katalog Gaya Visual & Preset Remotion

Gaya Visual dipilih di awal (setelah topik) dan dikunci bersama **Preset Remotion-nya** ke dalam satu **Kartu Gaya** (`style-card.json`) untuk seluruh video. Satu video = satu Gaya Visual utama; **Pinjam Elemen Minor** dari gaya lain diperbolehkan (mis. callout *Kinetic Typography* di video *X-Ray* atau kartu produk di video *Stickman*) selama palet warna, tebal garis, dan tipografi tetap mengikuti satu Kartu Gaya.

## Daftar isi
1. Cara memilih Gaya Visual & Preset Remotion (Step 2)
2. Logika Auto-Pick (5 Sinyal Berurutan: Format → Aset → Tema → Nada → Tie-breaker)
3. Tabel Preset Remotion per Gaya
4. Katalog Gaya Visual (Grup 1: Ilustrasi & Karakter 2D, Grup 2: Teknis, Sistem & Desain Bersih, Grup 3: Teks, Tekstur & 3D)
5. Gaya Custom dari referensi pengguna
6. Aturan umum semua gaya

Sumber inspirasi: contoh gaya di satsetmotion.id (Scribble 3D, UI Website, Blueprint, Futuristik, Retro 80-an, Garis Satu, Paper Cutout) ditambah gaya populer video pendek (X-Ray, Pixel Art 8-bit, Stickman, Vektor 2D, Comic Book, Minimalis, Flat Design, Isometric, Kinetic Typography, Whiteboard, Infografis, Chat). Katalog ini terinspirasi dari prinsip visual, bukan salinan karakter atau karya siapa pun.

---

## 1. Cara memilih Gaya Visual & Preset Remotion

1. **Bila pengguna sudah menyebut gaya**: langsung cocokkan ke katalog (atau jalur Gaya Custom) dan kunci Preset Remotion-nya.
2. **Bila belum disebut**, tanyakan lewat pilihan cepat (maks 4 opsi) dengan **Auto-Pick di opsi pertama**:
   - **Opsi 1 — Pilihkan otomatis (Rekomendasi / Auto-Pick)**: jalankan matriks 4 sinyal (Bagian 2), tampilkan **1 gaya terbaik + alasan 1-2 kalimat + Preset Remotion-nya + 1 alternatif cadangan**, lalu minta **konfirmasi cepat 1 klik** (*Lanjut pakai ini* / *Pakai alternatif* / *Pilih manual*).
   - **Opsi 2 — Ilustrasi & Karakter 2D**: *Stickman, Vektor 2D, Comic Book, Pixel Art 8-bit, Whiteboard, Garis Satu*.
   - **Opsi 3 — Teknis, Sistem & Desain Bersih**: *X-Ray, Isometric, Flat Design, Minimalis, Blueprint, UI Website, Futuristik/HUD, Infografis Data*.
   - **Opsi 4 — Teks, Tekstur & 3D**: *Kinetic Typography, Paper Cutout, 3D Diorama, 3D Toy/Clay, Scribble 3D, Foto Produk 2.5D, Retro 80-an, Chat*.
3. **Kunci ke Kartu Gaya**: isi `templates/style-card.example.json` termasuk blok `selection` dan `remotion` (`packages`, `template`, `cameraComponent`, `fpsStep`), simpan sebagai `style-card.json`.
4. **Override Preset (opsional)**: pengguna tetap boleh meminta override engine (mis. *X-Ray* naik ke 3D R3F, atau *Isometric* pakai 2D SVG alih-alih 3D R3F). Catat di `renderTech` dan `remotion.packages`.
5. **Still contoh**: tunjukkan satu still contoh (frame hook) untuk disetujui sebelum membangun semua scene.

---

## 2. Logika Auto-Pick (5 Sinyal Berurutan)

Saat pengguna tidak menentukan gaya atau memilih **Pilihkan otomatis** di Step 2, evaluasi 5 sinyal berikut secara berurutan dari atas ke bawah:

### Sinyal 1 — Format Video (`format-spec.json` dari Step 1)
- `code-lyric` → langsung prioritaskan **Code-Driven Lyric / Terminal** (`code-lyric`), alternatif **Kinetic Typography** atau **Futuristik / HUD**.
- `3d-motion` → batasi kandidat utama ke gaya `r3f` / `hybrid` (**3D Diorama**, **3D Toy/Clay**, **Isometric 3D**, **Foto Produk 2.5D**, **Scribble 3D**, atau **X-Ray 3D**).
- `motion-graphic` → prioritaskan gaya 2D bersih (**Flat Design**, **Vektor 2D**, **Kinetic Typography**, **Infografis Data**, **X-Ray**, **Minimalis**, **Isometric**).
- `narrative-editing` → prioritaskan gaya bercerita cepat (**Stickman**, **Comic Book**, **Paper Cutout**, **Chat**, **Pixel Art 8-bit**).
- `podcast-editing` → prioritaskan gaya **Podcast Studio Minimalis** (`podcast-minimal`, lihat `references/podcast-editing.md`: tema *Dark Studio/Bisnis*, *Warm Santai*, *Clean Edukasi*, *Misteri*, atau *Ceria*) dengan visual tema kontekstual halus (`TopicVisualCard.tsx`) agar profesionalisme podcast tetap terjaga.
- `custom-hybrid` → kombinasikan sinyal 2–5 lalu izinkan *Pinjam Elemen Minor* sesuai kebutuhan.

### Sinyal 2 — Aset wajib pengguna
- Ada **foto produk asli** untuk dijual/dipromosikan → pilih **Foto Produk 2.5D** (alternatif: **Paper Cutout**).
- Ada **screenshot aplikasi/website asli** yang menjadi fokus demo → pilih **UI Website** (alternatif: **Isometric**).

### Sinyal 3 — Domain / Tema topik
| Tema / Domain Topik | Pilihan Utama | Alternatif |
|---|---|---|
| Anatomi, kesehatan, cara kerja mesin/organ/benda di dalam | **X-Ray** | Blueprint / Isometric |
| Game, nostalgia retro, coding santai, perbandingan level/skor | **Pixel Art 8-bit** | Comic Book / Flat Design |
| Cerita sehari-hari, humor relatable, drama singkat | **Stickman** | Comic Book / Chat |
| Edukasi populer / explainer konsep & sains umum | **Vektor 2D** | Flat Design / Whiteboard |
| Reaksi heboh, plot twist, storytelling penuh ekspresi/aksi | **Comic Book** | Stickman / Kinetic Typography |
| Budaya, sejarah, kuliner, craft, cerita hangat/personal | **Paper Cutout** | 3D Toy/Clay / Vektor 2D |
| Refleksi, filosofi, produktivitas tenang, brand premium | **Minimalis** | Garis Satu / Kinetic Typography |
| Tips cepat, listicle, perbandingan produk/fitur, bisnis modern | **Flat Design** | Infografis Data / Vektor 2D |
| Arsitektur sistem, alur bisnis, startup, kota/ekosistem | **Isometric** | Blueprint / 3D Diorama |
| Kutipan kuat, pengumuman, hook berbasis kata/angka tajam | **Kinetic Typography** | Minimalis / Flat Design |
| Rekayasa, properti, konstruksi, skema teknis presisi | **Blueprint** | X-Ray / Isometric |
| AI, data science, keamanan siber, gadget futuristik | **Futuristik / HUD** | X-Ray / Isometric |
| Data statistik, riset pasar, laporan angka resmi | **Infografis Data** | Flat Design / Isometric |
| Motivasi sinematik, metafora ruang/perjalanan | **3D Diorama** | Minimalis / Paper Cutout |

### Sinyal 4 — Jenis video & nada (tone)
- **Teknis / bedah cara kerja** → dorong ke *X-Ray*, *Blueprint*, *Isometric*, atau *Vektor 2D*.
- **Santai / lucu / menghibur** → dorong ke *Stickman*, *Comic Book*, *Pixel Art 8-bit*, atau *Chat*.
- **Tenang / reflektif / elegan** → dorong ke *Minimalis*, *Garis Satu*, atau *Paper Cutout*.
- **Cepat / punchy / promosi tegas** → dorong ke *Kinetic Typography*, *Flat Design*, atau *Foto Produk 2.5D*.

### Sinyal 5 — Tie-breaker teknis (kecepatan render & GPU)
- Jika dua kandidat sama kuat dan mesin pengguna **tanpa GPU** atau menargetkan **produksi cepat / banyak video per hari**, menangkan preset **2D (`svg-2d`)** dibanding 3D R3F (`r3f`).

### Format respons Auto-Pick ke pengguna
Selalu tampilkan ringkas dalam 3 baris + tombol konfirmasi 1 klik:
- **Pilihan otomatis:** `<Nama Gaya>` (`<renderTech>`, `<template>`)
- **Alasan:** 1-2 kalimat yang mengaitkan topik + tema/nada video.
- **Alternatif:** `<1 Gaya Alternatif>` bila ingin nuansa berbeda.

---

## 3. Tabel Preset Remotion per Gaya

Keterangan `renderTech`:
- `svg-2d`: SVG + HTML/CSS deterministik berbasis `frame` (paling cepat, tanpa GPU).
- `r3f`: React Three Fiber di `<ThreeCanvas>` (butuh `@remotion/three`, `three`, `@react-three/fiber`, `@types/three`).
- `hybrid`: `<ThreeCanvas>` + lapisan SVG/HTML di atasnya.

| styleId | Nama Gaya | renderTech | Paket Tambahan | Kamera | Template Starter | fpsStep |
|---|---|---|---|---|---|---|
| `xray` | X-Ray | `svg-2d` (opsi `r3f`) | `[]` | `Camera2D.tsx` | `templates/XRayScan.tsx` | `1` |
| `pixel-8bit` | Pixel Art 8-bit | `svg-2d` | `[]` | `Camera2D.tsx` | `templates/PixelCanvas.tsx` | `3` |
| `stickman` | Stickman | `svg-2d` | `[]` | `Camera2D.tsx` | `templates/Stickman.tsx` | `1` |
| `vektor-2d` | Vektor 2D | `svg-2d` | `[]` | `Camera2D.tsx` | *(SVG kustom + Camera2D)* | `1` |
| `comic-book` | Comic Book / Pop-art | `svg-2d` | `[]` | `Camera2D.tsx` | `templates/ComicPanel.tsx` | `1` |
| `paper-cutout` | Paper Cutout / Kolase Kertas | `svg-2d` | `[]` | `Camera2D.tsx` | `templates/PaperCutoutLayer.tsx` | `3` |
| `minimalis` | Minimalis | `svg-2d` | `[]` | `Camera2D.tsx` | *(SVG/div bersih + Camera2D)* | `1` |
| `flat-design` | Flat Design | `svg-2d` | `[]` | `Camera2D.tsx` | *(SVG geometris + Camera2D)* | `1` |
| `isometric` | Isometric | `svg-2d` atau `r3f` | `[]` atau paket R3F | `Camera2D.tsx` / `CameraRig.tsx` | *(Ortho R3F atau SVG isometrik)* | `1` |
| `kinetic-typography` | Kinetic Typography | `svg-2d` | `[]` | `Camera2D.tsx` | `templates/KineticText.tsx` | `1` |
| `code-lyric` | Code-Driven Lyric / Terminal | `svg-2d` | `[]` | `Camera2D.tsx` | `templates/CodeLyric.tsx` | `1` |
| `podcast-minimal` | Podcast Studio Minimalis | `svg-2d` | `[]` | `Camera2D.tsx` | `templates/PodcastLayout.tsx` + `templates/TopicVisualCard.tsx` | `1` |
| `whiteboard` | Whiteboard | `svg-2d` | `["@remotion/paths"]` | `Camera2D.tsx` | *(SVG stroke-dashoffset)* | `1` |
| `garis-satu` | Garis Satu (Single Line) | `svg-2d` | `["@remotion/paths"]` | `Camera2D.tsx` | *(SVG path tunggal)* | `1` |
| `blueprint` | Blueprint | `svg-2d` | `["@remotion/paths"]` | `Camera2D.tsx` | *(SVG grid + anotasi)* | `1` |
| `ui-website` | UI Website / Mockup Produk | `svg-2d` (opsi `r3f`) | `[]` | `Camera2D.tsx` | *(Screenshot asli + kursor)* | `1` |
| `futuristik-hud` | Futuristik / HUD | `svg-2d` (opsi `r3f`) | `[]` | `Camera2D.tsx` | *(SVG garis tipis + data)* | `1` |
| `infografis-data` | Infografis Data | `svg-2d` | `[]` | `Camera2D.tsx` | *(Grafik SVG/angka tumbuh)* | `1` |
| `chat` | Chat / Percakapan | `svg-2d` | `[]` | `Camera2D.tsx` | *(Gelembung spring)* | `1` |
| `retro-80s` | Retro 80-an | `svg-2d` atau `r3f` | `[]` atau paket R3F | `Camera2D.tsx` / `CameraRig.tsx` | *(Grid perspektif + senja)* | `1` |
| `3d-diorama` | 3D Diorama (low-poly) | `r3f` | paket R3F | `CameraRig.tsx` | *(ThreeCanvas + CameraRig)* | `1` |
| `3d-toy-clay` | 3D Toy / Clay | `r3f` | paket R3F | `CameraRig.tsx` | *(ThreeCanvas + material matte)* | `1` |
| `scribble-3d` | Scribble 3D | `hybrid` | paket R3F + `@remotion/paths` | `CameraRig.tsx` | *(ThreeCanvas + overlay SVG)* | `1` |
| `foto-produk-25d` | Foto Produk 2.5D | `svg-2d` atau `r3f` | `[]` atau paket R3F | `Camera2D.tsx` / `CameraRig.tsx` | *(Parallax foto produk asli)* | `1` |

*Paket R3F standar:* `["@remotion/three", "three", "@react-three/fiber", "@react-three/drei", "@types/three"]` (`@react-three/drei` dipakai oleh `templates/Model3D.tsx` untuk memuat model 3D `.glb` HD).

---

## 4. Katalog Gaya Visual

### Grup 1: Ilustrasi & Karakter 2D

**1A. Stickman (`stickman`)**
- Ciri: tokoh garis sederhana (kepala bulat, badan garis), ekspresif lewat pose dan gerak; latar polos atau bergaris tipis.
- Preset Remotion: `svg-2d`, memakai `templates/Stickman.tsx` (pose berbasis sudut sendi) dan `Camera2D.tsx`.
- Batas dengan Vektor 2D: Stickman khusus tokoh garis minimalis tanpa bidang warna tubuh penuh.
- Cocok: cerita, humor ringan, tips sehari-hari. Hindari: tokoh terlalu kecil (<35% tinggi layar saat berbicara).

**1B. Vektor 2D (`vektor-2d`)**
- Ciri: ilustrasi vektor ber-fill lengkap (karakter, objek, latar bertingkat) dengan bentuk geometris rapi dan shading datar/halus ala video explainer modern.
- Preset Remotion: `svg-2d`, komponen SVG modular dengan bagian yang digerakkan `spring()` / `interpolate()`, kamera `Camera2D.tsx`.
- Batas dengan Stickman: memiliki siluet, warna fill, pakaian/detail objek, dan lapisan latar penuh.
- Cocok: edukasi sains, storytelling modern, explainer produk/konsep. Hindari: detail garis tipis berlebihan yang pecah di layar ponsel.

**1C. Comic Book / Pop-art (`comic-book`)**
- Ciri: panel bergaris tinta hitam tebal, bayangan keras (*hard shadow*), pola halftone, balon kata tegas, efek suara teks ("POW!", "BOOM!") yang hemat.
- Preset Remotion: `svg-2d`, memakai `templates/ComicPanel.tsx` (`ComicPanel`, `SpeechBubble`) + `Camera2D.tsx` untuk loncat antar panel.
- Cocok: plot twist, humor, reaksi, promo ceria. Hindari: teks dalam balon kata terlalu kecil atau bertabrakan dengan subtitle.

**1D. Pixel Art 8-bit (`pixel-8bit`)**
- Ciri: estetika game retro 8-bit, grid piksel tajam (`image-rendering: pixelated`), palet terbatas 8-16 warna, animasi patah-patah khas retro, scanline tipis opsional.
- Preset Remotion: `svg-2d`, memakai `templates/PixelCanvas.tsx` (`PixelCanvas`, `PixelSprite`, `useSteppedFrame`) dengan `fpsStep: 3` (10 fps pada komposisi 30 fps) dan `shapeRendering="crispEdges"`.
- Cocok: gaming, coding santai, nostalgia, perbandingan level/skor. Hindari: mencampur font tipis anti-aliased dengan sprite piksel kasar, atau mengaktifkan blur.

**1E. Whiteboard / Gambar Tangan (`whiteboard`)**
- Ciri: garis digambar bertahap seperti ditulis tangan di papan putih atau kertas.
- Preset Remotion: `svg-2d` + `@remotion/paths`, SVG path dengan `stroke-dasharray` / `stroke-dashoffset` dari `frame`.
- Cocok: edukasi, penjelasan konsep bertahap. Hindari: menggambar terlalu lambat (maks 1,5-2,5 detik per objek).

**1F. Garis Satu / Single Line (`garis-satu`)**
- Ciri: satu garis tanpa putus membentuk objek lalu mengalir menjadi objek berikutnya.
- Preset Remotion: `svg-2d` + `@remotion/paths`, satu SVG path dengan animasi offset atau morph sederhana.
- Cocok: motivasi, renungan, brand elegan. Hindari: garis terlalu tipis (minimal 6 px pada lebar 1080).

---

### Grup 2: Teknis, Sistem & Desain Bersih

**2A. X-Ray (`xray`)**
- Ciri: memperlihatkan struktur internal/tersembunyi di balik permukaan (anatomi, mesin, kabel, lapisan sistem) dengan efek tembus pandang biru/cyan gelap, garis kontur terang, dan sapuan *scan-line*.
- Preset Remotion: default `svg-2d` memakai `templates/XRayScan.tsx` (`outer` + `inner` dengan `clipPath` dan garis pemindai deterministik) + `Camera2D.tsx`. Opsi override: `r3f` (material transparan/wireframe + rim light) bila tema wajib rotasi 3D.
- Cocok: sains, kesehatan, otomotif, teknologi, bedah cara kerja benda/sistem. Hindari: efek glow berlebihan sampai detail internal tidak terbaca.

**2B. Isometric (`isometric`)**
- Ciri: pandangan tiga perempat sejajar tanpa distorsi perspektif, bersih dan terstruktur.
- Preset Remotion: `svg-2d` (transform isometrik + `Camera2D.tsx`) untuk render cepat, atau `r3f` dengan kamera ortografik sudut tetap (~35° elevasi, 45° azimut) bila butuh animasi objek 3D.
- Kamera: geser dan zoom saja, tanpa orbit liar. Cocok: arsitektur sistem, bisnis, teknologi, edukasi. Hindari: mencampur perspektif biasa dengan isometrik.

**2C. Flat Design (`flat-design`)**
- Ciri: bentuk geometris datar tanpa tekstur/bayangan rumit, palet cerah dan kontras (3-4 warna utama), ikon tegas, transisi *snappy* dan ritmis.
- Preset Remotion: `svg-2d`, komponen SVG geometris dengan `spring({ damping: 14, stiffness: 210 })` + `Camera2D.tsx`.
- Batas dengan Minimalis: Flat Design memakai warna lebih kaya dan komposisi elemen/ikon lebih penuh serta gerak energik; Minimalis jauh lebih sepi dan tenang.
- Cocok: tips cepat, listicle, edukasi bisnis, promo modern. Hindari: terlalu banyak ikon kecil bersamaan dalam satu scene.

**2D. Minimalis (`minimalis`)**
- Ciri: ruang negatif dominan (≥60% kanvas kosong), maksimal 1-2 warna aksen di atas latar netral bersih, satu subjek fokus per scene, gerak lambat dan berwibawa.
- Preset Remotion: `svg-2d`, bentuk geometris sangat bersih, `spring({ damping: 24, stiffness: 110 })` atau `Easing.bezier(0.25, 0.1, 0.25, 1)`, `Camera2D.tsx` dengan zoom sangat halus.
- Batas dengan Flat Design: Minimalis menahan diri — lebih sedikit warna, lebih banyak ruang kosong, tempo lebih pelan.
- Cocok: refleksi, filosofi, produktivitas, brand premium. Hindari: menambahkan ornamen, bayangan ramai, atau stiker yang merusak ruang kosong.

**2E. Blueprint (`blueprint`)**
- Ciri: latar biru tua bergaris grid, gambar teknik putih, anotasi ukuran dan panah presisi.
- Preset Remotion: `svg-2d` + `@remotion/paths`; garis digambar bertahap, label muncul dengan spring.
- Cocok: edukasi teknis, rekayasa, properti. Hindari: terlalu banyak anotasi sekaligus.

**2F. UI Website / Mockup Produk (`ui-website`)**
- Ciri: tampilan aplikasi atau situs dalam bingkai perangkat, kursor bergerak, klik, scroll, kartu data.
- Preset Remotion: `svg-2d` (atau `r3f` perangkat 3D). **Wajib memakai tangkapan layar atau komponen UI asli dari pengguna.**
- Cocok: teknologi, SaaS, produk digital. Hindari: teks UI terlalu kecil; perbesar area yang dibahas.

**2G. Futuristik / HUD (`futuristik-hud`)**
- Ciri: elemen antarmuka berteknologi tinggi, garis tipis, panel transparan, data melayang dengan satu warna aksen terukur.
- Preset Remotion: `svg-2d` (opsi `r3f`), parallax tipis.
- Cocok: AI, data, teknologi masa depan. Hindari: gradien ungu-biru generik berlebihan.

**2H. Infografis Data (`infografis-data`)**
- Ciri: grafik batang/garis/donat yang tumbuh, angka berhitung (*counter*), perbandingan visual berbasis data resmi.
- Preset Remotion: `svg-2d` (atau batang 3D di `r3f`). Data wajib dari pengguna atau sumber resmi; tampilkan sumbernya bila ada.
- Cocok: laporan, riset, edukasi berbasis angka. Hindari: lebih dari satu grafik utama per scene.

**2I. Code-Driven Lyric / Terminal (`code-lyric`)**
- Ciri: jendela editor kode atau terminal gelap dengan nomor baris, pewarnaan sintaks, ketikan teks bertahap per lirik/baris, kursor berkedip, dan denyut border mengikuti beat (BPM).
- Preset Remotion: `svg-2d`, memakai `templates/CodeLyric.tsx` + `Camera2D.tsx`.
- Cocok: format `code-lyric`, video lirik musik, konten developer/coding, kutipan puitis bernuansa tech. Hindari: baris terlalu panjang melebihi lebar layar vertikal 1080 px.

---

### Grup 3: Teks, Tekstur & 3D

**3A. Kinetic Typography (`kinetic-typography`)**
- Ciri: kata-kata menjadi visual utama — muncul dinamis, kontras ukuran dan warna pada kata kunci, mengikuti irama VO.
- Preset Remotion: `svg-2d`, memakai `templates/KineticText.tsx` yang disinkronkan ke waktu kata (`vo-subtitle.md`) + `Camera2D.tsx`.
- Cocok: kutipan, motivasi, pengumuman, hook tajam. Hindari: layar penuh teks tanpa jeda atau mengulang kalimat VO yang sama dua kali dengan subtitle bawah.

**3B. Paper Cutout / Kolase Kertas (`paper-cutout`)**
- Ciri: elemen seperti kertas yang digunting dan ditempel, tepi kertas/stiker putih, bayangan kertas bertingkat, tekstur serat, gerak stop-motion sedikit patah-patah.
- Preset Remotion: `svg-2d`, memakai `templates/PaperCutoutLayer.tsx` dengan `fpsStep: 3`, goyang mikro berbasis `random(seed)`, dan `Camera2D.tsx`.
- Cocok: motivasi, promo UMKM, budaya, cerita hangat. Hindari: tekstur ramai tepat di belakang subtitle.

**3C. 3D Diorama / Low-poly (`3d-diorama`)**
- Ciri: dunia miniatur bergeometri sederhana, bayangan lembut, warna datar yang rapi.
- Preset Remotion: `r3f` (`<ThreeCanvas>` + `CameraRig.tsx`, FOV 35-45), satu lampu utama + lampu isi + lingkungan halus.
- Cocok: motivasi sinematik, edukasi, teknologi. Hindari: terlalu banyak objek kecil di layar vertikal.

**3D. 3D Toy / Clay (`3d-toy-clay`)**
- Ciri: bentuk membulat, permukaan lembut seperti tanah liat/mainan, warna pastel hangat, roughness tinggi.
- Preset Remotion: `r3f` (`<ThreeCanvas>` + `CameraRig.tsx`), sedikit *squash-and-stretch* pada spring.
- Cocok: promo ramah, UMKM, edukasi ringan. Hindari: tekstur plastik mengilap berlebihan.

**3E. Scribble 3D (`scribble-3d`)**
- Ciri: objek 3D bersih dengan garis dan coretan tangan di atasnya (panah, lingkaran, tanda seru).
- Preset Remotion: `hybrid` (`<ThreeCanvas>` + lapisan SVG `stroke-dashoffset` dengan `@remotion/paths`).
- Cocok: edukasi, tips modern. Hindari: coretan menutupi subjek utama.

**3F. Foto Produk 2.5D (`foto-produk-25d`)**
- Ciri: foto produk asli dipotong, diberi kedalaman berlapis, bayangan, gerak parallax/putar halus di atas latar brand.
- Preset Remotion: `svg-2d` berlapis dengan parallax (atau `r3f` plane bertekstur). Foto wajib asli dari pengguna.
- Cocok: promo UMKM dan e-commerce. Hindari: foto buram atau latar foto yang belum bersih.

**3G. Retro 80-an (`retro-80s`)**
- Ciri: grid perspektif bergerak, matahari/gradien senja, tipografi tebal bergaya retro.
- Preset Remotion: `svg-2d` atau `r3f` ringan (grid bergerak dari `frame`).
- Cocok: hiburan, musik, nostalgia. Hindari: kontras teks rendah di atas gradien terang.

**3H. Chat / Percakapan (`chat`)**
- Ciri: gelembung percakapan generik yang muncul satu per satu dengan indikator mengetik.
- Preset Remotion: `svg-2d`, gelembung spring + scroll vertikal halus. Jangan menyalin logo/UI merek persis tanpa izin.
- Cocok: dialog, cerita, humor. Hindari: teks gelembung terlalu kecil.

---

## 5. Gaya Custom dari referensi pengguna

Jika pengguna mendeskripsikan atau mengirim contoh gaya di luar katalog:
1. Ekstrak ciri: palet (3 warna + netral), tebal/jenis garis, tekstur, karakter gerak (halus, memantul, stop-motion), kamera, tipografi, elemen khas, dan `renderTech` + `fpsStep` yang paling tepat.
2. Isi `templates/style-card.example.json` (termasuk blok `remotion` dan `selection.mode = "manual"`) lalu simpan sebagai `style-card.json`.
3. Tunjukkan satu still contoh. Setelah disetujui, gaya tersebut bisa dipakai ulang di video berikutnya.
4. Jangan menyalin karakter, logo, atau aset berhak cipta dari referensi; tiru prinsip visualnya saja.

---

## 6. Aturan umum semua gaya

- Satu Kartu Gaya per video; palet, tebal garis, dan tipografi konsisten dari awal hingga akhir.
- **Pinjam Elemen Minor** diperbolehkan (mis. callout tipografi atau kartu data kecil) selama tidak memecah palet & tipografi Kartu Gaya.
- Semua gaya 2D maupun 3D wajib deterministik: dilarang CSS transition/animation, `Date.now()`, `useFrame`, dan `Math.random()` tanpa seed; gunakan `frame`, `fps`, `spring()`, `interpolate()`, dan `random('seed')`.
- Subtitle dan safe zone mengikuti `vo-subtitle.md` dan `render-spec.md` untuk semua gaya.
- Gaya 2D (`svg-2d`) render jauh lebih cepat daripada 3D (`r3f`); utamakan 2D bila target produksi cepat atau mesin tanpa GPU.

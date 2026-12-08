# Kamera dan Animasi yang Smooth

## Daftar isi
1. Aturan emas
2. Resep easing dan spring
3. Kamera 3D
4. Resep gerak kamera
5. Animasi objek
6. Transisi antar scene
7. Kamera dan animasi untuk gaya 2D
8. Penyebab gerak patah-patah

## 1. Aturan emas

- Semua gerak = fungsi dari `useCurrentFrame()` dan `fps`. Tidak ada state waktu lain.
- Gerak punya awal-lembut dan akhir-lembut. Linear hanya untuk rotasi konstan (putar terus) dan loop.
- Satu gerakan dominan per momen: jangan menggerakkan kamera, objek, dan teks dengan intensitas sama secara bersamaan.
- Selesai bergerak, **tahan** (hold) 8-15 frame agar mata sempat membaca sebelum gerakan berikutnya.
- Kamera menuju aksi: buka dekat pada hal yang terjadi, mundur untuk memperlihatkan konteks, lalu masuk ke payoff.

## 2. Resep easing dan spring

Easing (dengan `interpolate` + `Easing.bezier`):

| Nama | Nilai | Dipakai untuk |
|---|---|---|
| Halus masuk-keluar | `Easing.bezier(0.45, 0, 0.15, 1)` | Perpindahan kamera utama |
| Keluar lembut | `Easing.bezier(0.16, 1, 0.3, 1)` | Objek/teks muncul lalu mengendap |
| Masuk lembut | `Easing.bezier(0.7, 0, 0.84, 0)` | Objek pergi / keluar layar |

Selalu clamp: `{ extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }`.

Spring (`spring({ frame, fps, config })`):

| Karakter | `damping` | `stiffness` | `mass` |
|---|---|---|---|
| Halus tanpa pantul (default) | 200 | 100 | 1 |
| Muncul sedikit memantul | 14-18 | 150-180 | 1 |
| Berat, elegan | 30 | 60 | 1.5 |

Untuk memulai spring terlambat, kurangi frame: `spring({ frame: frame - delay, fps })`. Atur durasi dengan `durationInFrames` bila perlu.

## 3. Kamera 3D

- Jangan memakai `useFrame`. Atur posisi dan arah pandang kamera di dalam komponen yang membaca `useCurrentFrame()`, lalu panggil `camera.position.set(...)`, `camera.lookAt(...)`, dan `camera.updateProjectionMatrix()`.
- Gunakan `templates/CameraRig.tsx`: daftar keyframe (frame, posisi, titik pandang, fov) dengan dua mode: `settle` (berhenti halus di tiap keyframe) dan `flow` (melengkung kontinu melewati keyframe, tanpa berhenti).
- FOV 35-50 untuk tampilan sinematik; FOV lebar (>60) mudah terlihat murahan dan memicu distorsi di tepi layar vertikal.
- Titik pandang (`look`) sebaiknya sedikit bergerak mengikuti subjek, bukan terkunci di tengah dunia.
- Tambahkan "napas" kecil saat tahan: gerakan 0,5-1% posisi dengan sinus lambat dari `frame` agar tidak terasa beku.

## 4. Resep gerak kamera

| Nama | Kapan | Cara |
|---|---|---|
| Push-in | Hook, momen penting | Maju 10-25% jarak, mode `settle`, 45-75 frame |
| Pull-back reveal | Menunjukkan sistem/konteks | Mundur sambil FOV naik sedikit |
| Orbit pelan | Objek produk | Memutar 20-40 derajat di sekitar objek, mode `flow` |
| Whip-pan | Pindah antar scene cepat | 8-12 frame, easing masuk-keluar tajam, tambah motion blur dan SFX whoosh |
| Dolly sambil menyamping | Daftar/langkah berurutan | Kamera menggeser sejajar deretan objek |
| Tilt ke atas | Payoff, hasil | Naik perlahan sambil objek naik di arah sama |

Untuk motion blur gunakan paket `@remotion/motion-blur` (mis. `CameraMotionBlur`) hanya pada gerak cepat; di gerak lambat tidak diperlukan dan menambah waktu render.

## 5. Animasi objek

- Muncul: scale 0.85 -> 1 + opacity 0 -> 1 + naik sedikit (translateY), dengan spring halus. Hindari muncul tiba-tiba.
- Stagger: beda 3-6 frame antar objek dalam satu kelompok, tidak semuanya serempak.
- Putar produk: rotasi Y dari `frame` dengan kecepatan konstan lambat, ditambah ease-in di awal.
- Angka berhitung: `interpolate` dari 0 ke target dengan `Easing.bezier(0.16, 1, 0.3, 1)`, tampilkan bilangan bulat; target harus angka asli dari pengguna.
- Prinsip animasi (antisipasi, follow-through, ease in/ease out, staging) berlaku untuk kode: objek bergerak berat, melewati tujuan sedikit lalu mengendap bila karakternya elastis.

## 6. Transisi antar scene

Pilih satu gaya transisi per video agar konsisten:
- **Match-cut gerak:** akhir scene A dan awal scene B punya arah gerak yang sama.
- **Whip-pan:** untuk video cepat.
- **Dorong-lewat objek:** kamera menembus objek besar menuju scene berikutnya.
- **Fade lembut 6-10 frame:** untuk video tenang (motivasi/renungan).
Hindari transisi bergaya berbeda tiap scene.

## 7. Kamera dan animasi untuk gaya 2D

Untuk Stickman, whiteboard, kolase kertas, dan gaya SVG lainnya, "kamera" adalah pembungkus yang menggeser, memperbesar, dan memutar sedikit seluruh scene.

- Pakai `templates/Camera2D.tsx` (keyframe: titik pusat x/y, scale, rotate). Mode gerak sama seperti 3D: ease masuk-keluar lalu tahan 8-15 frame.
- Zoom ke tokoh atau properti saat poin penting (scale 1,4-1,9), kembali lebar saat konteks.
- Parallax tipis: lapisan latar bergerak 3-6% lebih lambat daripada lapisan depan.
- Gerak tokoh Stickman: antisipasi kecil sebelum aksi (condong ke belakang sedikit), lalu aksi, lalu mengendap. Pakai `mixPose` untuk transisi antar pose, bukan lompat.
- Stop-motion (kolase kertas): bulatkan frame ke kelipatan 2-3 untuk elemen tertentu agar terasa "per bingkai", jangan seluruh layar.
- Menggambar garis (whiteboard/garis satu): `stroke-dashoffset` dari `frame` dengan easing keluar lembut.
- Larangan sama: tanpa CSS transition/animation, tanpa `Math.random()` tanpa seed.

## 8. Penyebab gerak patah-patah

| Gejala | Penyebab umum | Perbaikan |
|---|---|---|
| Kedip atau lompat saat render | `Math.random()` / `Date.now()` / `useFrame` | Ganti dengan fungsi dari `frame`, `random('seed')` |
| Kamera "berhenti" tiba-tiba | Keyframe terlalu rapat dengan mode `settle` | Kurangi keyframe, atau pakai mode `flow` |
| Gerak terasa kaku | Interpolasi linear | Ganti ke easing/spring |
| Tepi bergerigi | Antialias mati, geometri terlalu kasar | Aktifkan antialias, naikkan segmen geometri |
| Tekstur buram saat dekat | Resolusi tekstur rendah | Pakai tekstur >= 2048 px untuk objek yang didekati kamera |
| Tidak sinkron dengan VO | Durasi scene ditebak | Hitung dari durasi audio |

# VO, Subtitle, Musik, dan Efek Suara

## Daftar isi
1. Dua jalur suara
2. Timing per kata
3. Durasi scene dari audio
4. Subtitle
5. Musik dan SFX
6. Cek kualitas audio

## 1. Dua jalur suara

### A. Suara AI (TTS)
- Tulis naskah bersih untuk dibaca: ejaan angka dan singkatan yang ingin dibaca spesifik ("dua puluh lima ribu rupiah", bukan "Rp25.000"), tanda koma untuk jeda napas, tanda titik untuk jeda panjang.
- Pilih suara berbahasa Indonesia yang natural dan konsisten satu video penuh. Layanan yang umum dipakai: Google AI Studio (TTS Gemini, ada kuota gratis) atau layanan TTS lain yang tersedia bagi pengguna. Cek dulu apa yang bisa diakses; jangan mengarang nama endpoint atau suara.
- Hasilkan per scene (lebih mudah diperbaiki) lalu sambung, atau satu file utuh lalu potong. Simpan di `public/audio/`.
- Dengar ulang: salah baca nama merek atau angka adalah masalah paling sering. Perbaiki lewat ejaan fonetik di naskah TTS, bukan di subtitle.

### B. Rekaman sendiri
- Terima file apa pun (mp3/wav/m4a). Konversi ke wav 44,1 atau 48 kHz untuk pemrosesan, keluaran akhir AAC.
- Pangkas senyap di awal/akhir, normalkan volume (sekitar -16 LUFS untuk suara bicara), kurangi dengung bila perlu dengan `ffmpeg` (filter `highpass`, `afftdn`, `loudnorm`).
- Naskah rekaman bisa berbeda dari naskah tertulis; transkripsi menjadi acuan subtitle.

Pengguna boleh mencampur: sebagian scene AI, sebagian rekaman. Samakan loudness antar potongan.

## 2. Timing per kata

Subtitle ber-highlight butuh waktu mulai-selesai tiap kata.

- Cara resmi di ekosistem Remotion: `@remotion/install-whisper-cpp` untuk transkripsi lokal dan `@remotion/captions` untuk format caption. Hasilnya waktu per kata dalam milidetik.
- Simpan dalam bentuk:

```json
[{ "text": "Disiplin", "startMs": 120, "endMs": 560, "key": true }]
```

`key: true` menandai kata kunci yang di-highlight warna aksen (1-2 kata per kalimat, bukan semua).
- Jika transkripsi tidak bisa dijalankan: bagi durasi audio proporsional dengan jumlah huruf per kata sebagai perkiraan, dan beri tahu pengguna bahwa sinkronisasi hanya perkiraan.

## 3. Durasi scene dari audio

Jangan menebak. Ukur durasi audio, lalu atur `durationInFrames`.

- Di Remotion, gunakan `calculateMetadata` pada `<Composition>` untuk menghitung durasi total dari file audio (mis. dengan utilitas durasi audio dari paket media Remotion yang terpasang di proyek; cek dokumentasi versi proyek untuk nama fungsi pastinya).
- Tambahkan jeda kecil (sekitar 6-12 frame) di antara scene supaya napas VO tidak terpotong.
- Frame = detik x fps. Pada 30 fps, 3,2 detik = 96 frame.

## 4. Subtitle

- Maksimal 2 baris, 3-5 kata per tampilan, bergulir mengikuti ucapan.
- Kata yang sedang diucapkan sedikit membesar (pop spring halus) atau berubah warna; kata kunci memakai warna aksen.
- Font tebal sans-serif, ukuran 64-84 px untuk 1080 lebar, kontras tinggi (teks terang + outline atau bayangan lembut, bukan glow). Wajib terbaca di atas visual 3D yang sibuk: beri backing tipis atau stroke bila perlu.
- Posisi di **safe zone**: lihat `render-spec.md`. Umumnya di sepertiga bawah-tengah, di atas area tombol platform.
- Template: `templates/SubtitleHighlight.tsx`.

## 5. Musik dan SFX

- Musik latar tanpa lirik; hanya pakai musik yang pengguna miliki hak/lisensinya atau yang berlisensi bebas royalti. Jangan membawa lagu populer.
- Volume musik sekitar 10-15% di bawah VO; turunkan lagi (ducking) selama VO bicara.
- SFX hemat dan tepat waktu: whoosh pada perpindahan kamera cepat, pop saat objek muncul, ding pada angka/hasil, riser kecil sebelum payoff. Jangan menumpuk SFX di setiap scene.
- Fade in 0,3 dtk di awal dan fade out 0,5-1 dtk di akhir musik.
- Pasang audio dengan `<Audio src={staticFile('audio/...')} />` di dalam `<Sequence from={...}>` yang sesuai.

## 6. Cek kualitas audio

- Tidak ada klik/pop di sambungan.
- Tidak ada kata terpotong di akhir scene.
- Peak tidak clipping; VO terdengar jelas di speaker ponsel.
- Subtitle tidak mendahului atau tertinggal lebih dari sekitar 150 ms.

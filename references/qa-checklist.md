# Daftar Periksa QA

Jalankan sebelum menunjukkan preview, dan ulangi sebelum render final. Perbaiki sendiri temuan yang jelas; laporkan ke pengguna hanya yang butuh keputusan.

## A. Isi dan naskah
- [ ] Hook jelas dalam 3 detik pertama.
- [ ] Satu pesan inti; satu CTA.
- [ ] Jumlah kata sesuai durasi (lihat `naskah.md`).
- [ ] Tidak ada klaim, angka, harga, testimoni, atau dalil yang tidak diberikan pengguna.
- [ ] Tidak ada frasa klise AI.

## B. Suara dan subtitle
- [ ] VO jelas, tidak ada kata terpotong, nama dan angka terbaca benar.
- [ ] Subtitle sinkron (selisih < sekitar 150 ms), maksimal 2 baris, 3-5 kata.
- [ ] Kata kunci di-highlight secukupnya (1-2 per kalimat).
- [ ] Musik tidak menutupi VO; SFX hemat dan tepat.

## C. Gerak
- [ ] Tidak ada gerak linear untuk kamera atau objek (kecuali putar konstan).
- [ ] Setiap perpindahan kamera selesai dengan tahan 8-15 frame.
- [ ] Satu gaya transisi konsisten.
- [ ] Tidak ada kedip, lompat, atau jitter (cek dua kali render still di frame yang sama; hasil harus identik).
- [ ] Tidak memakai `Date.now`, `useFrame`, `Math.random` tanpa seed.

## D. Visual
- [ ] Resolusi komposisi 1080x1920, 30 fps.
- [ ] Konten penting berada di safe zone.
- [ ] Teks terbaca di layar kecil (tinggi huruf subtitle >= sekitar 64 px).
- [ ] Palet konsisten dengan brand; kontras teks cukup.
- [ ] Tidak ada tepi bergerigi, tekstur buram, atau objek terpotong di tepi.
- [ ] Logo/foto asli, bukan tiruan atau placeholder.

## D2. Konsistensi gaya
- [ ] Semua scene mengikuti kartu gaya (palet, tebal garis, tekstur, karakter gerak).
- [ ] Still contoh gaya sudah disetujui pengguna.
- [ ] Tidak ada elemen dari gaya lain yang mengganggu (kecuali sengaja dipinjam).
- [ ] Tokoh/objek utama cukup besar dan terbaca di layar vertikal.
- [ ] Tidak ada karakter, logo, atau aset berhak cipta yang disalin dari video referensi.

## E. Teknis
- [ ] Still hook, tengah, dan akhir sudah diperiksa.
- [ ] Draft berjalan tanpa error di konsol.
- [ ] Final: H.264, yuv420p, AAC, durasi sama dengan audio.
- [ ] Durasi akhir menyisakan tahan bersih 0,5-1 detik di penutup.

## F. Gerbang serah-terima
Serahkan hanya jika semua butir A-E lolos. Sertakan: MP4, caption siap-posting, hashtag, dan daftar asumsi. Jika ada butir yang tidak bisa diperiksa (mis. tanpa ponsel untuk uji safe zone), katakan terus terang.

# Riset Topik Tren & Pencarian Aset HD

Panduan untuk dua tahap opsional/pendukung di skill ini:
1. **Riset Topik Tren** — membantu pengguna menemukan topik yang sedang ramai sesuai niche dan platform sebelum masuk ke pemilihan gaya & hook.
2. **Pencarian & Integrasi Aset HD** — menemukan, mengunduh, dan menstandarkan aset 3D (`.glb`), tekstur PBR/HDRI, vektor 2D/SVG, serta audio (SFX/BGM) yang legal dan aman dirender di Remotion.

---

## 1. Protokol Riset Topik Tren

Jalankan tahap ini di **Step 0 (Intake)** bila pengguna belum punya topik, meminta ide yang sedang viral, atau ingin memvalidasi sudut pandang terbaru.

### Cara riset yang benar
1. **Tentukan niche & target audiens** (mis. edukasi sains, teknologi/AI, finansial, kesehatan, UMKM/kuliner, motivasi, gaming).
2. **Gunakan pencarian web berjangka waktu terbaru** (sertakan bulan/tahun saat ini, platform target seperti TikTok/Reels/Shorts, dan kata kunci tren di Indonesia atau global).
3. **Verifikasi fakta & sumber.** Patuhi prinsip jujur: jangan mengarang angka, studi, atau tren yang tidak ada buktinya. Catat sumber/tautan utamanya.
4. **Ubah tren jadi sudut pandang orisinal** (angle eksplainer, perbandingan, mitos vs fakta, atau "cara kerja di balik layar") — jangan menyalin naskah kreator lain.

### Format output ke pengguna (3–5 opsi)
Sajikan dalam tabel ringkas lalu tanyakan opsi mana yang dipilih:

| # | Topik Tren | Kenapa Sedang Ramai (+ Sumber) | Sudut Hook (2 detik) | Rekomendasi Gaya |
|---|---|---|---|---|
| 1 | ... | Alasan singkat + nama sumber/berita terbaru | Kalimat pembuka tajam | Mis. X-Ray / Isometric |

Setelah pengguna memilih 1 topik, lanjut ke **Step 1 (Pilih Format / Kategori Video)** lalu **Step 2 (Pilih Gaya Visual & Preset Remotion)**.

---

## 2. Protokol Pencarian & Unduh Aset HD

Jalankan tahap ini di **Step 5 (Kurasi Aset HD, Audio, Voice Over & Timing)** setelah **Step 4 (Naskah / Lirik / Timeline per Scene)** disetujui dan sebelum **Step 6 (Generate Code Remotion Lengkap)**.

### Aturan Lisensi (Wajib)
- **Prioritas 1 — CC0 / Public Domain / Bebas Royalti Komersial tanpa atribusi** (paling aman untuk konten sosmed & monetisasi).
- **Prioritas 2 — CC-BY** (boleh dipakai komersial asal mencantumkan kredit pembuat di deskripsi video dan di `assets-manifest.json`).
- **Dilarang:** mengambil model/foto/musik berhak cipta tanpa izin, aset watermark, atau men-scrape situs yang melarang unduhan otomatis.

### Daftar Sumber Aset HD Rekomendasi

| Jenis Aset | Sumber Prioritas (CC0 / Ramah Komersial) | Format Target | Catatan Unduh |
|---|---|---|---|
| **Model 3D HD** | **Poly Haven** (CC0), **Poly Pizza** (CC0/CC-BY), **Kenney.nl** (CC0), **Quaternius** (CC0), **Sketchfab** (filter *Downloadable + CC0/CC-BY*) | `.glb` (self-contained) | Poly Haven/Poly Pizza/Kenney/Quaternius umumnya punya tautan langsung; Sketchfab perlu login pengguna (berikan link langsung). |
| **Tekstur PBR & HDRI** | **Poly Haven** (CC0), **ambientCG** (CC0) | `.jpg`/`.png` (1K–2K), `.hdr` (1K) | Gunakan resolusi 1K–2K agar render cepat namun tetap tajam di 1080x1920. |
| **Ikon & Vektor 2D** | **Lucide**, **Tabler Icons**, **Iconify**, **SVG Repo** (filter CC0/MIT) | `.svg` | Bersihkan `width`/`height` tetap agar fleksibel di `<Camera2D>`. |
| **Tekstur Kertas / Foto Latar** | **Unsplash**, **Pexels**, **Poly Haven** | `.png` / `.webp` / `.jpg` | Pastikan resolusi ≥ 1080 px lebar dan tidak ramai di belakang subtitle. |
| **SFX & BGM** | **Pixabay Audio**, **Freesound** (filter CC0), **Kenney Audio** (CC0) | `.wav` / `.mp3` | Simpan di `public/audio/sfx/` dan `public/audio/bgm/`. |

### Alur Pengadaan Aset (Mode Otomatis + Bantuan Manual)
1. **Inventarisasi dari `scene-plan.json`:** daftar semua objek/aset utama per scene (mis. "mesin jet 3D", "ikon baterai SVG", "tekstur kertas kraft", "SFX whoosh").
2. **Cari & unduh otomatis untuk tautan langsung (CC0/gratis):**
   - Simpan ke struktur rapi:
     - `public/assets/models/<nama>.glb`
     - `public/assets/textures/<nama>.jpg`
     - `public/assets/svg/<nama>.svg`
     - `public/audio/sfx/<nama>.mp3`
   - Verifikasi file tidak kosong dan formatnya sesuai.
3. **Untuk situs yang butuh login atau pilihan selera (mis. Sketchfab):**
   - Jangan memaksa bypass login. Berikan daftar tautan langsung yang sudah difilter CC0/CC-BY beserta nama file tujuan (`public/assets/models/<nama>.glb`) agar pengguna tinggal klik unduh dan taruh di folder tersebut.
4. **Catat semua aset di `assets-manifest.json`** memakai struktur `templates/assets-manifest.example.json`.

---

## 3. Standar Teknis Aset HD untuk Remotion

Agar aset 3D HD tetap tajam tanpa membuat Chromium/Remotion crash atau timeout saat render:

1. **Format 3D wajib `.glb`** (satu file sudah menyertakan geometri + tekstur), bukan `.gltf` terpisah dengan puluhan file eksternal.
2. **Batas ukuran & geometri:**
   - Target ukuran per model `.glb`: **≤ 5–10 MB** (kompres tekstur ke 1K–2K atau Draco bila terlalu besar).
   - Total tekstur PBR per scene: cukup **1K–2K** (tekstur 4K–8K tidak terlihat bedanya di layar HP 1080x1920 tetapi sangat memperlambat render).
3. **Normalisasi & determinisme di Remotion:**
   - Gunakan `templates/Model3D.tsx` (`useGLTF` dari `@react-three/drei` + `staticFile()`).
   - Aktifkan `autoNormalize` agar model otomatis terpusat di `(0, 0, 0)` dan diskalakan ke ukuran seragam (`targetSize`), sehingga tidak hilang di luar kamera.
   - Semua rotasi, posisi, dan skala model dihitung dari `frame` dan `fps` — **dilarang** memakai `useFrame`.
4. **Pencahayaan untuk aset 3D HD:**
   - Kombinasikan `<ambientLight>` lembut + `<directionalLight>` utama + rim light (atau `<Environment>` HDRI 1K lokal) agar material PBR (metalness/roughness) terlihat realistis dan HD.

---

## 4. Fallback Bila Internet atau Unduhan Tidak Tersedia

- **Tidak ada akses internet / download gagal:** bangun aset prosedural yang rapi (SVG berlapis untuk 2D, atau grup geometri komposit PBR untuk 3D) ATAU tulis daftar link aset yang direkomendasikan di `assets-manifest.json` dengan status `"pending-manual"` dan instruksi singkat folder tujuannya.
- **Model 3D terlalu berat untuk mesin tanpa GPU:** turunkan tekstur ke 1K, kurangi jumlah model per scene (maks 1–2 hero model), atau sarankan fallback ke preset 2D (`svg-2d`).

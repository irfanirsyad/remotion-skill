# Satukan Pemilihan Gaya Visual dan Preset Remotion di Step 1

Pemilihan Gaya Visual dan Preset Remotion (engine render, paket tambahan, komponen kamera, `fpsStep`, dan template starter) disatukan di Step 1 dalam satu Kartu Gaya (`style-card.json`) dengan opsi Auto-Pick di urutan pertama, bukan dipisah menjadi langkah pemilihan engine tersendiri. Pendekatan ini mencegah pengguna non-teknis terbebani pilihan engine (SVG/Canvas vs R3F) sekaligus menjaga kontrak deterministik agar Step 5 Build di Remotion langsung mengetahui paket dan template yang dibutuhkan.

## Considered Options

- **Langkah pemilihan engine terpisah setelah gaya**: memberi kontrol granular sejak awal, tetapi menambah friksi di intake dan sering menghasilkan kombinasi tidak cocok (misal memilih 3D R3F untuk gaya 2D datar).
- **Disatukan di Step 1 dengan default 2D ringan + izin override**: satu keputusan estetika otomatis mengunci Preset Remotion yang paling ringan dan tajam (termasuk X-Ray default 2D scan-layer dengan opsi 3D R3F), dan tetap bisa di-override bila diperlukan.

## Consequences

- Setiap gaya baru yang ditambahkan ke katalog wajib menyertakan pemetaan Preset Remotion lengkap di `references/gaya-animasi.md`.
- Skema `templates/style-card.example.json` diperluas dengan blok `remotion` dan `selection` secara backward-compatible.

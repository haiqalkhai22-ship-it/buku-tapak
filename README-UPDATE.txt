BUKU TAPAK FIX v7 – Rekod DO, Inventori & PDF Template Excel

Fail utama: index.html, sw.js.
Fail aset wajib: stock-site-bg.jpg, worker-template-1.png hingga worker-template-4.png, config.js, manifest.webmanifest, icon-192.png, icon-512.png.

Perubahan:
- Kekalkan UI inventori kad + borang rekod keluar inline (Quick Stock Out).
- Kekalkan Rekod DO bulanan dan export Excel ikut bulan dipilih.
- PDF pekerja kini menggunakan imej latar yang dirender terus daripada workbook Excel asal; hanya nilai dinamik pekerja/bulan/jam/gaji dilukis di atasnya.
- Service worker cache version dinaikkan dan semua template PDF diprecache untuk elak aplikasi memaparkan fail lama.

PENTING: Upload semua fail dalam ZIP ke root GitHub Pages (jangan upload index.html sahaja). Selepas deploy, tutup PWA sepenuhnya dan buka semula; jika masih cache lama, clear site data untuk domain GitHub Pages sekali.

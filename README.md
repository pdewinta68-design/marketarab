# Fruitopia Arabic Market Simulator — V7

Game edukasi toko buah 3D berbasis React, Vite, Three.js, dan React Three Fiber.

## Fitur utama
- Tata ruang toko dengan dua baris rak buah sejajar, lorong tengah yang dapat dilalui pelanggan, rak dinding, area masuk, dan kasir di bagian depan.
- Sepuluh jenis buah dengan ikon, nama Arab berharakat, terjemahan Indonesia, harga, dan stok.
- Nama Arab, nama Indonesia, dan harga tampil pada label rak 3D.
- Empat karakter pelanggan bergerak mengelilingi toko.
- Setiap pelanggan memiliki troli belanja dan keranjang tangan masing-masing.
- Pelanggan aktif berjalan dari pintu masuk menuju rak sesuai daftar belanja, berhenti sejenak di rak, kembali ke lorong, lalu menuju kasir setelah pesanan lengkap.
- Dialog interaktif pembeli dan penjual dalam bahasa Arab: salam, permintaan buah, bantuan berbelanja, pertanyaan harga, dan pembayaran. Setiap kalimat disertai terjemahan Indonesia.
- Daftar belanja pelanggan dengan checklist, jumlah, harga satuan, subtotal, dan total.
- Keranjang, pembayaran, stok, saldo, omzet, laba, XP, dan level toko.
- Penanda `BUILD V7` pada halaman untuk memastikan deployment terbaru digunakan.

## Jalankan secara lokal
```bash
npm install
npm run dev
```

## Build produksi
```bash
npm run build
npm run preview
```

## Deploy ke Vercel
- Framework Preset: Vite
- Root Directory: `./`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

## Memperbarui repository GitHub yang sudah ada
1. Ekstrak ZIP.
2. Salin seluruh isi folder proyek ke root repository GitHub lama, lalu timpa file versi sebelumnya.
3. Jalankan:
```bash
git add .
git commit -m "Fruitopia V7 Arabic shopping simulator"
git push origin main
```
4. Pastikan Vercel menggunakan commit terbaru dari branch `main`. Jika masih melihat versi lama, lakukan Redeploy tanpa build cache dan tekan `Ctrl + Shift + R` di browser.

## Catatan teknis
Gerakan pelanggan menggunakan waypoint animation, bukan AI pathfinding atau collision avoidance fisik. Karakter aktif mengikuti jalur masuk, rak yang ada dalam pesanan, lorong tengah, dan kasir. Empat pelanggan masing-masing memiliki troli dan keranjang yang mengikuti karakter saat bergerak.

Pemeriksaan yang dilakukan pada paket ini: sintaks JavaScript/JSX, konsistensi properti komponen, penanda versi, dan integritas ZIP. Build produksi Vite belum dapat dijalankan di lingkungan pembuatan karena instalasi npm mengalami timeout; jalankan `npm run build` setelah dependensi berhasil diinstal.

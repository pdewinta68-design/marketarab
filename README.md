# Fruitopia Arabic Market Simulator — V8

Game edukasi supermarket buah 3D berbasis React, Vite, Three.js, dan React Three Fiber. Pemain melayani pelanggan, memilih buah sesuai daftar belanja berbahasa Arab, dan menyelesaikan percakapan sampai pembayaran di kasir.

## Fitur V8

- Landing page/menu awal dengan gambar referensi `Supermarket Sort.webp` yang disertakan di `public/supermarket-sort-landing.webp`.
- Tombol Mulai Bermain, Pilih Mode, Kosakata Buah, dan Cara Bermain.
- Halaman kamus 10 kosakata buah Arab dengan harakat, terjemahan Indonesia, emoji, dan harga.
- Area supermarket 3D dengan dua baris rak buah, lorong belanja, area kasir, label Arab, dan karakter penjual.
- Pelanggan 3D yang bergerak mengelilingi toko dan mengunjungi rak berdasarkan daftar belanja.
- Setiap pelanggan dilengkapi keranjang tangan dan troli.
- Dialog pembeli–penjual dalam bahasa Arab dan terjemahan Indonesia: salam, permintaan, belanja, tanya total, pembayaran, dan penutup.
- Checklist pesanan, stok, keranjang, harga, total pembayaran, saldo, omzet, laba, XP, dan level toko.
- Tombol Menu Utama dari area permainan.
- Layout responsif untuk desktop dan layar ponsel.

## Menjalankan secara lokal

Persyaratan: Node.js 18 atau lebih baru.

```bash
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Build produksi

```bash
npm run build
npm run preview
```

Output produksi berada di folder `dist`.

## Deploy ke Vercel

- Framework Preset: Vite
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`
- Root Directory: `./`

`vercel.json` sudah disertakan.

## Kontrol game

- Drag mouse/touch pada area 3D: putar kamera.
- Scroll/pinch: zoom.
- Klik buah di rak atau centang daftar pelanggan: masukkan barang ke keranjang.
- Ikuti tombol dialog untuk berpindah tahap percakapan.
- Setelah semua pesanan lengkap, lanjutkan dialog sampai pembayaran.

## Catatan teknis

Gerakan pelanggan menggunakan waypoint animation di dalam scene Three.js. Pelanggan aktif diarahkan melewati rak sesuai daftar belanja, lalu menuju area kasir ketika pesanan lengkap. Ini bukan sistem pathfinding AI dinamis.

Gambar landing page adalah gambar referensi yang diberikan pengguna dan disertakan lokal agar tidak memerlukan URL eksternal.

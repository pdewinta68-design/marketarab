# Fruitopia Arabic Market Simulator — V9

Game edukasi supermarket buah 3D berbasis React, Vite, Three.js, dan React Three Fiber. Aplikasi langsung membuka halaman permainan/dashboard toko tanpa landing page atau menu pembuka.

## Fitur V9

- Langsung masuk ke halaman toko; landing page/menu pembuka dihapus.
- Pilihan tata ruang Layout 1 dan Layout 2.
- Layout 1: tiga rak gondola panjang sejajar di tengah, lemari pendingin di dinding belakang, freezer display di sisi kiri, rak buah interaktif di sisi kanan, dan kasir di bagian depan.
- Layout 2: tiga rak island melintang di tengah, dengan freezer kiri, lemari pendingin belakang, rak buah kanan, dan kasir depan.
- Sepuluh buah interaktif dengan nama Arab berharakat, arti Indonesia, ikon, dan harga.
- Pelanggan 3D berjalan di jalur perimeter dan mengunjungi rak buah berdasarkan daftar belanja.
- Setiap pelanggan memiliki troli dan keranjang.
- Dialog pembeli–penjual bahasa Arab: salam, permintaan, bantuan belanja, pertanyaan total, pembayaran, dan penutup.
- Checklist pesanan, stok, keranjang, harga, total pembayaran, saldo, omzet, laba, XP, dan level toko.
- Area kasir dilengkapi monitor POS, conveyor, scanner, dan terminal pembayaran.
- Layout responsif untuk desktop dan ponsel.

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

- Pilih Layout 1 atau Layout 2 di atas area 3D.
- Drag mouse/touch pada area 3D: putar kamera.
- Scroll/pinch: zoom.
- Klik buah di rak atau centang daftar belanja pelanggan: masukkan barang ke keranjang.
- Ikuti tombol dialog untuk berpindah tahap percakapan.
- Setelah semua pesanan lengkap, lanjutkan dialog sampai pembayaran.

## Catatan teknis

Gerakan pelanggan menggunakan waypoint animation, bukan AI pathfinding/collision avoidance dinamis. Pelanggan aktif diarahkan melewati lorong dan titik pendekatan rak sesuai pesanan, kemudian menuju kasir ketika pesanan lengkap.

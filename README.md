# Fruitopia Arabic Market Simulator — V6

Game edukasi toko buah 3D menggunakan React, Vite, Three.js, dan React Three Fiber.

## Fitur V6
- Toko buah 3D bergaya kartun dengan rak, meja kasir, lampu, dan dekorasi.
- Sepuluh jenis buah dengan ikon visual, nama Arab berharakat, terjemahan Indonesia, harga, dan stok.
- Nama buah dalam bahasa Arab juga tampil sebagai label pada rak 3D.
- Empat pelanggan 3D bergerak mengelilingi toko melalui jalur berbeda.
- Pelanggan aktif berjalan mengunjungi lorong/rak sesuai buah yang dipesan.
- Setelah semua item pesanan dicentang, pelanggan berjalan menuju kasir.
- Daftar belanja dengan checklist, jumlah, harga satuan, subtotal, dan total.
- Keranjang, pembayaran, stok, saldo, omzet, laba, XP, dan level toko.
- Fallback visual bila WebGL tidak tersedia.
- Ikon tren omzet dibuat sebagai SVG lokal sehingga tidak bergantung pada export `TrendingUp` dari lucide-react.
- Penanda `BUILD V6` di header untuk memastikan deployment terbaru benar-benar tampil.

## Jalankan lokal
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

## Memperbarui repository yang sudah ada
Ekstrak ZIP, salin seluruh isi folder proyek ke root repository GitHub lama (replace file lama), lalu:
```bash
git add .
git commit -m "Fruitopia V6: Arabic shelf labels and customer shopping routes"
git push origin main
```

Setelah push, pastikan deployment Production Vercel menggunakan commit terbaru dari branch `main`. Jika halaman masih menampilkan error lama, periksa Deployment > Source Commit dan lakukan Redeploy dengan opsi **Use existing Build Cache** dimatikan. Setelah deployment sukses, lakukan hard refresh browser (`Ctrl + Shift + R`).

## Catatan
Pelanggan menggunakan waypoint animation berbasis Three.js, bukan AI pathfinding/collision avoidance. Pergerakan terlihat mengelilingi rak dan mengikuti urutan rak dalam pesanan, tetapi bukan navigasi fisika kompleks.


## V6 runtime fix
Fixed a React runtime ReferenceError in the active-customer status bubble:
`customerOrderReady` was referenced in `App.jsx` even though the local derived state is named `orderReady`.
The GameScene prop remains `customerOrderReady={orderReady}` because that is the correct prop contract.

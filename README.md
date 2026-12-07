# MarketArab — 2D Character Starter

Template statis siap diunggah ke GitHub dan dideploy ke Vercel. Dibuat sebagai demo pengembangan karakter 2D untuk konsep MarketArab.

## Yang tersedia

- Karakter pembeli 2D berbasis SVG (bukan emoji).
- Animasi idle, berjalan, dan melambaikan tangan.
- Kontrol keyboard: WASD dan tombol panah.
- Kontrol tombol di layar untuk perangkat sentuh.
- Klik lantai untuk memindahkan karakter.
- Klik rak untuk berjalan ke rak dan mengambil produk.
- Karakter alternatif (Ahmad/Aisyah).
- Panel keranjang, poin, dialog sapaan, dan mini latihan.
- Tidak membutuhkan framework atau proses build; cukup HTML, CSS, dan JavaScript.

## Menjalankan di komputer

1. Ekstrak ZIP.
2. Buka folder `marketarab-2d-character`.
3. Buka `index.html` di browser, atau jalankan server lokal:
   ```bash
   python -m http.server 5500
   ```
4. Buka `http://localhost:5500`.

## Upload ke GitHub

1. Buat repository baru di GitHub.
2. Upload seluruh isi folder ini (jangan upload ZIP-nya saja).
3. Pastikan `index.html`, `styles.css`, `app.js`, dan `vercel.json` berada di root repository.

## Deploy ke Vercel

1. Masuk ke https://vercel.com/new
2. Import repository GitHub yang baru dibuat.
3. Framework Preset: **Other**.
4. Build Command: kosongkan.
5. Output Directory: `.` (root).
6. Klik Deploy.

## Penting: menggabungkan dengan website MarketArab yang sudah ada

ZIP ini adalah **starter/demo mandiri**, bukan salinan source code asli dari `marketarab.vercel.app`. Saya hanya dapat membaca tampilan dan elemen yang tampil di website publik, bukan repository privat atau file sumber asli.

Untuk menambahkan karakter ke project asli tanpa mengganti halaman yang sudah ada:

1. Cadangkan repository asli terlebih dahulu.
2. Salin markup SVG karakter dari `index.html` (elemen `#player` dan `.person`) ke bagian area supermarket pada project asli.
3. Salin aturan animasi terkait `.character-wrap`, `.character`, `.person`, `.walking`, `.greeting`, serta keyframes dari `styles.css`.
4. Salin logika gerakan/animasi dari `app.js` dan sesuaikan selector `#player`, `#store`, serta variabel posisi dengan kode gerakan yang sudah dimiliki.
5. Jangan mengganti sistem keranjang, misi, kasir, dialog, atau latihan yang sudah berjalan. Gabungkan hanya bagian karakter dan animasinya.
6. Uji pada desktop dan HP sebelum deploy.

Jika project asli menggunakan React/Vite, ubah markup SVG menjadi JSX (atribut `class` menjadi `className`) dan letakkan logika gerak di component React. Jika project asli memakai HTML biasa, file ini bisa dijadikan referensi langsung.

## Mengganti tampilan karakter

Karakter demo digambar sebagai SVG berlapis sehingga lengan dan kaki bisa dianimasikan oleh CSS. Untuk karakter custom, pertahankan struktur kelas `.head`, `.body`, `.legs`, `.arm-left`, dan `.arm-right`, atau sesuaikan selector animasinya.

Untuk animasi sprite sheet eksternal, siapkan frame idle dan walk per arah (down/up/left/right), lalu ganti SVG dengan elemen gambar dan atur `background-position` sesuai ukuran frame.

## Catatan

- Font Arab dan font UI diambil dari Google Fonts; jika offline, font sistem akan digunakan.
- Fitur suara menggunakan Speech Synthesis browser jika tersedia. Suara Arab bergantung pada voice yang terpasang di perangkat.
- Seluruh pembelian hanya simulasi pembelajaran.

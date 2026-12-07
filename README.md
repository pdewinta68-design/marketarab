# MarketArab — 2D Character Demo

Media pembelajaran Bahasa Arab berbasis simulasi belanja (هَيَّا نَتَسَوَّقُ).
Situs statis (HTML, CSS, JavaScript murni) tanpa proses build.

## Fitur
- Karakter pembeli 2D (SVG) yang bisa berjalan: klik lantai, WASD, tombol panah, atau D-pad
- Rak produk dengan kosakata Arab berharakat, keranjang belanja, dan suara (Web Speech API, `ar-SA`)
- Misi belanja acak, dialog pembeli & penjual, latihan pilihan ganda, sistem bintang

## Jalankan lokal
```bash
npx serve .
```

## Deploy
1. Buat repositori baru di GitHub, lalu unggah semua file ini.
2. Di vercel.com pilih **Add New → Project**, impor repositori.
3. Framework Preset: **Other**. Kosongkan Build Command dan Output Directory, lalu **Deploy**.

## Menambah kosakata
Edit array `SHELVES` di `script.js`: `["kata Arab", "arti Indonesia", "emoji"]`.

## Mengganti karakter
Ganti string SVG pada konstanta `CHAR` di `script.js`, atau pakai gambar PNG/sprite di folder `assets/`.

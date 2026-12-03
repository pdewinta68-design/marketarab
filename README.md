# Fruitopia Arabic Market Simulator — V16

Game edukasi supermarket buah 3D berbasis React, Vite, Three.js, dan React Three Fiber. Aplikasi langsung membuka halaman permainan/dashboard toko tanpa landing page atau menu pembuka.

## Fitur utama

- Langsung masuk ke halaman toko; landing page/menu pembuka dihapus.
- Pilihan tata ruang Layout 1 dan Layout 2.
- Tata ruang pasar buah dengan lantai ubin krem, dinding pastel, lis hijau, poster promosi, rak kayu, peti buah, timbangan, dan meja display seperti referensi.
- Dua variasi penempatan meja display buah; jalur tengah tetap terbuka untuk pelanggan.
- Sepuluh buah interaktif dengan nama Arab berharakat, arti Indonesia, ikon, dan harga.
- Pelanggan 3D berjalan di jalur perimeter dan mengunjungi rak buah berdasarkan daftar belanja.
- Setiap pelanggan memiliki troli dan keranjang.
- Dialog pembeli–penjual bahasa Arab: salam, permintaan, bantuan belanja, pertanyaan total, pembayaran, dan penutup.
- Checklist pesanan, stok, keranjang, harga, total pembayaran, saldo, omzet, laba, XP, dan level toko.
- Area kasir dilengkapi monitor POS dinamis, conveyor, pemindai barcode, keypad, terminal pembayaran, dan laci uang.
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


## V10 — Full supermarket floorplan
- Rebuilt the 3D environment as a larger supermarket with blue walls and timber flooring.
- Added a rear storage room, a full bank of glass-door coolers, a tiered fresh-produce wall, and four chest freezers.
- Added three central stocked gondola aisles with Layout 1 (parallel) and Layout 2 (crosswise) arrangements.
- Moved the checkout to the front-right and added queue posts and trolley parking.
- Kept Arabic fruit bins, active customer routes, trolleys, hand baskets, shopping checklist, dialogue, and checkout logic.


## V11 updates
- Face-to-face buyer–seller interaction at the checkout counter.
- Every active customer carries a shopping mission and price list.
- Arabic fruit vocabulary remains the core of the shopping tasks.


## V12 updates
- Cashier mini-game: scan every ordered unit before payment can be completed.
- Arabic text-to-speech for buyer/seller turns and buyer-to-buyer queue conversations using the browser speech engine.
- A visible multi-customer queue, with queued shoppers moving to positions in front of the cashier.
- Five mission difficulty levels; the shopping list grows as the player serves more customers.
- Each shopper's trolley and hand basket are positioned in front of the character.

### Voice support
Arabic speech uses the browser/device Web Speech API. Availability and pronunciation depend on whether an Arabic voice is installed in the user's operating system/browser. The written Arabic dialogue remains available if speech synthesis is unsupported.


## V13 — Market furniture and interactive cash payment
- Replaced the blue supermarket gondolas/freezers with a warm produce-market interior: cream tile floor, dusty-rose walls, green grass trim, sale posters, timber fruit crates, wall produce rack, weighing scales, and wooden back shelving.
- Moved the checkout lane to the front-center so the active shopper stands directly opposite the cashier.
- Added a live POS display showing the order total and scanned-item progress.
- Added a cash tender mini-game with Rp500–Rp100,000 denominations, payment sufficiency checks, and automatic change calculation.
- Added cashier-scene dialogue bubbles for both buyer and seller; Arabic speech reads the payment and change dialogue when voice is enabled.

### Checkout flow
1. Complete the customer's Arabic shopping checklist.
2. Continue the buyer–seller dialogue until the customer reaches the cashier.
3. Open the cashier mini-game and scan every ordered unit.
4. Select the cash denominations handed over by the customer.
5. When the amount is sufficient, accept payment; the app calculates and returns change before the next customer is served.


## V16 — Multi-page slide learning journey

V16 adds a five-step slide navigation flow:

1. **Misi pelanggan** — customer briefing, illustrated shopping references, Arabic dialogue and the customer's shopping checklist.
2. **Toko 3D** — explore the 3D store and select the requested fruits.
3. **Kasir** — face-to-face checkout, item scanning and cash payment.
4. **Belajar** — five reading rounds: read an Arabic shopping story, tap to scan the fruits mentioned, then choose the correct bill total.
5. **Hasil** — score summary and a ten-fruit Arabic vocabulary bank.

The supplied shopper and shopping-list illustrations are included in `public/` as `shopper-reference.webp` and `family-shopping-list.webp`. The two uploaded videos informed the interaction pattern (tap-to-select shopping items, reading prompt, scan challenge, bill calculation and success/continue feedback); the videos themselves are not embedded in the site.

### V16 run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```


## V16 changes
- Removed the two decorative shopping illustrations from the mission page.
- Removed Indonesian translation paragraphs from Arabic story/dialogue presentation.
- Active shopper now waits at each requested fruit display until the player selects that fruit.
- Shopper performs a reaching/picking animation at the shelf.
- Selected fruit disappears from the display and appears visibly inside the shopper trolley.
- Shopping checklist now reports whether each requested fruit has been picked.


## V16 gameplay behavior
- The active customer follows the shopping route and pauses at each requested fruit display.
- The customer performs a reaching animation and automatically picks the requested fruit after a short pause.
- Picked fruit is removed from the display and rendered inside the customer's trolley.
- Players can also click a fruit display to help the customer pick it sooner.
- The Arabic story card and Arabic dialogue no longer show Indonesian translation paragraphs.


## V16 – Simulator-style interaction
- Close-up checkout camera that frames the customer and cashier face-to-face.
- In-world Arabic speech bubbles above the customer and cashier, with animated speaking gestures.
- Cash register numeric keypad for entering the amount tendered, plus quick denomination buttons.
- Daily objectives for customer count and revenue, with an end-of-day receipt and next-day progression.
- Customer faces the cashier across the checkout counter; trolley remains in front of the shopper.

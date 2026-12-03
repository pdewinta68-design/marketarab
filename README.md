# Fruitopia — Arabic Fruit Shop Simulator

Fruitopia is a browser-based 3D fruit shop simulator and Arabic vocabulary learning game built with React, Vite, Three.js, and React Three Fiber. The store, fruit stands, cashier, shopping carts, and customer characters are generated from procedural 3D geometry.

## Features

- 3D fruit shop with orbit camera controls (drag to rotate, scroll to zoom).
- Four low-poly customers continuously walk around the store with animated arms and legs.
- Calling a customer sends that character to the checkout counter while the other customers keep walking.
- Ten fruits with Arabic names, Indonesian translations, emoji illustrations, stock, and Rupiah prices.
- Each customer receives a random shopping list with different fruits and quantities.
- Interactive Arabic shopping checklist: checking an item adds the requested quantity to the basket; unchecking removes it.
- Click fruit displays in the 3D scene or use inventory cards to pick requested products.
- Checkout validates the exact shopping list before completing the sale.
- Cash balance, daily revenue, estimated gross profit, customers served, and XP/level progression.
- Inventory management and restocking in batches of five.
- Responsive layout for desktop, tablet, and mobile.

## Tech stack

- React 18
- Vite 6
- Three.js
- @react-three/fiber
- @react-three/drei
- lucide-react

## Run locally

Requirements: Node.js 18+ (Node.js 20 LTS recommended) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Deploy to GitHub and Vercel

1. Create a new empty repository on GitHub.
2. Extract this project folder and open a terminal inside `fruitopia-simulator`.
3. Run:

   ```bash
   git init
   git add .
   git commit -m "Add Arabic fruit shop simulator"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPOSITORY.git
   git push -u origin main
   ```

4. In Vercel, import the GitHub repository and keep the detected Vite settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
5. Click **Deploy**. `vercel.json` includes a rewrite for the single-page app.

No environment variables are required.

## Game loop

1. Customers are already walking around the store when the game starts.
2. Press **Panggil pelanggan** to send one of the walking customers to the checkout counter and generate a shopping list.
3. Read each fruit's Arabic name and Indonesian translation.
4. Check the boxes beside the requested fruits. Each checked box adds the exact requested quantity to the basket. You can also click the fruit display in the 3D store.
5. When every item is selected, press **Bayar & layani** to complete the sale and earn revenue and XP.
6. Use **+5** to restock products. Restocking deducts the product's wholesale cost from the shop balance.
7. Complete the current customer before advancing to the next day.

## Arabic fruit vocabulary

| Indonesian | Arabic |
|---|---|
| Apel | تُفَّاحٌ |
| Pisang | مَوْزٌ |
| Jeruk | بُرْتُقَالٌ |
| Stroberi | فَرَاوِلَةٌ |
| Anggur | عِنَبٌ |
| Semangka | بِطِّيخٌ |
| Nanas | أَنَانَاسٌ |
| Mangga | مَانْجُو |
| Lemon | لَيْمُونٌ |
| Pir | كُمَّثْرَى |

## Project structure

```text
fruitopia-simulator/
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   └── GameScene.jsx
    └── data/
        ├── customers.js
        └── products.js
```

## Notes

- This is a front-end prototype. Game state is held in React state and resets when the page is refreshed.
- Payments are simulated; there is no real payment gateway, user account, or server database.
- Product prices, stock, and wholesale costs are demo values and can be edited in `src/data/products.js`.
- Customer movement is client-side animation; customers roam along predefined routes in the 3D shop.

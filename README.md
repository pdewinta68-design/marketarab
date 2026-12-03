# Fruitopia — Arabic Fruit Market Simulator

Fruitopia is a browser-based 3D fruit market simulator and Arabic vocabulary learning game built with React, Vite, Three.js, and React Three Fiber. It combines a low-poly fruit shop, animated customers, an Arabic shopping list, inventory, and a simulated checkout.

## What's included

- Procedural 3D fruit shop with fruit crates, shelves, cashier counter, shopping cart, lighting, and orbit camera.
- Four low-poly customer characters continuously walk around the store with animated arms and legs.
- A customer is waiting when the game starts. The selected customer's 3D character walks to the checkout counter.
- After a successful checkout, the next customer arrives automatically when stock is available.
- Ten fruits with Arabic names, Indonesian translations, emoji illustrations, stock, and Rupiah prices.
- Random shopping lists containing two or three fruit types and quantities.
- Arabic customer greeting and Arabic-first fruit names in the shopping list and inventory cards.
- Interactive checkboxes: checking an item adds the requested quantity to the basket; unchecking removes it.
- Click fruit displays in the 3D scene or use inventory cards to add requested products.
- Checkout validates that the basket matches the customer's exact order.
- Cash balance, daily revenue, estimated gross profit, customers served, and XP/level progression.
- Inventory management and restocking in batches of five.
- Responsive layout for desktop, tablet, and mobile.
- Scene error boundary with a visual fallback if WebGL/3D rendering is unavailable.
- Application error boundary and boot/loading message so the page does not silently remain blank if JavaScript fails.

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

1. Extract the project folder and open a terminal inside `fruitopia-simulator`.
2. Push it to the existing GitHub repository:

   ```bash
   git add .
   git commit -m "Fix Fruitopia blank screen and add Arabic shopping simulator"
   git push origin main
   ```

3. In Vercel, confirm the project uses:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Redeploy. No environment variables are required.

`vercel.json` sets the Vite build output and SPA rewrite.

## Game loop

1. One customer is ready when the game starts; four 3D characters roam the shop.
2. The active customer's character walks to the checkout counter.
3. Read the customer's Arabic request and its Indonesian meaning.
4. Check the boxes beside the requested fruits. Each checked box adds the exact requested quantity to the basket. You can also click the fruit display in the 3D store or the inventory card.
5. When every requested item is selected, press **Bayar & layani** to complete the sale and earn revenue and XP.
6. The next customer arrives automatically after checkout if there is enough stock.
7. Use **+5** to restock products. Restocking deducts the product's wholesale cost from the shop balance.
8. Complete the current customer before advancing to the next day.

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
    │   ├── GameScene.jsx
    │   └── SceneErrorBoundary.jsx
    └── data/
        ├── customers.js
        └── products.js
```

## Notes

- This is a front-end prototype. Game state is held in React state and resets when the page is refreshed.
- Payments are simulated; there is no real payment gateway, user account, or server database.
- Product prices, stock, and wholesale costs are demo values and can be edited in `src/data/products.js`.
- Customer movement is client-side animation; customers roam along predefined routes in the 3D shop. It is not physics-based AI pathfinding.

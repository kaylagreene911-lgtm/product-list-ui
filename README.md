# Product List UI

A React + Vite product list UI featuring reusable product cards and stock-status styling.

## What It Does
- Defines a catalog of plant products in `App.jsx` and passes them into a reusable `ProductList` component.
- Renders each item through `ProductCard` using `.map()` inside `ProductList.jsx`.
- Applies layout, card, and stock-status styling across the product grid.

## Project Structure (`src/`)
```text
src/
├── assets/                   # Static image/SVG assets
├── components/
│   ├── ProductCard.jsx       # Reusable product card component
│   └── ProductList.jsx       # Product list component rendering cards via .map()
├── App.css                   # App-level styles
├── App.jsx                   # Root component holding the plant products data
├── index.css                 # Global, card, and stock-status styles
└── main.jsx                  # Application entry point
```

## Running Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

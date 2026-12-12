# Ochre & Steam — Artisanal & Botanical Coffee House

A warm, creative website for **Ochre & Steam**, a specialty coffee house serving uncommon botanical infusions, toasted spice espresso creations, and slow-extracted single-origin pours — built with **Astro** and **TypeScript**.

## Project Structure

```text
website/
├── astro.config.ts            # Astro configuration
├── package.json               # Scripts & dependencies
├── tsconfig.json              # Strict Astro + TypeScript configuration
├── public/
│   ├── favicon.svg            # Custom coffee cup mark favicon
│   └── images/
│       ├── hero-coffee.jpg
│       ├── signature-drinks.jpg
│       ├── pour-over-craft.jpg
│       └── cafe-interior.jpg
└── src/
    ├── components/            # Modular Astro UI sections
    ├── data/
    │   └── coffees.ts         # Typed menu, brew rituals, hours & milk options
    ├── layouts/
    │   └── Layout.astro       # Base HTML shell & typography
    ├── lib/
    │   └── coffee.ts          # Shared price formatting & Flavor Compass matcher
    ├── pages/
    │   └── index.astro        # Main page composition
    ├── scripts/
    │   └── app.ts             # Client-side TypeScript interactivity
    ├── styles/
    │   └── global.css         # Warm editorial design system & responsive styles
    └── types/
        └── coffee.ts          # Domain TypeScript types & interfaces
```

## Key Features

- **Curated Unique Coffees Menu**: 8 imaginative signature creations rendered statically by Astro with category filtering, sensory tasting profile bars (Body, Sweetness, Spice, Brightness), and an **Origin & Craft** detail modal.
- **Interactive Flavor Compass**: A 3-step tasting recommender that matches temperature, flavor note, and mood to an ideal pour.
- **Slide-Over Tasting Tray**: Add drinks, adjust quantities, customize milk/base options, and generate a simulated bar reservation ticket.
- **Craft Philosophy & Brew Rituals**: Highlights direct-trade micro-lots, house botanical infusions, and 3 slow-bar brewing methods (Halogen Glass Siphon, Hot Sand Clay Ibrik, Kyoto Slow-Drip Tower).

## Development

Install dependencies and start the live development server:

```bash
npm install
npm run dev
```

Astro will serve the site locally with live reload (default `http://localhost:4321`).

### Available Scripts

- `npm run dev` — Start the Astro dev server with live reload
- `npm run build` — Build the production static site to `dist/`
- `npm run preview` — Preview the production build locally
- `npm run check` — Run Astro diagnostics and TypeScript type-checking

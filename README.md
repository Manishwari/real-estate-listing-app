# Estate Ledger — Real Estate Property Listing App

A responsive real estate listing web app built with **React 18 + Vite + Tailwind CSS + React Router**.
Built as a technical assessment submission.

## Live Demo / Repo
- GitHub: https://github.com/Manishwari/real-estate-listing-app
- Live URL: https://real-estate-listing-app-tau.vercel.app

## Features (maps to assessment requirements)

**Home Page** — Navbar, Hero, Search Bar, Filters, Property Grid, Footer.

**Property Listings** — Responsive grid (1 col mobile → 4 col desktop). Each card shows image,
name, type, price, location, bedrooms, bathrooms, area, and a "View Details" button.

**Search** — Live search by property name, city, or location (updates as you type).

**Filters** — Property Type, Price Range (Under ₹50L / ₹50L–₹1Cr / Above ₹1Cr), Bedrooms
(1/2/3/4+ BHK), City.

**Sorting** — Price Low→High, Price High→Low, Newest Listings.

**Property Details Page** — Image gallery with thumbnails, full description, address, specs,
amenities, a UI-only "Contact Agent" action (shows a toast), and a Back button.

**Responsive Design** — Tested down to mobile widths; sticky nav collapses to a hamburger menu.

**Data Source** — Local JSON file (`src/data/properties.json`, 14 sample listings) — Option 3
from the assessment brief. The data layer lives entirely in `AppContext.jsx`, so swapping in a
real API or backend later just means changing where `properties` is loaded from.

### Bonus features implemented
- ❤️ Favorite properties (persisted to `localStorage`, with a dedicated Favorites view)
- 🕓 Recently viewed tracking (persisted, ready to surface in UI)
- 🖼️ Image gallery / carousel on the details page
- 📄 Pagination via "Load More"
- 💀 Skeleton loading states while listings "load"
- 🐢 Lazy-loaded images
- 🍞 Toast notification on Contact Agent
- 🌙 Dark mode toggle (persisted)
- 🚫 Custom 404 page
- 🗂️ Empty state UI when no properties match filters
- ✨ Subtle fade-up entrance animations (respects `prefers-reduced-motion`)

## Tech Stack
- React 18, Vite 5
- React Router v6
- Tailwind CSS (custom design tokens — see `tailwind.config.js`)
- Context API for global state (search, filters, sort, favorites, theme)
- No backend required — runs entirely on local JSON data

## Project Structure
```
src/
  components/   Reusable UI pieces (Navbar, Hero, SearchBar, Filters, PropertyCard, etc.)
  pages/        Route-level views (Home, PropertyDetails, NotFound)
  context/      AppContext.jsx — search/filter/sort/favorites/theme state
  data/         properties.json — mock listing data
```

## Setup & Installation

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# → opens at http://localhost:5173

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

## Deploying (Vercel — fastest path)

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output dir: `dist`.
4. Click **Deploy**. You'll get a live URL in ~1 minute.

(Netlify works the same way: build command `npm run build`, publish directory `dist`.)

## Notes
- All data is mock/sample data for demonstration purposes.
- "Contact Agent" is a UI-only action per the assessment spec (no backend call).
- Favorites and theme preference persist locally in the browser via `localStorage`.

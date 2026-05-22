# 🐱 Cat Gallery

A cat browsing app built with Next.js 16 App Router. Browse cats, save favorites, and leave ratings and notes.

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4**
- **Zustand** — favorites/ratings state with `localStorage` persistence

## Features

- Grid / List view toggle
- Save cats to favorites
- Rate favorites (1–5 stars) and add notes
- Favorites page with clear-all

## Project Structure

```text
app/
  page.tsx                  → redirects to /cats
  cats/
    layout.tsx              → shared Header + ViewModeProvider
    page.tsx                → gallery page
    [id]/page.tsx           → cat detail page
    favorites/page.tsx      → favorites page
  api/
    cats/
      route.ts              → GET /api/cats
      [id]/route.ts         → GET /api/cats/:id
      _data.ts              → cat data

components/cats/
  Header.tsx
  CatGallery.tsx
  CatCard.tsx
  CatDetail.tsx
  FavoriteButton.tsx
  FavoritesView.tsx
  ViewModeToggle.tsx
  RatingNoteForm.tsx

stores/
  useCollectionStore.ts     → Zustand store (favorites, ratings, notes)

hooks/
  useHydrated.ts            → SSR hydration guard

contexts/
  ViewModeContext.tsx       → grid / list view mode
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

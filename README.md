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

---

## 🐱 고양이 갤러리

Next.js 16 App Router로 만든 고양이 탐색 앱입니다. 고양이를 구경하고, 즐겨찾기에 저장하고, 별점과 메모를 남길 수 있어요.

## 기술 스택

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4**
- **Zustand** — 즐겨찾기/별점 상태 관리, `localStorage` 영속성

## 주요 기능

- 그리드 / 리스트 뷰 전환
- 고양이 즐겨찾기 저장
- 즐겨찾기한 고양이에 별점(1–5) 및 메모 작성
- 즐겨찾기 페이지에서 전체 비우기

## 프로젝트 구조

```text
app/
  page.tsx                  → /cats로 리다이렉트
  cats/
    layout.tsx              → 공통 Header + ViewModeProvider
    page.tsx                → 갤러리 페이지
    [id]/page.tsx           → 고양이 상세 페이지
    favorites/page.tsx      → 즐겨찾기 페이지
  api/
    cats/
      route.ts              → GET /api/cats
      [id]/route.ts         → GET /api/cats/:id
      _data.ts              → 고양이 데이터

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
  useCollectionStore.ts     → Zustand 스토어 (즐겨찾기, 별점, 메모)

hooks/
  useHydrated.ts            → SSR hydration 가드

contexts/
  ViewModeContext.tsx       → 그리드 / 리스트 뷰 모드
```

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3001](http://localhost:3001)을 열어주세요.

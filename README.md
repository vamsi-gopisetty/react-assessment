# React Book List — Quick README

This is a small React/Vite project that renders a list of book cards. Use this README to run the project locally and to learn how to implement or add new books/components.

## Prerequisites

- Node.js (LTS recommended, e.g. >= 16)
- npm or yarn (examples below use npm)

## Install

From the project root run:

```bash
npm install
```

## Run (development)

Start the Vite dev server:

```bash
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
```

## Tests

This project uses Vitest (configured in the workspace). Run tests with:

```bash
npm run test
```

If that script is not available you can run Vitest directly:

```bash
npx vitest
```

## Project structure (important files)

- `src/components/BookItem.tsx` — card for a single book. Props: `title`, `description?`, `imageUrl?`. Handles image fallback and accessibility attributes.
- `src/components/BookList.tsx` — renders a list of `BookItem` components.
- `src/components/AddBookModal.tsx` — modal to add a new book (if present).
- `public/book-images/` — sample images shipped with the project. These are served from `/book-images/<name>` at runtime.

## How to implement / add a new book (quick guide)

1. Create or update the data source that `BookList` consumes. This may be an array in `App.tsx`, local state, or fetched data.

2. Each book object should include at least a `title`. Optional fields: `description`, `imageUrl`.

Example book object:

```js
{
  title: 'The Example Book',
  description: 'A short description here.',
  imageUrl: '/book-images/book1.svg' // path under public/
}
```

3. Use the `BookItem` component to render each book. Example usage:

```tsx
import BookItem from "./components/BookItem";

<BookItem
  title="The Example Book"
  description="A short description here"
  imageUrl="/book-images/book1.svg"
/>;
```

Notes about images and `BookItem` behavior:

- Paths to images stored in `public/` should be referenced as `/book-images/<filename>` (no `public/` prefix).
- `BookItem` includes a fallback placeholder when `imageUrl` is missing or empty. It also listens for the image `onError` event and swaps in an error placeholder if the network/resource fails to load.
- Because the component uses `loading="lazy"`, the browser may delay loading images until they near the viewport. Scroll them into view to trigger loads during testing.

To manually test the image error handler, set `imageUrl` to a non-existent path (e.g. `/book-images/does-not-exist.jpg`) or turn off the network in your browser devtools and reload.

Accessibility and semantics

- `BookItem` uses `aria-labelledby` and `aria-live` for the description region. When adding new interactive UI, try to keep similar semantic attributes to preserve accessibility.

Tips for extending the UI

- To change the placeholder or add a richer fallback (SVG, inline icon, or a clickable retry), edit `src/components/BookItem.tsx` and modify the `getImageSource`, `handleImageError`, and rendering markup accordingly.

Contributing

If you add features, please run tests and keep changes small and focused. Add unit tests in `src/tests` (or existing test folder) for new logic.

---

If you'd like, I can also:

- Add a short example `books` array in `App.tsx` and wire `BookList` to it.
- Add a visual inline fallback (SVG) instead of swapping `src` in `BookItem`.

Tell me which you prefer and I will update the code.

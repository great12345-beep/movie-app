# Marquee: code guide

A front-end movie website built with Next.js 16 (App Router), React 19 and plain CSS. There is no backend or database. Movie data is a JavaScript file, and the watchlist is saved in your browser.

## 1. Run it

You need Node.js 20.9 or newer.

```bash
cd movie-site
npm install      # downloads Next.js and React
npm run dev      # starts the site at http://localhost:3000
```

`npm run build` creates the optimised version, and `npm start` serves it.

## 2. Ideas used throughout

| Term | Meaning |
|---|---|
| Component | A function that returns UI. Its name starts with a capital letter. |
| JSX | The HTML-like syntax inside JavaScript. `{...}` inserts a value. `className` is HTML's `class`. |
| Props | Inputs passed to a component, like `<MovieCard movie={movie} />`. |
| State | Values a component remembers. Changing state redraws the component. |
| Server component | The default. It renders on the server or at build time and cannot use state or clicks. |
| Client component | A file starting with `"use client"`. It can use state, effects and events, and runs in the browser too. |
| File-based routing | Folders inside `app/` become URLs. |
| `key` | A unique label on each item in a list, so React can tell items apart. |

## 3. Folder structure

```
movie-site/
├── app/                      pages (one folder per URL)
│   ├── layout.js             frame around every page
│   ├── page.js               /
│   ├── movies/page.js        /movies
│   ├── movies/[id]/page.js   /movies/neon-harbor and so on
│   ├── watchlist/page.js     /watchlist
│   ├── not-found.js          404 page
│   └── globals.css           all styling
├── components/               reusable pieces of UI
├── data/movies.js            movie data and helper functions
├── public/images/            posters and banners
├── scripts/make_images.py    draws the images
├── package.json
└── jsconfig.json
```

## 4. Setup files

**`package.json`** lists the libraries (`dependencies`) and the commands (`scripts`).

**`jsconfig.json`** makes `@/` mean "the project root", so you can write `@/data/movies` instead of `../../data/movies`.

**`.gitignore`** keeps downloaded and generated folders out of Git.

## 5. Data: `data/movies.js`

**`movies`** is an array of objects. Each has `id`, `title`, `year`, `rating`, `duration` (minutes), `genres`, `director`, `cast` and `overview`. The `id` is used in the URL and in the image file names.

**`genres`** is the list for the dropdown. `flatMap` joins every movie's genres into one array, `new Set` removes repeats, `[...]` turns it back into an array and `sort` puts it in alphabetical order.

**`getMovie(id)`** uses `find` to return the first movie with that id, or `undefined`.

**`getSimilar(movie, limit = 4)`** keeps movies that are not this one (`m.id !== movie.id`) and share at least one genre (`some` with `includes`). `slice` keeps at most `limit` of them.

## 6. Pages: `app/`

### `layout.js`

- `import "./globals.css"` loads the styles for the whole site.
- `metadata` sets the tab title and description. In `"%s | Marquee"`, `%s` is replaced by the page's own title.
- **`RootLayout({ children })`** draws the `<html>` and `<body>` tags, the navbar and the footer. `children` is the current page. `WatchlistProvider` wraps everything so any component can read the watchlist.

### `page.js` (home)

**`HomePage()`** makes two lists of four. `[...movies]` copies the array first because `sort` changes the array it runs on. `b.rating - a.rating` sorts highest first, and the same pattern with `year` gives the newest. `<>...</>` is a fragment: it groups elements without adding a `div`.

### `movies/page.js` (browse)

**`MoviesPage()`** shows a heading and `MovieBrowser`. The page stays a server component, which lets it export `metadata`. The interactive part is in the client component.

### `movies/[id]/page.js` (details)

The `[id]` folder is a dynamic route: one file serves every movie.

- **`generateStaticParams()`** returns every id, so Next.js builds all eight pages in advance.
- **`generateMetadata({ params })`** sets the tab title to the movie's name.
- **`MoviePage({ params })`** reads the id, finds the movie and draws the banner, poster, details, watchlist button and similar movies.
- `await params` is needed because Next.js provides `params` as a Promise.
- `notFound()` stops the function and shows the 404 page.
- `toFixed(1)` shows one decimal, so 8 appears as `8.0`. `join(", ")` turns an array into text.

### `watchlist/page.js`

**`WatchlistPage()`** shows a heading and `WatchlistView`.

### `not-found.js`

**`NotFound()`** is shown for unknown URLs and unknown movie ids.

## 7. Components

### `Navbar.js` (client)

**`Navbar()`** draws the logo and links from the `links` array.

- `usePathname()` gives the current path. The matching link gets `aria-current="page"`, which tells screen readers where you are and is also used by the CSS to highlight it.
- `ids.length > 0 && (...)` shows the count badge only when something is saved.
- `Link` changes pages without reloading the whole site.

### `Hero.js` (client)

**`Hero({ movies })`** is the large banner on the home page.

- `useState(0)` stores which movie is showing. `index` is the value and `setIndex` changes it.
- Each dot calls `setIndex(i)` when clicked, and `aria-pressed` marks the active one.
- `key={movie.id}` on the image makes React create a new image element when the movie changes.

### `MovieCard.js`

**`MovieCard({ movie })`** is one clickable poster with its title, year and rating.

### `MovieGrid.js`

**`MovieGrid({ movies })`** uses `map` to make one `MovieCard` per movie. The home, browse, details and watchlist pages all reuse it.

### `MovieBrowser.js` (client)

**`MovieBrowser()`** handles search, filter and sort.

- Three state values: `query`, `genre` and `sortBy`.
- The inputs are "controlled": `value` comes from state, and `onChange` writes what you pick back into state.
- `results` is built in three steps: filter by title, filter by genre, then sort. `trim` and `toLowerCase` make the search ignore spare spaces and capital letters.
- `localeCompare` sorts text alphabetically. `b[sortBy] - a[sortBy]` sorts numbers, highest first.
- `condition ? A : B` shows the grid, or a message when nothing matches.

### `WatchlistProvider.js` (client)

This shares the watchlist across the site using React **context**, so you don't pass it down through props.

- **`WatchlistProvider({ children })`** holds `ids` (saved movies) and `loaded` (whether storage has been read).
- The first `useEffect` runs once in the browser and reads `localStorage`. `JSON.parse` turns the stored text back into an array.
- The second `useEffect` runs when `ids` changes and saves it with `JSON.stringify`. The `loaded` check stops the empty starting list from overwriting your saved one.
- `try/catch` keeps the site working if the browser blocks storage.
- **`toggle(id)`** removes the id if present (`filter`), otherwise adds it (`[...current, id]`). It builds a new array because React detects changes that way.
- **`useWatchlist()`** is a custom hook that returns `{ ids, loaded, toggle }`.

### `WatchlistButton.js` (client)

**`WatchlistButton({ id })`** shows "Add" or "In watchlist" and calls `toggle(id)` when clicked. It is disabled until the saved list has loaded.

### `WatchlistView.js` (client)

**`WatchlistView()`** shows one of three things: a loading message, an empty message with a Browse button, or a grid of saved movies.

## 8. Images

The pictures are in `public/images`. A file at `public/images/x.jpg` is available at `/images/x.jpg`. Each movie has `<id>-poster.jpg` (600×900) and `<id>-backdrop.jpg` (1600×900).

They are shown with Next.js's `Image` component, which serves suitably sized files:

| Prop | Purpose |
|---|---|
| `src` | Where the file is. |
| `alt` | Description for screen readers. It is empty for decorative banners. |
| `width`, `height` | Reserve the right space so the page doesn't jump. |
| `fill` | Fill the parent box instead (the parent needs `position` set). |
| `sizes` | How wide the image will appear, so a suitable file is chosen. |
| `preload` | Load early, for the big image at the top. |

### `scripts/make_images.py`

You only need this to change the artwork (`pip install pillow`, then `python3 scripts/make_images.py`).

- `ART` gives each movie two background colours, an accent colour and a scene type.
- **`rgb(h)`** turns `"#ff0000"` into `(255, 0, 0)`.
- **`mix(a, b, t)`** blends two colours. `t` runs from 0 (all `a`) to 1 (all `b`).
- **`draw(...)`** paints a gradient, adds the shapes for the scene and smooths the result.
- **`circle(...)`** (inside `draw`) draws a circle from its centre and radius.
- **`ridge(...)`** (inside `draw`) draws a jagged line of hills.
- The final loop saves a poster and a backdrop for each movie.

## 9. Styling: `app/globals.css`

The numbered comments in the file match this list.

1. **Colours** are CSS variables. Change `--accent` once and it changes everywhere.
2. **Basics** reset default spacing and set fonts. `clamp()` scales the main heading with the screen.
3. **Navbar** uses flexbox, and `position: sticky` keeps it at the top.
4. **Banner**: `object-fit: cover` crops the image to fit, and `::after` adds a dark fade so text is readable.
5. **Buttons and fields** share one look.
6. **Movie cards** use CSS Grid: as many columns as fit on small screens, four on wide ones. Cards lift on hover.
7. **Details page** has two columns, becoming one below 700px wide.

## 10. Try changing it

- **Add a movie:** add an object to `movies`, then add its two images with matching names (or add a line to `ART` and run the script).
- **Use your own pictures:** replace the files, keeping the names. Use images you have the right to use.
- **Change the site name:** edit `layout.js` and `Navbar.js`.
- **Add a real movie API later:** replace the contents of `data/movies.js` with data fetched from the service. Components that import `movies` directly would need to receive it as a prop or fetch it.

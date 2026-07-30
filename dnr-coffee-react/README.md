# D N R SIRI MANE COFFEE — React Website

A React rewrite of the site, wired up to the Express API in `server.js`.

## Structure

```
dnr-coffee-react/
├── server.js          # Your original Express API (unchanged)
├── package.json        # Server dependencies
├── public/             # Built React app lands here (server.js serves this folder)
└── client/             # React source (Vite)
    └── src/
        ├── App.jsx
        └── components/
            ├── Navbar.jsx
            ├── Hero.jsx
            ├── About.jsx
            ├── Menu.jsx
            ├── Reviews.jsx
            ├── Contact.jsx
            └── Footer.jsx
```

## Run it for real (production-style)

```bash
# 1. Install server deps
npm install

# 2. Build the React app straight into /public
npm run build:client

# 3. Start the Express server
npm start
```

Visit **http://localhost:3000** — you'll see the React site, backed by your existing API
(`/api/menu`, `/api/reviews`, `/api/reservations`).

## Develop with hot-reload

Run these in two terminals:

```bash
# Terminal 1 — API server
npm start

# Terminal 2 — React dev server (hot reload on :5173)
npm run dev:client
```

Vite's dev server proxies any `/api/*` request to `http://localhost:3000`, so the React app
talks to your real Express API even while you're editing components.

## What changed vs. the original

- Same visual design, same colors/fonts/layout — ported 1:1 into React components.
- Menu and reviews are still fetched from your API, now with loading skeletons and error states
  (the original page just silently failed on a fetch error).
- The reservation form is a controlled React form; it shows the server's actual error message
  if a submission is rejected (e.g. missing fields) instead of doing nothing.
- Nav links now work as a proper mobile menu (☰ toggle) below 768px, since anchor links inside a
  hidden nav weren't reachable on mobile in the original.

## Notes

- `cafeInfo` (address/phone/hours/rating) is duplicated as a constant in `App.jsx` so the header
  and hero render instantly without waiting on a fetch — update both `server.js` and `App.jsx`
  if those details ever change.
- No routing library is used; the page is a single scrolling view with smooth-scroll anchors,
  same as the original.

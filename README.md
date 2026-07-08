# Unity Title Group — MERN Stack

A conversion of the single-file HTML landing page into a MERN app:

- **MongoDB** — stores the three "What We Do" service panels (Title Insurance,
  Escrow Services, Title Searches) as documents instead of hardcoded HTML.
- **Express** — REST API (`/api/services`) that serves and manages that content.
- **React** (Vite) — recreates the hero and services sections as components,
  pixel-matching the original CSS/animations.
- **Node.js** — runs the Express server.

## Project layout

```
unity-title-mern/
  server/               Express + Mongoose API
    config/db.js
    models/Service.js
    routes/services.js
    seed.js             one-time script to load the 3 service panels
    server.js
    .env.example
  client/                React (Vite) frontend
    src/
      components/
        Hero.jsx
        Nav.jsx
        Services.jsx
        icons.jsx
      hooks/useReveal.js  (replaces the vanilla IntersectionObserver script)
      api/services.js
      App.jsx
      index.css           (styles ported 1:1 from the original <style> block)
    public/                add reference.png + unity-title-group.png here
```

## 1. Prerequisites

- Node.js 18+
- A MongoDB instance — local (`mongod`) or a free MongoDB Atlas cluster

## 2. Backend setup

```bash
cd server
cp .env.example .env      # edit MONGO_URI if you're using Atlas
npm install
npm run seed               # loads the 3 service panels into MongoDB
npm run dev                # starts the API on http://localhost:5000
```

## 3. Frontend setup

In a second terminal:

```bash
cd client
npm install
npm run dev                # starts React on http://localhost:5173
```

Vite is already configured to proxy `/api/*` requests to `http://localhost:5000`
(see `client/vite.config.js`), so the two servers talk to each other with no
extra CORS config needed in dev.

## 4. Add the images

Drop these two files into `client/public/`:

- `reference.png` — the hero background photo
- `unity-title-group.png` — the logo

## 5. Editing the service panels

Rather than editing JSX, update content by hitting the API (or a DB GUI like
MongoDB Compass):

```bash
# Update a panel
curl -X PUT http://localhost:5000/api/services/title-insurance \
  -H "Content-Type: application/json" \
  -d '{"heading": "Title Insurance", "paragraphs": ["..."], "bullets": ["..."]}'
```

## 6. Production build

```bash
cd client
npm run build      # outputs client/dist
```

Serve `client/dist` behind any static host, or add
`app.use(express.static('../client/dist'))` to `server.js` to serve it directly
from Express.

## Notes on what changed vs. the original single-file HTML

- The three service panels (previously hardcoded `<div class="service-panel">`
  blocks) are now MongoDB documents fetched via `GET /api/services`.
- The vanilla `IntersectionObserver` scroll-reveal script became the
  `useReveal` hook.
- The tab-switch script became `useState` in `Services.jsx`.
- The language-switch script became `useState` in `Nav.jsx`.
- All CSS/animations/breakpoints are unchanged — copied as-is into
  `client/src/index.css`.
- The `.hero-bottom` markup was completed to actually use the `.hero-right`,
  `.hero-call`, and `.scroll-hint` CSS rules that existed in the original
  stylesheet but had no matching HTML.

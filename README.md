# Steven's Fake Shop

Full-stack demo storefront for browsing products, managing a cart, and placing orders. The Express API and React UI are served together as one app; product and order data live in MongoDB Atlas.

<!-- Add a screenshot after deploy, e.g.:
![Fake Shop home page](docs/fakeshop-screenshot.png)
-->

**Live demo:** [https://fakeshop-3fbn.onrender.com/](https://fakeshop-3fbn.onrender.com/)

## What it does

- Browse and filter a product catalog
- Add items to a shopping cart (Redux client state)
- Submit orders with customer details
- View saved orders via the API-backed UI (persisted in MongoDB)
- REST endpoints for products and orders (`/api/products`, `/api/orders`)

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, Redux + Redux Thunk, React Router |
| Backend | Node.js, Express |
| Data | MongoDB Atlas via Mongoose |
| Hosting | Render Web Service (single process serves API + `build/`) |
| Config | `render.yaml`, environment variables (`DB`, optional `REACT_APP_API`) |

## How to run locally

### Prerequisites

- Node.js 18+ (or current LTS)
- A MongoDB Atlas cluster (or local MongoDB) and connection string

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create a `.env` in the project root (do not commit secrets):

```env
DB=mongodb+srv://USER:PASSWORD@CLUSTER/DB_NAME?retryWrites=true&w=majority
```

Optional:

```env
# Only needed if the React app talks to a different API host than this server
REACT_APP_API=http://localhost:5000
PORT=5000
```

In development, if `REACT_APP_API` is unset, the client defaults to `http://localhost:5000`. In production builds it defaults to same-origin (`""`), which matches the Express static + API setup.

### 3. Run

**API + React together (recommended for local UI work):**

```bash
npm run start:dev
```

- API: `http://localhost:5000`
- React (CRA): usually `http://localhost:3000`

**Production-style (build UI, then one Node process):**

```bash
npm run start:prod
```

Or separately:

```bash
npm run build
npm start
```

`npm start` runs `node server.js` and expects `build/index.html` to exist.

## API overview

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/products` | List products |
| `POST` | `/api/products` | Create a product |
| `DELETE` | `/api/products/:id` | Delete a product |
| `GET` | `/api/orders` | List orders |
| `POST` | `/api/orders` | Create an order |
| `DELETE` | `/api/orders/:id` | Delete an order |

## Project layout

- `server.js` — Express API, MongoDB models, static hosting of `build/`
- `src/` — React app (components, Redux store/actions)
- `public/` — CRA static assets
- `render.yaml` — Render service definition

## Notes for Render

- Build command: `npm run render-build` (or `npm install && npm run build`)
- Start command: `node server.js`
- Set `DB` to your Atlas connection string in the Render dashboard
- Atlas Network Access must allow Render (often `0.0.0.0/0` for free-tier demos)
- Free-tier services spin down when idle; the first request after sleep can be slow
- If the UI was built with a baked-in `REACT_APP_API`, rebuild after changing that value

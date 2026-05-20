# Mini Feature Modules

Four small, working React + Express features to practice breaking a task into steps and reading API/data flow end-to-end.

## Modules

| # | Route   | What it teaches                                        |
|---|---------|--------------------------------------------------------|
| 1 | `/form` | Controlled inputs, per-field validation, touched state |
| 2 | `/fetch`| `useEffect` + `fetch`, loading / error / success UI    |
| 3 | `/crud` | Full create / read / update / delete against REST API  |
| 4 | `/auth` | Register, log in, JWT in `localStorage`, protected route |

## Project layout

```
server/       Express API (in-memory storage, JWT auth) — port 4000
client/       React + Vite frontend — port 5173, proxies /api to server
```

## Run it

You need two terminals.

**Terminal 1 — server:**

```powershell
cd server
npm install
npm run dev
```

**Terminal 2 — client:**

```powershell
cd client
npm install
npm run dev
```

Then open <http://localhost:5173>.

## Notes

- All server state is in-memory: posts are seeded, users + accounts reset on every server restart.
- The JWT secret in [server/index.js](server/index.js) is hardcoded for learning purposes — never do this in real code.
- The Vite dev server proxies `/api/*` to `http://localhost:4000`, so the frontend code uses relative URLs.

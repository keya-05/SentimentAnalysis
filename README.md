# Pulse — Sentiment Feedback App

A small full-stack app for collecting user feedback with an instant sentiment
readout. Users register, log in, and submit feedback; the frontend analyzes
the sentiment of the text client-side (positive/negative/neutral, shown on an
animated gauge) and stores the raw feedback via the backend.

Live at: https://sentiment-analysis-kappa-black.vercel.app/

## Structure

```
FrontEnd/     React + Vite frontend
backend_ts/   Express + TypeScript API (MySQL) — the active backend
```

> There is no separate sentiment-analysis service — sentiment is computed
> in the browser using the [`sentiment`](https://www.npmjs.com/package/sentiment)
> lexicon library. The backend only handles auth and storing feedback text.

## Tech stack

- **Frontend:** React 18, Vite, React Router, `sentiment`
- **Backend:** Express 5, TypeScript, MySQL (`mysql2`), JWT auth (`jsonwebtoken`)

## Prerequisites

- Node.js 18+
- A running MySQL server

## Database setup

Create the database and the two tables the backend expects:

```sql
CREATE DATABASE IF NOT EXISTS mydb;
USE mydb;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE feedback (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  feedback TEXT NOT NULL
);
```

## Backend setup (`backend_ts`)

```bash
cd backend_ts
npm install
cp .env.example .env   # fill in DB_PASSWORD, JWT_SECRET, etc.
npm run dev             # runs on http://localhost:5000
```

Environment variables (`backend_ts/.env`):

| Variable       | Description                                              |
|----------------|-----------------------------------------------------------|
| `PORT`         | Port the API listens on (default `5000`)                  |
| `DB_HOST`      | MySQL host                                                 |
| `DB_USER`      | MySQL user                                                 |
| `DB_PASSWORD`  | MySQL password                                             |
| `DB_NAME`      | MySQL database name                                        |
| `JWT_SECRET`   | Secret used to sign JWTs                                   |
| `CORS_ORIGIN`  | Allowed frontend origin(s), comma-separated                |

## Frontend setup (`FrontEnd`)

```bash
cd FrontEnd
npm install
cp .env.example .env.local   # set VITE_API_URL to the backend URL
npm run dev                   # runs on http://localhost:3000
```

## API endpoints (`backend_ts`)

| Method | Path        | Auth              | Description                          |
|--------|-------------|-------------------|---------------------------------------|
| POST   | `/register` | —                 | Create a user: `{ username, password }` |
| POST   | `/`         | —                 | Log in: `{ username, password }` → `{ token }` |
| POST   | `/feedback` | `Bearer <token>`  | Submit feedback: `{ feedback }`       |

## Deployment

- **Frontend:** static build (`npm run build` → `dist/`). Includes config for
  both Vercel (`vercel.json`) and Netlify (`netlify.toml`) with SPA rewrites.
  Set `VITE_API_URL` to the deployed backend URL at build time.
- **Backend:** any Node host with a reachable MySQL instance. Set
  `CORS_ORIGIN` to the deployed frontend's URL so the browser isn't blocked.

## Demo login

For quickly trying the app without registering, use the "Use demo login"
link on the login page (or `demo` / `demo1234` directly), provided that
account exists in your database.

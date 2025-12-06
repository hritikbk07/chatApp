# Frontend UI (React + Tailwind)

Scaffolded frontend for your backend API.

## Features
- Vite + React
- TailwindCSS
- Auth flow (login/register) - stores token in localStorage
- Dashboard (GET /users/me)
- Admin users list and user detail pages (GET /users, GET /users/:id, DELETE /users/:id)

## Setup
1. Install dependencies:
```bash
npm install
```
2. Create `.env` file with:
```
VITE_API_BASE=http://localhost:5000/api
```
3. Run dev server:
```
npm run dev
```

## Notes
- This is a minimal scaffold. Adjust forms/validation/styles as needed.
- The auth implementation expects `POST /auth/login` to return `{ token }` or `{ accessToken }`.
- Adjust API paths in `src/utils/api.js` if your backend uses different routes.

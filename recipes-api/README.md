# Recipes API (NestJS)

## Setup
1. Copy `.env.example` to `.env` and fill your Auth0 data.
2. Install deps: `npm i`
3. Run: `npm run start:dev`

## Endpoints
- `GET /recipes` (public)
- `POST /recipes` (requires Bearer token from Auth0; `author` auto-filled from `sub`)

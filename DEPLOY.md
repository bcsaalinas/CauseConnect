# Deploy CauseConnect

CauseConnect is a React single-page app served by an Express API. The live site needs a Node.js host, MongoDB, and secret environment variables. GitHub Pages cannot run this stack: the previous Pages workflow copied unbuilt source files, and the API routes would still be missing.

The current public URLs are down:

- DigitalOcean preview: `https://plankton-app-q5a3a.ondigitalocean.app` returns HTTP 500
- GitHub Pages: `https://bcsaalinas.github.io/CauseConnect/` returns HTTP 404

## Recommended production path

1. Create a free MongoDB Atlas cluster and copy its connection string.
2. Create a Render web service from this repository, or apply `render.yaml`.
3. Set the environment variables below.
4. Deploy, then open `/api/health`. It should return `{ "ok": true, "mongo": "connected" }`.
5. Open the site, create an account, and confirm Directory, Contact, and login work over HTTPS.

Equivalent hosts: Railway, Fly.io, or DigitalOcean App Platform. Use the same build and start commands.

## Build and start

```bash
npm ci
npm run build
NODE_ENV=production npm start
```

- Build command: `npm ci && npm run build`
- Start command: `npm start`
- Health check: `/api/health`
- Node.js: 18 or newer

The production server listens on `PORT`, serves `public/dist`, and falls back to `index.html` for client routes.

## Required environment variables

| Name | Purpose |
| --- | --- |
| `NODE_ENV` | Set to `production` |
| `PORT` | Provided by the host |
| `MONGODB_URI` | Atlas or other MongoDB connection string |
| `JWT_SECRET` | Long random secret. Production refuses to start without it |
| `GLOBALGIVING_API_KEY` | Server-side GlobalGiving key. Never expose it in client code |
| `RATE_LIMIT_WINDOW_MS` | Optional. Rate-limit window in milliseconds. Default `900000` (15 minutes) |
| `RATE_LIMIT_MAX` | Optional. Max API requests per IP per window. Default `300`. `/api/health` is exempt |
| `AUTH_RATE_LIMIT_MAX` | Optional. Max login and signup attempts per IP per window. Default `20` |
| `CONTACT_RATE_LIMIT_MAX` | Optional. Max contact-form posts per IP per window. Default `8` |
| `PROXY_RATE_LIMIT_MAX` | Optional. Max GlobalGiving/Atlas proxy requests per IP per window. Default `120` |

Copy `.env.example` for local development. Do not commit `.env`.

The API returns HTTP 429 with a JSON body when a client exceeds these limits.

## Before the first public deploy

- Rotate the GlobalGiving API key if it was ever committed in `.env`.
- Confirm Atlas network access allows the host.
- Confirm the host terminates HTTPS. The app trusts the proxy in production.
- After deploy, check Home, Directory, SDGs, Contact, login, and signup on a phone-sized viewport.

## What not to use for the live app

GitHub Pages can host a static brochure, but it cannot run Express, JWT auth, MongoDB, or the GlobalGiving proxy. Keep Pages off unless the product is later split into a static frontend plus a separately hosted API.

# Payment Link

A web platform built for **Mansa Transfer** that lets merchants create payable products and share payment links or QR codes with customers, who then pay using Cameroon MTN or Orange Mobile Money.

- **Company:** Mansa Transfer
- **Developed by:** [Nfor Nde Nyambi](https://nde.ndetek.com)

A merchant signs up, lists a product with a price and photo, and gets back a public link and QR code. Anyone who opens that link can pay with mobile money and gets an emailed PDF receipt — no account needed on the customer side.

## Project Structure

A mono-repo with a Next.js client, a NestJS server, and Docker wiring to run both against Postgres:

```
mansa-transfers/
├── client/              # Next.js App Router
├── server/              # NestJS + Prisma
└── docker-compose.yml
```

## Architecture

```mermaid
flowchart LR
    Customer((Customer))
    Merchant((Merchant))

    subgraph Docker["Docker network"]
        Client["client\nNext.js App Router\n:3000"]
        Server["server\nNestJS API\n:5000"]
        DB[("PostgreSQL\nvia Prisma")]
    end

    MansaAPI["Mansa Transfer\nMobile Money API"]
    Mail["SMTP\n(email receipts)"]

    Merchant -->|signup / login / manage products| Client
    Customer -->|open payment link, pay| Client
    Client -->|SSR data fetching| Server
    Server --> DB
    Server -->|charge via MTN/Orange MoMo| MansaAPI
    Server -->|send PDF receipt| Mail
```

Pages are server-rendered: data is fetched inside Next.js server components and passed down, so there's no client-side loading spinner on first paint — `loading.tsx` skeletons only kick in for subsequent navigation, and `error.tsx` boundaries handle failures per route.

## Features

### Sign up (`/signup`)
First name, last name, email, phone (MTN or Orange), password — email and phone are validated for uniqueness in real time.

### Login (`/login`)
Email + password.

### Dashboard (`/dashboard`)
- List of products with image, price, quantity
- "Show Link & QR Code" → modal with QR code, public link, copy button, download-as-PNG
- "Add product" → title, price, image (required), description and quantity (optional — unlimited if left blank)

### Product payment page (`/product/:id`)
Public page reachable via the payment link. Shows product info and merchant contact details, collects the customer's name, email and mobile money number, and processes payment. On success: an invoice PDF is emailed to the customer, with a download button also shown on the page.

### Admin page (`/admin`)
Public stats dashboard (sales, products, payments) with bar/pie charts. Would be gated behind an admin role in a real production rollout — left open here for review purposes.

## Tech Stack

**Client** — Next.js (App Router), TypeScript, Tailwind CSS, Axios, React Hook Form + Zod.

**Server** — NestJS, TypeScript, Prisma ORM, PostgreSQL. Data model (see `server/prisma/schema.prisma`): `User → Product → Payment`, with products keyed uniquely per merchant and payments linked to the product that generated them.

## Running Locally

**Prerequisite:** Docker.

```bash
git clone git@github.com:ndenyambi/mansa-transfers.git
cd mansa-transfers
docker compose up -d
```

That one command builds and starts everything:

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:5000 |
| Prisma Studio | http://localhost:51212 |
| Swagger docs | http://localhost:5000/swagger |
| Swagger JSON | http://localhost:5000/swagger-json |

### Environment variables

`server/.env` (not committed — create your own):

```env
APP_URL=
DATABASE_URL=                 # postgresql://user:pass@postgres:5432/mansa-transfers?schema=public
JWT_SECRET=                   # any long random string
MANSA_BASE_URL=               # Mansa Transfer mobile-money API base URL
MANSA_CLIENT=                 # Mansa API client id
MANSA_SECRET=                 # Mansa API secret
MAIL_HOST=
MAIL_PORT=
MAIL_USER=
MAIL_PASSWORD=
MAIL_SENDER=
```

For local development, the project is wired to send mail through [Ethereal](https://ethereal.email) — a throwaway SMTP inbox for testing, not a real mailbox — so emails never leave your machine while developing. Point `MAIL_*` at your own Ethereal inbox (or a real SMTP provider) and rebuild the containers for changes to take effect.

**Note on the Mansa API:** the sandbox credentials used during development don't trigger real mobile-money charges — they return success responses directly without touching MTN/Orange networks.

## Design Decisions

- **SSR over client-side state management.** Rather than React Query/Zustand, pages fetch data server-side and pass it down as props — fewer loading states, faster first paint, with `loading.tsx`/`error.tsx` handling the rest.
- **Error handling** follows Next.js's own `error.tsx` route convention rather than a custom boundary.

## Deployment

**Live deployment:** this project runs on a Hostinger VPS via Docker — frontend, backend, Prisma Studio and Swagger docs are all reachable there (see the site's live links from the portfolio for current URLs).

### Deploying your own copy (Render / Railway free tier)

Since this is a stateful app (Postgres + a NestJS API), it isn't a fit for a static host — but either Render or Railway's free tier can run the whole stack from the existing `docker-compose.yml` with a few adjustments:

1. **Database:** provision a free Postgres instance (Render's free Postgres or Railway's Postgres plugin) and copy its connection string into `DATABASE_URL`.
2. **Server:** deploy `server/` as a Docker-based web service, pointing at its `Dockerfile`. Set the env vars listed above in the host's dashboard — never commit them.
3. **Client:** deploy `client/` as a second Docker-based web service, with `API_BASE_URL` pointing at the server's public URL instead of the internal Docker hostname used locally.
4. **Migrations:** run `npx prisma migrate deploy` against the hosted database as a one-off release step.
5. Free tiers on both platforms spin down idle services and expire free databases after a period — fine for a demo, not for production traffic.

## License

Developed for Mansa Transfer by [Nfor Nde Nyambi — Senior Software Engineer](https://nde.ndetek.com)

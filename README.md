# Lowkey-Reach

Lowkey-Reach is now split into two experiences:

- Marketing landing page at `/`
- Product app shell with auth and workspace routes (`/dashboard`, `/leads`, `/campaigns`, `/analytics`, `/settings`)

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Prisma + SQLite (local dev)
- Cookie-based session auth (server actions)

## Local Setup (D drive friendly)

1. Install dependencies

```bash
npm install
```

2. Copy environment template

```bash
copy .env.example .env.local
```

3. Make sure `.env.local` has:

```env
DATABASE_URL="file:./dev.db"
SESSION_SECRET="your-long-random-secret"
```

4. Generate Prisma client

```bash
npm run db:generate
```

5. Push schema to local SQLite database

```bash
npx prisma db push
```

6. Start app

```bash
npm run dev -- --port 5000
```

Open [http://localhost:5000](http://localhost:5000).

## Auth Flow

- `GET /sign-up`: create account + workspace
- `GET /sign-in`: sign in
- Successful auth redirects to `/dashboard`
- Product routes in `app/(app)` are protected via `requireAuth()`

## Implemented Product Foundation

- Prisma schema for users, workspaces, leads, campaigns, sequence steps, send/reply/meeting events, and usage metrics.
- Server-side auth actions:
  - `signUpAction`
  - `signInAction`
  - `signOutAction`
- Session cookie utilities with HMAC signing.
- Protected app layout and starter pages:
  - `/dashboard`
  - `/leads`
  - `/campaigns`
  - `/analytics`
  - `/settings`

## Next Build Targets

1. Leads CRUD + CSV import UI + parser
2. Campaign builder (sequence step editor)
3. AI message generation endpoint and draft review UI
4. Send queue worker and provider integration
5. Inbox/reply ingestion and meeting tracking
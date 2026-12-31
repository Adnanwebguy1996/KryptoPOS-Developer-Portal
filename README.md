# KryptoPOS Developer Portal

An independent Next.js portal for developers integrating KryptoPOS payment capabilities into their own applications.

## Developer platform foundation

- Supabase email/password registration and sign-in using server-managed cookie sessions.
- Protected developer dashboard.
- Per-user API key creation, scoped permissions, one-time secret reveal and revocation.
- API key secrets are generated on the server; only SHA-256 hashes are stored.
- Versioned API health route and a payment endpoint that fails closed until the real payment engine is connected.
- Database migration with row-level security and per-user credential isolation.

## Required environment

Configure these values in Vercel for the developer portal project and in `.env.local` for local development:

- `NEXT_PUBLIC_SUPABASE_URL`: URL for the existing `kryptopos-prod` Supabase project.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: its publishable key.
- `SUPABASE_SECRET_KEY`: server-only Supabase secret key used to validate API credentials on public API requests. Never add a `NEXT_PUBLIC_` prefix.
- `NEXT_PUBLIC_SITE_URL`: actual portal origin.

The Supabase secret key must never be committed to GitHub or exposed to the browser.

## Database setup

Apply `supabase/migrations/20261231100000_developer_api_keys.sql` to the `kryptopos-prod` project. It creates the API-key table and row-level security policies. Do not enable public access to raw API-key hashes.

## Local development

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

## API status

- `GET /api/v1/health` reports the developer API foundation status.
- `POST /api/v1/payments` validates the bearer API key and scope, then deliberately returns `503 payment_engine_not_connected` until the real KryptoPOS payment engine adapter, custody model, supported assets and settlement behavior have been verified.
- Webhook registration and delivery are not active yet. Do not claim a payment is confirmed based on a browser redirect.

## Security

- Keep Supabase secret keys, payment-engine credentials, webhook signing material and wallet secrets server-side.
- Enforce row-level security for developer data.
- Store API-key hashes, never raw secrets.
- Reveal new API secrets once and support revocation.
- Payment creation must use idempotency keys and server-side payment status.
- Webhook delivery must use signatures, timestamps, replay protection, retries and delivery logs.

## Deployment

This project must remain linked to `Adnanwebguy1996/KryptoPOS-Developer-Portal`, separate from the Krypto-Schweiz repository.

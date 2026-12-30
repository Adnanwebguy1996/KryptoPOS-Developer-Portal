# KryptoPOS Developer Portal

An independent Next.js portal for developers integrating KryptoPOS payment capabilities into their own applications.

## Current implementation

- Responsive developer portal landing page.
- Documentation overview and guides for quickstart, security, payment lifecycle and webhooks.
- Shared documentation page layout and responsive design system.
- Page metadata, Open Graph defaults, robots and sitemap routes.
- Baseline security response headers.
- TypeScript validation script and GitHub Actions build workflow.

## Important API status

This repository is the developer portal foundation. It is not yet connected to a production payment API and does not currently issue real developer credentials, create payments or verify payment status.

Do not treat the documentation as a live endpoint contract. The API base URL, authentication format, request/response schemas, supported assets, payment states, settlement behavior and webhook signature format must be confirmed against the actual KryptoPOS payment engine before implementation.

## Local development

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Validation

```bash
npm run typecheck
npm run build
```

GitHub Actions runs the type-check and production build on pushes and pull requests targeting `main`.

## Environment

Copy `.env.example` to `.env.local` for local configuration. Set `NEXT_PUBLIC_SITE_URL` to the actual portal origin when the Vercel project and production domain are ready. Do not add secrets to this public variable.

## Planned platform milestones

1. Review the existing KryptoPOS payment engine and agree on the public API contract.
2. Confirm the custody, payment routing and settlement model.
3. Implement developer registration, organizations and tenant isolation.
4. Implement scoped API credentials with hashed storage, one-time reveal, rotation and revocation.
5. Implement payment endpoints with idempotency and server-side verification.
6. Implement signed webhooks, replay protection, retries and delivery logs.
7. Publish verified API reference material and integration examples.

## Security baseline

- Keep service-role credentials, API secrets, wallet private keys and signing secrets server-side.
- Never treat a browser redirect as proof that a payment succeeded.
- Enforce tenant isolation and authorization on every server-side operation.
- Store only cryptographic hashes of API secrets and reveal new secrets once.
- Verify webhook signatures and timestamps before processing.
- Make payment creation and webhook processing idempotent.

## Deployment

Create a dedicated Vercel project linked to this repository:

`Adnanwebguy1996/KryptoPOS-Developer-Portal`

Use the repository root as the project root. Do not connect this project to or deploy it from the separate Krypto-Schweiz repository.

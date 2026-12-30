# KryptoPOS Developer Portal

Independent developer portal for integrating KryptoPOS payment capabilities into third-party websites and applications.

## Current status

This repository contains the initial portal foundation: a Next.js application, a responsive landing page, a documentation entry page, and project setup files. It is not yet connected to a live payment API and does not issue real API credentials or confirm payments.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

## Planned milestones

1. Review the existing KryptoPOS payment engine and define the public API contract.
2. Confirm the payment custody and settlement model before implementing payment creation.
3. Add developer registration and tenant isolation.
4. Implement scoped API keys with hashed storage, one-time reveal, rotation and revocation.
5. Implement payment endpoints with idempotency and server-side payment verification.
6. Add signed webhooks, replay protection, retries and delivery logs.
7. Publish complete API reference and SDK examples.

## Security baseline

- Never expose service-role credentials, wallet private keys or signing secrets in browser code.
- Never treat a browser redirect as proof that a payment succeeded.
- Enforce tenant isolation and authorization on every server-side operation.
- Store only cryptographic hashes of API secrets; reveal a new secret once.
- Sign webhook deliveries and verify signatures with timestamp tolerance.
- Make payment creation and webhook processing idempotent.

## Deployment

Deploy this repository as its own independent Vercel project. Do not link it to or deploy from the Krypto-Schweiz repository.

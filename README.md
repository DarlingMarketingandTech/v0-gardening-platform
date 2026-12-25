# v0-gardening-platform

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app).

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_IEkb0I5i2w59YKTVL1PfDNRpBcTS)

## Getting Started

Install dependencies, then run the development server on **port 3005** (documented convention for this repo):

```bash
npm install
npm run dev:3005
```

You can also use `npm run dev -- --port 3005`, `yarn dev --port 3005`, or `pnpm dev -- --port 3005` if needed.

Open [http://localhost:3005](http://localhost:3005) in your browser. The marketing home is `/`; the main in-app experience is **`/my-garden`** (Today, Garden, Log, Guide).

For product scope and agent guardrails, see **`AGENTS.md`** and **`docs/PRODUCT_GUARDRAILS.md`**.

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.

[![Open in Kiro](https://pdgvvgmkdvyeydso.public.blob.vercel-storage.com/open%20in%20kiro.svg?sanitize=true)](https://v0.app/chat/api/kiro/clone/DarlingMarketingandTech/v0-gardening-platform)

## Who can open the live app

The deployed app is locked. Visitors are sent to its short demo on darlingmartech.com; a pass made by the owner opens the full app and is kept in a cookie. The lock is in `app-gate.ts` and `proxy.ts`. Local development is not locked.

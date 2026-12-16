# void.

A quiet, dark web space for moments of anxiety: write it out, breathe, ground yourself, or talk it through.

**Live: [the-void-space.vercel.app](https://the-void-space.vercel.app)**

## Status

An early project, no longer actively maintained. The live site is the frontend only, because the API server is not deployed. Chat and Diary are offline there and say so. Breathe, Ground, Letter, Manifest, Mood and the SOS helplines work without it.

## What's in it

- **Chat:** talk to the void. Replies come from an OpenAI model with a supportive, mental-health-aware system prompt.
- **Diary:** private entries, locked behind an encryption key only you know. The key cannot be recovered if lost.
- **Breathe:** a guided breathing screen.
- **Ground:** the 5-4-3-2-1 grounding exercise.
- **Letter:** write an unsent letter, then release it back to the void.
- **Manifest:** send a message to your future self, delivered in a week, a month or a year.
- **SOS:** one tap to "You are not alone" with ways to reach real help. The void is not a substitute for professional care.
- **Ambient mode:** a still, dark screen for when you just want to sit.

## Stack

- Frontend: React, TypeScript, Vite, Tailwind, deployed on Vercel (`artifacts/void-app`)
- API: Express 5 with an OpenAPI spec and generated Zod/React clients (`artifacts/api-server`, `lib/*`)
- Database: PostgreSQL with Drizzle ORM
- Auth: Clerk
- Monorepo: pnpm workspaces, Node.js 24, TypeScript 5.9

## Run it locally

```bash
pnpm install
pnpm --filter @workspace/api-server run dev    # API on port 5000, needs DATABASE_URL
pnpm run typecheck                             # typecheck every package
```

The API needs `DATABASE_URL` (a Postgres connection string) and its OpenAI and Clerk keys set in the environment.

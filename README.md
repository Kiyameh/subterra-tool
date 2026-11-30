# subterra-tool

Single-tenant caving club database tool. One Next.js deploy per club, one MongoDB database per deploy. Version 2.x rewrite.

## Setup

```bash
npm install
npm run dev
```

App Router lives in `src/app`. Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint          # ESLint
npm run lint:fix
npm run format        # Prettier + Tailwind class sort
npm run format:check
npm run typecheck     # tsc --noEmit
npm test              # Vitest (jsdom)
npm run test:watch
npm run test:coverage
npm run check         # lint + format:check + typecheck + test
```

Package manager: **npm** only (not yarn, pnpm, or bun).

Data, auth, and domain models are added per phase. Copy `.env.example` to `.env.local` when those variables exist.

## Deploy

Vercel, one project per club. Preview: skill `deploy-to-vercel` or a git-connected preview. Production: the linked git branch.

## Agents

Cursor harness: `.cursor/`. Product rules: `.cursor/rules/project-rules.mdc`. OpenSpec only when asked.

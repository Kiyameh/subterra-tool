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

Copy `.env.example` to `.env.local` and fill MongoDB and Firebase there. Never commit `.env.local`.

### MongoDB

- `MONGODB_URI`: Atlas SRV connection string (`mongodb+srv://…`). Server-only; never `NEXT_PUBLIC_`.
- `MONGODB_DB`: database name for **this** deploy (local/dev often `desarrollo`). Isolation is the database name, not query filters.

On Inicio, **Comprobar conexión** pings that database and shows its name. Automated tests do not call Atlas.

### Firebase Authentication

Google sign-in is available in the header (**Entrar con Google** / **Salir**). It is not required to use Inicio or the Mongo ping. Identity is client-only in this phase (no Admin SDK, no membership check).

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

In the Firebase console, enable Google as a sign-in provider and add `localhost` (plus the club domain) to authorized domains. Automated tests mock the SDK.

## Deploy

Vercel, one project per club. Preview: skill `deploy-to-vercel` or a git-connected preview. Production: the linked git branch.

## Agents

Cursor harness: `.cursor/`. Product rules: `.cursor/rules/project-rules.mdc`. OpenSpec only when asked.

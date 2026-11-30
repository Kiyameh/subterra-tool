---
title: Optimize Tabler icon imports
impact: MEDIUM
impactDescription: avoids pulling unused icons; Tabler is the only icon set in this repo
tags: perf, icons, tabler, tree-shaking, imports
---

## Optimize Tabler icon imports

This project uses `@tabler/icons-react` only. Do not import `lucide-react`.

**Incorrect:**

```tsx
import { Check, Menu } from "lucide-react"
```

**Correct:**

```tsx
import { IconCheck, IconMenu2, IconSearch } from "@tabler/icons-react"
```

Enable Next.js package import optimization so barrel imports stay cheap:

```ts
// next.config.ts
const nextConfig = {
  experimental: {
    optimizePackageImports: ["@tabler/icons-react"],
  },
}
```

Reference: [Vercel Package Import Optimization](https://vercel.com/blog/how-we-optimized-package-imports-in-next-js)

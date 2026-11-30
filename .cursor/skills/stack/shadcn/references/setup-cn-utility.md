---
title: Create the cn Utility Before Using Components
impact: CRITICAL
impactDescription: required by every shadcn/ui component for class merging
tags: setup, cn, clsx, tailwind-merge, utility, className
---

## Create the cn Utility Before Using Components

Every shadcn/ui component uses the `cn` utility to merge Tailwind classes. Missing this utility causes runtime errors in all components.

**Incorrect (missing cn utility):**

```typescript
// components/ui/button.tsx
import { cn } from "@/lib/utils"
// Error: Cannot find module '@/lib/utils'

export function Button({ className, ...props }) {
  return (
    <button className={cn("px-4 py-2", className)} {...props} />
  )
}
```

**Correct in this repo (already done):**

```typescript
// src/lib/utils.ts
export { cn } from "cn"
```

Do **not** replace this with a local `clsx` + `tailwind-merge` function. The `cn` package is the helper. Import it as `import { cn } from "@/lib/utils"`.

Reference: [shadcn/ui Manual Installation](https://ui.shadcn.com/docs/installation/manual)

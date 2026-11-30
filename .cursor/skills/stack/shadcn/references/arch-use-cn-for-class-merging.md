---
title: Use cn() for Safe Class Merging
impact: CRITICAL
impactDescription: prevents Tailwind class conflicts
tags: arch, cn, tailwind-merge, className, utilities
---

## Use cn() for Safe Class Merging

Always use `cn()` from `@/lib/utils` (`export { cn } from "cn"`) when combining classes. Direct string concatenation causes Tailwind class conflicts where later classes don't override earlier ones. Do not reimplement `cn` with `clsx` + `tailwind-merge`.

**Incorrect (string concatenation causes conflicts):**

```tsx
interface CardProps {
  className?: string
  variant?: "default" | "highlighted"
}

function Card({ className, variant }: CardProps) {
  const baseClasses = "rounded-lg border bg-card p-6"
  const variantClasses = variant === "highlighted" ? "bg-primary" : ""

  return (
    <div className={`${baseClasses} ${variantClasses} ${className}`}>
      {/* bg-card and bg-primary both in class string - unpredictable result */}
    </div>
  )
}
```

**Correct (cn() handles conflicts intelligently):**

```tsx
import { cn } from "@/lib/utils"

interface CardProps {
  className?: string
  variant?: "default" | "highlighted"
}

function Card({ className, variant }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-card p-6",
        variant === "highlighted" && "bg-primary text-primary-foreground",
        className
      )}
    >
      {/* tailwind-merge ensures bg-primary overrides bg-card */}
    </div>
  )
}
```

**How cn() works in this repo:**
1. Import `cn` from `@/lib/utils` (re-export of the `cn` package).
2. Pass conditionals and the consumer `className` last so overrides win.

Reference: [shadcn/ui Utilities](https://ui.shadcn.com/docs/installation/manual)

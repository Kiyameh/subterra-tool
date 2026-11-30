---
title: Extend Tailwind Theme for Custom Design Tokens
impact: HIGH
impactDescription: maintains design system consistency
tags: style, tailwind, theme, design-tokens, configuration
---

## Extend Tailwind Theme for Custom Design Tokens

Add brand colors and custom design tokens by extending the Tailwind theme rather than using arbitrary values. This creates reusable tokens and enables autocomplete.

**Incorrect (arbitrary values scattered):**

```tsx
function BrandedCard() {
  return (
    <Card className="bg-[#1a365d] border-[#2a4a7f]">
      <CardHeader>
        <CardTitle className="text-[#e2e8f0]">
          {/* Arbitrary values: no autocomplete, hard to maintain */}
          Dashboard
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-[#a0aec0]">Welcome to your dashboard</p>
      </CardContent>
    </Card>
  )
}
```

**This repo:** Tailwind v4. Tokens live in `src/app/globals.css` (`@theme inline`). Do **not** add `tailwind.config.js` `theme.extend`. Do not paste the deferred HSL brand table from the style-guide until a theme task.

**Correct (semantic shadcn tokens already in globals.css):**

```tsx
function BrandedCard() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Dashboard</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Welcome to your dashboard</p>
      </CardContent>
    </Card>
  )
}
```

**Benefits:**
- Semantic tokens from `globals.css`
- Dark/light follow the same variables
- No parallel `brand-*` scale until a theme task defines one

Reference: [Tailwind Theme Extension](https://tailwindcss.com/docs/theme#extending-the-default-theme)

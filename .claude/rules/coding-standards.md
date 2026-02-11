# Coding Standards

## Absolute Rules

1. NO inline style objects (`style={{ }}` is BANNED)
2. NO CSS Modules
3. Use Tailwind utilities + cn() for ALL styling
4. Imports flow DOWN the tree only - never sideways or up
5. Use @/ path alias for all src imports
6. Named exports for components (default export only for Storybook meta)
7. Storybook play functions are the PRIMARY test vehicle
8. Do NOT duplicate test coverage between .stories.tsx and .test.tsx
9. Use conventional commits (feat:, fix:, chore:, docs:, test:, refactor:)
10. Every component gets a .stories.tsx file

## Netlify Functions

- Use v2 format (default export + Config)
- Use @netlify/blobs with strong consistency
- Functions go in /netlify/functions/

## Data

- Calendar data keyed by UUID in Netlify Blobs
- All dates in "MM-DD" format for events
- lastAccessedAt updated on every read

# Calendar Printer

Printable wall calendar web app (11"x17") with customizable month colors,
multi-nation holidays (Nager.Date API), and personal events. Anonymous data
stored in Netlify Blobs via random UUIDs.

## Commands

- `pnpm dev` - Vite dev server (use with `netlify dev` for functions/blobs)
- `netlify dev` - Full local dev with Netlify platform emulation
- `pnpm build` - Production build
- `pnpm test` - All tests
- `pnpm test:unit` - Unit tests only (jsdom)
- `pnpm test:storybook` - Storybook interaction tests (Playwright browser)
- `pnpm test:coverage` - All tests with coverage
- `pnpm test:coverage:unit` - Unit coverage only
- `pnpm test:coverage:storybook` - Storybook coverage only
- `pnpm storybook` - Storybook dev server
- `pnpm typecheck` - Type checking
- `pnpm lint` - Linting
- `pnpm lint:fix` - Lint with auto-fix

## Stack

- TypeScript, React 19, Vite + @netlify/vite-plugin, pnpm
- shadcn/ui (Tailwind CSS v4), Phosphor Icons (@phosphor-icons/react)
- SWR for data fetching, useSWRMutation for mutations
- Netlify Functions v2 (default export + Config), Netlify Blobs
- Vitest (unit project: jsdom, storybook project: Playwright browser)
- Storybook 10 with @storybook/addon-vitest + msw-storybook-addon
- MSW v2 for API mocking (shared between Storybook + unit tests)
- Nager.Date API (https://date.nager.at/api/v3) for public holidays
- Husky + lint-staged for pre-commit hooks

## Project Structure

- Collocation pattern: pages and components each have their own components/, hooks/
- Pages live in folders: `/src/pages/landing-page/LandingPage.tsx`
- Page-specific components in page's `components/` folder
- Component-specific sub-components in component's `components/` folder
- IMPORTANT: Imports flow DOWN the tree only. A file can import from its own children
  or from shared ancestors (/src/components, /src/hooks). Never import sideways (siblings)
  or upward. A page cannot import from another page. A component cannot import from a
  sibling component at the same level.
- Shared code lives in /src/components or /src/hooks
- API code in /src/api/ with collocated MSW handlers in msw/ subdirs
- Netlify Functions in /netlify/functions/ using v2 format
- See docs/project-structure.md

## Styling Conventions

- IMPORTANT: Use Tailwind utilities + cn() function. NO inline style objects. NO CSS Modules.
- Use shadcn/ui primitives; don't duplicate them
- Custom styles via Tailwind utilities, CSS variables, or extending Tailwind config
- Colors passed as Tailwind CSS variables (e.g. --month-color) not inline styles
- The cn() utility from @/lib/utils merges classNames safely
- Print styles target 11"x17" via @media print. Always test print layout.
- See docs/component-conventions.md

## Component Conventions

- Every component: Component.tsx, Component.stories.tsx, Component.test.tsx
- Named exports for components; default export for Storybook meta only
- Functional components with hooks only
- Prefer early returns over nested conditionals
- Use @/ path alias for all src imports

## Testing Conventions

- IMPORTANT: Storybook play functions run as Vitest tests and produce coverage. Lean into this.
- Storybook stories (.stories.tsx) are the PRIMARY test vehicle for components:
  - Presentational stories: visual states, props variations (no play function needed)
  - Interaction stories: play functions test user behavior, assertions, MSW-mocked APIs
  - These ALL run as Vitest tests via `pnpm test:storybook` and produce coverage
- Unit tests (.test.tsx): ONLY for pure logic that has no visual representation:
  - Utility functions, data transformations, hook logic, grid computation
  - CAN mock hooks and child components
- IMPORTANT: If a play function already tests it, do NOT write a .test.tsx for it.
- Coverage reports: unit, storybook, combined (via separate pnpm scripts)
- See docs/testing-conventions.md

## Icons

- Phosphor Icons via @phosphor-icons/react for all icons
- Event types have default icons: birthday=Cake, anniversary=Heart, holiday=Flag, custom=Star
- Users can customize icons on individual events (Custom Calendar page only)
- Users can toggle showIcon per event to hide/show that event's icon
- Global showIcons toggle hides ALL icons at once (one control to turn all off/on)

## Holidays API

- Nager.Date v3: https://date.nager.at/api/v3
- GET /PublicHolidays/{year}/{countryCode} - holidays for a country/year
- GET /AvailableCountries - list of supported countries
- No API key needed, no rate limits
- Landing page: all-or-nothing per country. Custom calendar: individual toggling.

## Data Model

- CalendarData stored in Netlify Blobs, keyed by UUID
- Accessed via /c/:id route (shareable URL)
- lastAccessedAt updated on every read for expiry tracking
- Scheduled function deletes calendars inactive for 30+ days
- See docs/data-model.md

## Git Conventions

- Commits tell the story of building the project from the ground up
- Use conventional commits: feat:, fix:, chore:, docs:, test:, refactor:
- Pre-commit: lint-staged (eslint --fix on staged .ts/.tsx files)
- Pre-push: typecheck + full test suite

# Component Conventions

## File Structure

Every component folder contains:

- `ComponentName.tsx` - Component implementation
- `ComponentName.stories.tsx` - Storybook stories
- `ComponentName.test.tsx` - Unit tests (only if needed for pure logic)
- `components/` - Sub-components (optional)
- `hooks/` - Component-specific hooks (optional)

## Naming

- Components: PascalCase (`ColorPickerBar.tsx`)
- Hooks: camelCase with `use` prefix (`useCalendar.ts`)
- Types: PascalCase with descriptive suffix (`CalendarEvent`, `MonthColor`)
- Page components: `LandingPage.tsx`, `CustomCalendarPage.tsx`, `HowToPage.tsx`

## Exports

- Named exports for components: `export function Calendar() { ... }`
- Default export ONLY for Storybook meta objects
- Re-export from index files is NOT used (import directly from file)

## Styling

- Use Tailwind utilities via className
- Use `cn()` from `@/lib/utils` to merge classNames conditionally
- NO inline style objects (`style={{ color: "red" }}` is BANNED)
- NO CSS Modules
- Dynamic colors via CSS variables: set `--month-color` on parent, reference with Tailwind arbitrary values
- shadcn/ui components handle their own styling; extend via className prop

## Props

- Define props interface above the component
- Use destructuring in function signature
- Prefer explicit props over spreading `...rest`

# Project Structure

## Directory Layout

```
src/
  api/                    # API clients and MSW mocks
    calendars/            # Calendar CRUD
      calendars.ts        # API client functions
      calendars.types.ts  # TypeScript types
      msw/
        handlers.ts       # MSW handlers
        data/             # Fixture JSON files
    holidays/             # Nager.Date API
      holidays.ts
      holidays.types.ts
      msw/
        handlers.ts
        data/
    msw-handlers.ts       # Aggregates all handlers
    msw-browser.ts        # Browser MSW worker setup
  components/             # Shared components (used by multiple pages)
    ui/                   # shadcn auto-generated (managed by CLI)
    calendar/             # Calendar rendering
    holiday-picker/       # Country/holiday selection
    page-layout/          # App shell layout
  constants/              # Default values, config
  hooks/                  # Shared hooks
  lib/                    # Utilities (cn(), etc.)
  pages/
    landing-page/         # "/" route
    custom-calendar-page/ # "/c/:id" route
    how-to-page/          # "/how-to" route
  test/                   # Test setup files
netlify/functions/        # Netlify serverless functions
```

## Import Rules

Imports flow DOWN the tree, never sideways or up:

- A component can import from its own `components/` or `hooks/` (children)
- A component can import from `/src/components/`, `/src/hooks/`, `/src/lib/` (shared ancestors)
- A component CANNOT import from a sibling folder or another page
- Use `@/` path alias for all imports from src/

### Valid Examples

```
custom-calendar-page/CustomCalendarPage.tsx
  → imports from custom-calendar-page/components/color-picker-bar/ColorPickerBar.tsx  ✅ (child)
  → imports from @/components/calendar/Calendar.tsx  ✅ (shared ancestor)
  → imports from @/hooks/useCalendar.ts  ✅ (shared ancestor)

color-picker-bar/ColorPickerBar.tsx
  → imports from color-picker-bar/components/MonthColorSwatch.tsx  ✅ (child)
  → imports from @/components/ui/Button.tsx  ✅ (shared ancestor)
```

### Invalid Examples

```
color-picker-bar/ColorPickerBar.tsx
  → imports from event-editor/EventEditor.tsx  ❌ (sibling)

landing-page/LandingPage.tsx
  → imports from custom-calendar-page/components/...  ❌ (another page's component)
```

# Testing Conventions

## Testing Strategy

### Primary: Storybook Play Functions

Storybook stories with play functions are the PRIMARY test vehicle. They:

- Run as Vitest tests via `@storybook/addon-vitest`
- Produce coverage reports
- Test real user interactions in a real browser (Playwright)
- Can use MSW for API mocking via `msw-storybook-addon`

### Secondary: Unit Tests

Unit tests (`.test.tsx`) are ONLY for:

- Pure utility functions (data transformations, computations)
- Hook logic that has no visual output
- Grid calculation algorithms
- Date/string formatting helpers

### Rule: No Duplication

If a Storybook play function already covers it, do NOT write a unit test for the same thing.

## Running Tests

```bash
pnpm test                   # All tests (unit + storybook)
pnpm test:unit              # Unit tests only (jsdom)
pnpm test:storybook         # Storybook tests only (Playwright browser)
pnpm test:coverage          # All tests with coverage
pnpm test:coverage:unit     # Unit coverage report
pnpm test:coverage:storybook # Storybook coverage report
pnpm test:watch             # Watch mode
```

## MSW Mocking

### In Storybook

MSW handlers are registered via `msw-storybook-addon`. Use the `msw` parameter in stories:

```typescript
export const WithHolidays: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get("/api/calendars/:id", () => {
          return HttpResponse.json(mockCalendarData)
        }),
      ],
    },
  },
}
```

### In Unit Tests

MSW server starts in `src/test/setup.ts`. Default handlers from `src/api/msw-handlers.ts`.
Override per-test with `server.use(...)`.

## Coverage

Coverage targets: 80%+ combined (unit + storybook).
CI reports coverage on PRs via `vitest-coverage-report-action`.

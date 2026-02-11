# API Conventions

## Netlify Functions v2

All serverless functions use the v2 format with default export and Config:

```typescript
import type { Context } from "@netlify/functions"

export default async (req: Request, context: Context) => {
  // Handle request
  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" },
  })
}

export const config = {
  path: "/api/calendars",
  method: "POST",
}
```

## Netlify Blobs

Use strong consistency for all calendar data operations:

```typescript
import { getStore } from "@netlify/blobs"

const store = getStore({ name: "calendars", consistency: "strong" })
await store.setJSON(id, data)
const calendar = await store.get(id, { type: "json" })
```

## API Client Functions

Located in `/src/api/`. Each domain has:

- `domain.ts` - Client functions (fetch wrappers)
- `domain.types.ts` - TypeScript interfaces
- `msw/handlers.ts` - Mock handlers for testing
- `msw/data/` - Fixture JSON files

## Nager.Date API

Direct browser calls (CORS enabled):

- `GET https://date.nager.at/api/v3/AvailableCountries`
- `GET https://date.nager.at/api/v3/PublicHolidays/{year}/{countryCode}`

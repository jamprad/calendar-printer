# New API Endpoint

Creates a new Netlify Function v2 endpoint with associated types, client function, and MSW handler.

## Usage

When asked to create a new API endpoint, scaffold these files:

### 1. Netlify Function

`netlify/functions/{name}.mts`:

```typescript
import type { Context } from "@netlify/functions"
import { getStore } from "@netlify/blobs"

export default async (req: Request, context: Context) => {
  const store = getStore({ name: "calendars", consistency: "strong" })
  // Implementation here
  return new Response(JSON.stringify(result), {
    headers: { "Content-Type": "application/json" },
  })
}

export const config = {
  path: "/api/{path}",
  method: "{METHOD}",
}
```

### 2. Client Function

Add to the appropriate `src/api/{domain}/{domain}.ts` file.

### 3. Types

Add request/response types to `src/api/{domain}/{domain}.types.ts`.

### 4. MSW Handler

Add mock handler to `src/api/{domain}/msw/handlers.ts`.

### 5. Fixture Data

Add sample response JSON to `src/api/{domain}/msw/data/`.

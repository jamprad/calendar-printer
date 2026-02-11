# Data Model

## CalendarData

```typescript
interface CalendarData {
  id: string // UUID v4
  year: number // e.g. 2026
  showIcons: boolean // Global toggle: hide ALL event icons
  monthColors: MonthColor[]
  events: CalendarEvent[]
  createdAt: string // ISO 8601
  lastAccessedAt: string // ISO 8601, updated on every read
}
```

## MonthColor

```typescript
interface MonthColor {
  month: number // 0-11 (January = 0)
  color: string // Hex color, e.g. "#5F4B8B"
}
```

Default colors are PANTONE-inspired, defined in `src/constants/defaults.ts`.

## CalendarEvent

```typescript
interface CalendarEvent {
  id: string // UUID for tracking
  date: string // "MM-DD" format
  type: "holiday" | "birthday" | "anniversary" | "custom"
  label: string // Display text
  icon: string // Phosphor icon name (e.g. "Cake", "Heart", "Flag")
  showIcon: boolean // Per-event icon visibility
  enabled: boolean // Toggle visibility on calendar
  countryCode?: string // For holidays: "CA", "US"
  countryName?: string // For display: "Canada"
}
```

## Storage

- **Backend**: Netlify Blobs with strong consistency
- **Store name**: "calendars"
- **Key**: Calendar UUID
- **Value**: JSON-serialized CalendarData

## Expiry

- `lastAccessedAt` updated on every GET request
- Daily scheduled function deletes calendars where `lastAccessedAt` > 30 days ago
- Users can delete their calendar at any time via DELETE endpoint

## Access Pattern

- No authentication required
- Calendars accessible via random UUID URLs (`/c/:id`)
- Anyone with the link can view/edit
- UUID provides security through obscurity

# New Component

Creates a new React component with Storybook stories and optional test file.

## Usage

When asked to create a new component, scaffold these files:

### 1. Component File

`{path}/ComponentName.tsx`:

```typescript
import { cn } from "@/lib/utils"

interface ComponentNameProps {
  className?: string
}

export function ComponentName({ className }: ComponentNameProps) {
  return (
    <div className={cn("", className)}>
      {/* Implementation */}
    </div>
  )
}
```

### 2. Stories File

`{path}/ComponentName.stories.tsx`:

```typescript
import type { Meta, StoryObj } from "storybook"
import { ComponentName } from "./ComponentName"

const meta = {
  title: "{Category}/ComponentName",
  component: ComponentName,
} satisfies Meta<typeof ComponentName>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {},
}
```

### 3. Test File (only if pure logic exists)

`{path}/ComponentName.test.tsx`:
Only create if the component has pure logic (computations, transformations)
that cannot be tested via Storybook play functions.

### 4. Sub-component Directories (if needed)

- `{path}/components/` - for child components
- `{path}/hooks/` - for component-specific hooks

## Placement Rules

- Shared component (used by multiple pages): `/src/components/{name}/`
- Page-specific component: `/src/pages/{page}/components/{name}/`
- Sub-component: `{parent}/components/{name}/`

## Remember

- Named exports only (no default export for components)
- Use @/ path alias for all imports
- Use cn() for className merging
- NO inline style objects
- NO CSS Modules

import { calendarHandlers } from "./calendars/msw/handlers"
import { holidayHandlers } from "./holidays/msw/handlers"

export const handlers = [...calendarHandlers, ...holidayHandlers]

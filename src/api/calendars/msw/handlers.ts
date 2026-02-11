import { http, HttpResponse } from "msw"

export const calendarHandlers = [
  http.post("/api/calendars", () => {
    return HttpResponse.json({ id: "test-uuid", url: "/c/test-uuid" })
  }),
  http.get("/api/calendars/:id", () => {
    return HttpResponse.json({})
  }),
]

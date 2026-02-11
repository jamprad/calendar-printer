import { http, HttpResponse } from "msw"

export const holidayHandlers = [
  http.get("https://date.nager.at/api/v3/AvailableCountries", () => {
    return HttpResponse.json([])
  }),
  http.get("https://date.nager.at/api/v3/PublicHolidays/:year/:countryCode", () => {
    return HttpResponse.json([])
  }),
]

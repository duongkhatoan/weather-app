/** A successful lookup, already mapped out of the OpenWeather response shape. */
export type Weather = {
  /** City and country code as OpenWeather resolved them, e.g. "Johor, MY". */
  label: string
  city: string
  country: string
  /** The mockup's Description row, e.g. "Overcast clouds". */
  description: string
  temperature: number
  temperatureMin: number
  temperatureMax: number
  humidity: number
  feelsLike: number
  /** Observation time in the searched city's own timezone. */
  observedAt: string
}

/** One row of Search History. Keeps the resolved city/country so 🔍 can re-run the lookup. */
export type SearchRecord = {
  id: string
  label: string
  city: string
  country: string
  /** Epoch ms on the user's clock — when they ran the search, not when the weather was measured. */
  searchedAt: number
}

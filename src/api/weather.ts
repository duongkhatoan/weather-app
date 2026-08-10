import { capitalise, formatCityTime } from '../lib/format'
import type { Weather } from '../types/weather'

const ENDPOINT = 'https://api.openweathermap.org/data/2.5/weather'
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const REQUEST_TIMEOUT_MS = 10_000

export type WeatherErrorKind = 'not-found' | 'rejected' | 'rate-limited' | 'unavailable'

export class WeatherError extends Error {
  kind: WeatherErrorKind

  constructor(kind: WeatherErrorKind) {
    super(kind)
    this.name = 'WeatherError'
    this.kind = kind
  }
}

/** The slice of the OpenWeather "Current Weather Data" response this page uses. */
type WeatherResponse = {
  name: string
  dt: number
  timezone: number
  sys: { country: string }
  weather: { main: string; description: string }[]
  main: { temp: number; temp_min: number; temp_max: number; humidity: number; feels_like: number }
}

function toWeather(response: WeatherResponse): Weather {
  const { name, sys, weather, main, dt, timezone } = response

  return {
    label: `${name}, ${sys.country}`,
    city: name,
    country: sys.country,
    description: capitalise(weather[0]?.description ?? ''),
    temperature: Math.round(main.temp),
    temperatureMin: Math.round(main.temp_min),
    temperatureMax: Math.round(main.temp_max),
    humidity: main.humidity,
    feelsLike: Math.round(main.feels_like),
    observedAt: formatCityTime(dt, timezone),
  }
}

/** Country is optional — OpenWeather resolves a bare city name on its own. */
export async function fetchWeather(city: string, country: string): Promise<Weather> {
  const query = country.trim() ? `${city.trim()},${country.trim()}` : city.trim()
  const url = `${ENDPOINT}?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric`

  let response: Response
  try {
    // Without this a stalled request leaves the whole form disabled until the browser gives up.
    response = await fetch(url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
  } catch {
    throw new WeatherError('unavailable')
  }

  // A misspelt city, an unknown country code, and a city/country mismatch all come back as 404.
  if (response.status === 404) throw new WeatherError('not-found')
  // A missing, mistyped or not-yet-activated key all answer 401; saying "check your connection"
  // would send whoever is running this to look in entirely the wrong place.
  if (response.status === 401 || response.status === 403) throw new WeatherError('rejected')
  if (response.status === 429) throw new WeatherError('rate-limited')
  if (!response.ok) throw new WeatherError('unavailable')

  return toWeather(await response.json())
}

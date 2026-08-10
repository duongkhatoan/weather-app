const pad = (value: number) => String(value).padStart(2, '0')

/** Formats a date whose UTC fields already read as the wall-clock time we want to show. */
function formatWallClock(date: Date): string {
  const hours24 = date.getUTCHours()
  const suffix = hours24 < 12 ? 'am' : 'pm'

  const day = pad(date.getUTCDate())
  const month = pad(date.getUTCMonth() + 1)
  const year = date.getUTCFullYear()
  const hours = pad(hours24 % 12 || 12)
  const minutes = pad(date.getUTCMinutes())

  return `${day}-${month}-${year} ${hours}:${minutes}${suffix}`
}

/**
 * Observation time in the searched city's timezone: OpenWeather gives `dt` in UTC
 * plus the city's offset, so shifting by the offset makes the UTC fields the local ones.
 */
export function formatCityTime(unixSeconds: number, offsetSeconds: number): string {
  return formatWallClock(new Date((unixSeconds + offsetSeconds) * 1000))
}

/** Time a search was run, on the user's own clock. */
export function formatSearchTime(epochMs: number): string {
  const date = new Date(epochMs)
  return formatWallClock(new Date(epochMs - date.getTimezoneOffset() * 60_000))
}

/** OpenWeather returns lower-case descriptions like "overcast clouds". */
export function capitalise(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

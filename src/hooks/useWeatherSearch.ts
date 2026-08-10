import { useRef, useState } from 'react'
import { fetchWeather, WeatherError, type WeatherErrorKind } from '@/api/weather'
import type { Weather } from '@/types/weather'

export type SearchFailure = {
  kind: WeatherErrorKind
  query: string
}

function useWeatherSearch() {
  const [weather, setWeather] = useState<Weather | null>(null)
  const [failure, setFailure] = useState<SearchFailure | null>(null)
  const [isSearching, setIsSearching] = useState(false)

  // A newer search must not let an older reply land afterwards and overwrite it.
  const currentRequest = useRef(0)

  /** Resolves to the weather on success, or null if it failed or was superseded. */
  const search = async (city: string, country: string): Promise<Weather | null> => {
    const request = ++currentRequest.current
    setIsSearching(true)
    setFailure(null)

    try {
      const result = await fetchWeather(city, country)
      if (request !== currentRequest.current) return null
      setWeather(result)
      return result
    } catch (error) {
      if (request !== currentRequest.current) return null
      const kind: WeatherErrorKind = error instanceof WeatherError ? error.kind : 'unavailable'
      setWeather(null)
      setFailure({ kind, query: [city, country].filter(Boolean).join(', ') })
      return null
    } finally {
      if (request === currentRequest.current) setIsSearching(false)
    }
  }

  return { weather, failure, isSearching, search }
}

export default useWeatherSearch

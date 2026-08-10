import { useEffect, useEffectEvent, useRef, useState } from 'react'
import EmptyWeather from '@/components/EmptyWeather'
import ErrorBanner from '@/components/ErrorBanner'
import SearchForm from '@/components/SearchForm'
import SearchHistory from '@/components/SearchHistory'
import ThemeToggle from '@/components/ThemeToggle'
import WeatherCard from '@/components/WeatherCard'
import useSearchHistory from '@/hooks/useSearchHistory'
import useTheme from '@/hooks/useTheme'
import useWeatherSearch from '@/hooks/useWeatherSearch'
import { readSearchParams, writeSearchParams } from '@/lib/url'
import type { SearchRecord } from '@/types/weather'

const openedWith = readSearchParams()

function App() {
  const { theme, toggleTheme } = useTheme()
  const { weather, failure, isSearching, search, reset } = useWeatherSearch()
  const { records, addRecord, removeRecord } = useSearchHistory()

  const [city, setCity] = useState(openedWith.city)
  const [country, setCountry] = useState(openedWith.country)

  const runSearch = async (nextCity: string, nextCountry: string) => {
    const trimmedCity = nextCity.trim()
    const trimmedCountry = nextCountry.trim()
    setCity(trimmedCity)
    setCountry(trimmedCountry)
    if (!trimmedCity) return

    writeSearchParams({ city: trimmedCity, country: trimmedCountry })
    const result = await search(trimmedCity, trimmedCountry)
    if (result) addRecord(result)
  }

  const runOpenedSearch = useEffectEvent((nextCity: string, nextCountry: string) => {
    void runSearch(nextCity, nextCountry)
  })

  // A shared link carries the search, so run it once on arrival.
  const hasOpenedWithSearch = useRef(false)
  useEffect(() => {
    if (hasOpenedWithSearch.current || !openedWith.city) return
    hasOpenedWithSearch.current = true
    runOpenedSearch(openedWith.city, openedWith.country)
  }, [])

  const repeatSearch = (record: SearchRecord) => {
    setCity(record.city)
    setCountry(record.country)
    return runSearch(record.city, record.country)
  }

  const clearSearch = () => {
    setCity('')
    setCountry('')
    reset()
    writeSearchParams({ city: '', country: '' })
  }

  return (
    <div className="min-h-screen bg-(image:--app-bg) bg-cover bg-center bg-no-repeat text-body">
      <div className="mx-auto flex w-full max-w-175 flex-col px-4.5 py-4.75 sm:py-6.5 min-[736px]:px-0">
        {/* Page-scope control, so it sits on the page edge rather than inside the composition. */}
        <ThemeToggle theme={theme} onToggle={toggleTheme} className="mb-3 self-end" />

        <SearchForm
          city={city}
          country={country}
          onCityChange={setCity}
          onCountryChange={setCountry}
          onSubmit={() => runSearch(city, country)}
          onClear={clearSearch}
          isSearching={isSearching}
        />

        <main className="mt-34.75 rounded-[20px] border border-card-ring bg-surface px-5 pb-6 backdrop-blur-md sm:mt-28 sm:rounded-[40px] sm:px-10 sm:pb-10">
          {/* The key restarts the reveal on every new reading, not just on first mount. */}
          {failure ? (
            <ErrorBanner key={failure.query} failure={failure} />
          ) : weather ? (
            <WeatherCard key={weather.label} weather={weather} />
          ) : (
            <EmptyWeather />
          )}

          <div className="mt-5 sm:mt-6.5">
            <SearchHistory records={records} onSearch={repeatSearch} onDelete={removeRecord} isSearching={isSearching} />
          </div>
        </main>
      </div>
    </div>
  )
}

export default App

import { useEffect, useState } from 'react'
import { readJson, writeJson } from '../lib/storage'
import type { SearchRecord, Weather } from '../types/weather'

const STORAGE_KEY = 'weather-app:history'

const recordId = (city: string, country: string) => `${city}|${country}`.toLowerCase()

/** Stored JSON is outside our control, so it is checked rather than cast. */
function isSearchRecord(value: unknown): value is SearchRecord {
  const record = value as SearchRecord | null
  return (
    !!record &&
    typeof record.id === 'string' &&
    typeof record.label === 'string' &&
    typeof record.city === 'string' &&
    typeof record.country === 'string' &&
    typeof record.searchedAt === 'number'
  )
}

function readHistory(): SearchRecord[] {
  const stored = readJson<unknown>(STORAGE_KEY, [])
  return Array.isArray(stored) ? stored.filter(isSearchRecord) : []
}

function useSearchHistory() {
  const [records, setRecords] = useState<SearchRecord[]>(readHistory)

  useEffect(() => {
    writeJson(STORAGE_KEY, records)
  }, [records])

  // Each tab holds its own copy, and the effect above rewrites the whole list. Without this a
  // second tab would still be working from what it read at mount and would overwrite the first.
  useEffect(() => {
    const syncFromOtherTabs = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return

      setRecords((current) => {
        const next = readHistory()
        // Returning the existing reference makes React bail out, which stops the effect above
        // from firing and echoing the change straight back to the tab we just heard from.
        return JSON.stringify(next) === JSON.stringify(current) ? current : next
      })
    }

    window.addEventListener('storage', syncFromOtherTabs)
    return () => window.removeEventListener('storage', syncFromOtherTabs)
  }, [])

  /** Newest first; searching a place again moves it back to the top instead of duplicating it. */
  const addRecord = (weather: Weather) => {
    const entry: SearchRecord = {
      id: recordId(weather.city, weather.country),
      label: weather.label,
      city: weather.city,
      country: weather.country,
      searchedAt: Date.now(),
    }
    setRecords((current) => [entry, ...current.filter((record) => record.id !== entry.id)])
  }

  const removeRecord = (id: string) => {
    setRecords((current) => current.filter((record) => record.id !== id))
  }

  return { records, addRecord, removeRecord }
}

export default useSearchHistory

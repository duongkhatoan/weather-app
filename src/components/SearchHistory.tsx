import type { SearchRecord } from '../types/weather'
import HistoryItem from './HistoryItem'

type SearchHistoryProps = {
  records: SearchRecord[]
  onSearch: (record: SearchRecord) => void
  onDelete: (id: string) => void
  isSearching: boolean
}

function SearchHistory({ records, onSearch, onDelete, isSearching }: SearchHistoryProps) {
  return (
    <section className="rounded-3xl bg-surface p-[17px] sm:p-5">
      <h2 className="px-[3px] text-sm sm:px-1.5 sm:text-base">Search History</h2>

      {records.length === 0 ? (
        <p className="py-10 text-center text-sm text-label sm:py-14 sm:text-base">
          No searches yet. Search a city to begin.
        </p>
      ) : (
        <ol className="mt-[26px] flex flex-col gap-[18px]">
          {records.map((record) => (
            <HistoryItem
              key={record.id}
              record={record}
              onSearch={onSearch}
              onDelete={onDelete}
              isSearching={isSearching}
            />
          ))}
        </ol>
      )}
    </section>
  )
}

export default SearchHistory

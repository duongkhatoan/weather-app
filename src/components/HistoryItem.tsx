import { formatSearchTime } from '@/lib/format'
import type { SearchRecord } from '@/types/weather'
import SearchIcon from '@/components/icons/SearchIcon'
import TrashIcon from '@/components/icons/TrashIcon'

type HistoryItemProps = {
  record: SearchRecord
  onSearch: (record: SearchRecord) => void
  onDelete: (id: string) => void
  isSearching: boolean
}

const BUTTON_CLASS =
  'grid size-8.5 shrink-0 place-items-center rounded-full border border-pill-ring bg-pill text-pill-fg transition-opacity hover:opacity-70 disabled:opacity-40'

function HistoryItem({ record, onSearch, onDelete, isSearching }: HistoryItemProps) {
  // Hover lifts the row so the small buttons are easier to aim at. Deliberately no cursor-pointer:
  // the row itself does nothing, and promising otherwise would mislead.
  return (
    <li className="flex h-15 items-center gap-2.5 rounded-2xl bg-surface-row pl-2.5 pr-1.75 transition-shadow hover:inset-ring-1 hover:inset-ring-row-ring sm:pl-5.25 sm:pr-3.75">
      {/* Stacked on mobile, single row from sm up — matches both Figma frames. */}
      <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-4">
        <span className="truncate text-sm sm:text-base">{record.label}</span>
        <span className="shrink-0 text-[10px] text-faint sm:ml-auto sm:text-sm">
          {formatSearchTime(record.searchedAt)}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onSearch(record)}
        disabled={isSearching}
        aria-label={`Search ${record.label} again`}
        title="Search again"
        className={BUTTON_CLASS}
      >
        <SearchIcon className="size-4" />
      </button>

      <button
        type="button"
        onClick={() => onDelete(record.id)}
        aria-label={`Delete ${record.label} from history`}
        title="Delete"
        className={BUTTON_CLASS}
      >
        <TrashIcon className="size-4" />
      </button>
    </li>
  )
}

export default HistoryItem

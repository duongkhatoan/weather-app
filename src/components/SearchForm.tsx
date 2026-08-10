import type { FormEvent } from 'react'
import { cn } from '@/lib/cn'
import SearchField from './SearchField'
import CloseIcon from '@/components/icons/CloseIcon'
import SearchIcon from '@/components/icons/SearchIcon'
import SpinnerIcon from '@/components/icons/SpinnerIcon'

type SearchFormProps = {
  city: string
  country: string
  onCityChange: (value: string) => void
  onCountryChange: (value: string) => void
  onSubmit: () => void
  onClear: () => void
  isSearching: boolean
}

const BUTTON_CLASS =
  'grid size-10 shrink-0 place-items-center rounded-lg transition-opacity hover:opacity-80 sm:size-[60px] sm:rounded-[20px]'

function SearchForm({
  city,
  country,
  onCityChange,
  onCountryChange,
  onSubmit,
  onClear,
  isSearching,
}: SearchFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={isSearching}
      className="flex items-stretch gap-2.5 sm:gap-5"
    >
      <div className="flex h-10 min-w-0 flex-1 rounded-lg bg-field sm:h-15 sm:rounded-[20px]">
        <SearchField
          id="city"
          label="City"
          value={city}
          onChange={onCityChange}
          required
          className="flex-1 rounded-l-lg sm:rounded-l-[20px]"
        />
        <div className="my-2 w-px bg-divider sm:my-3" />
        <SearchField
          id="country"
          label="Country"
          value={country}
          onChange={onCountryChange}
          className="w-[34%] rounded-r-lg sm:rounded-r-[20px]"
        />
      </div>

      <button
        type="submit"
        disabled={isSearching}
        aria-label="Search"
        title="Search"
        className={cn(BUTTON_CLASS, 'bg-accent text-white')}
      >
        {isSearching ? (
          <SpinnerIcon className="size-5.75 sm:size-8.5" />
        ) : (
          <SearchIcon className="size-5.75 sm:size-8.5" />
        )}
      </button>

      <button
        type="button"
        onClick={onClear}
        aria-label="Clear"
        title="Clear"
        className={cn(BUTTON_CLASS, 'bg-field text-body')}
      >
        <CloseIcon className="size-5 sm:size-7" />
      </button>
    </form>
  )
}

export default SearchForm

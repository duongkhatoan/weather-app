import { cn } from '../lib/cn'

type SearchFieldProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  className?: string
}

/** A single labelled field inside the glass search bar. */
function SearchField({ id, label, value, onChange, required, className }: SearchFieldProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col justify-center px-[11px] sm:px-[22px]',
        // The input itself has no border, so the focus ring goes on the whole field.
        'focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-accent',
        className,
      )}
    >
      <label htmlFor={id} className="text-[8px] leading-none text-label sm:text-[10px]">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        autoComplete="off"
        className="w-full bg-transparent text-xs text-body outline-none sm:text-base"
      />
    </div>
  )
}

export default SearchField

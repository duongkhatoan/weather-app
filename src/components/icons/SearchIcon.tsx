import { cn } from '../../lib/cn'

type SearchIconProps = {
  className?: string
}

/** Ring plus a thick squared-off handle, matching the raster glyph in the Figma mockup. */
function SearchIcon({ className }: SearchIconProps) {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle cx="10.2" cy="10.2" r="6.1" strokeWidth={2.3} />
      <path d="M14.9 14.9 20.4 20.4" strokeWidth={3.2} />
    </svg>
  )
}

export default SearchIcon

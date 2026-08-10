import { cn } from '../../lib/cn'

type TrashIconProps = {
  className?: string
}

/** Solid bin with a lid bar and tab, matching the raster glyph in the Figma mockup. */
function TrashIcon({ className }: TrashIconProps) {
  return (
    <svg className={cn(className)} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9.8 4.1 10.45 2.9a1.1 1.1 0 0 1 .97-.58h1.16a1.1 1.1 0 0 1 .97.58l.65 1.2Z" />
      <rect x="3.2" y="4.6" width="17.6" height="2.5" rx="0.7" />
      <path d="M5.5 8.9h13l-1.02 10.3a2.1 2.1 0 0 1-2.09 1.9H8.61a2.1 2.1 0 0 1-2.09-1.9Z" />
    </svg>
  )
}

export default TrashIcon

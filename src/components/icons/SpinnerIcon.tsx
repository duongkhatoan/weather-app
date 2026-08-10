import { cn } from '../../lib/cn'

type SpinnerIconProps = {
  className?: string
}

function SpinnerIcon({ className }: SpinnerIconProps) {
  return (
    <svg
      className={cn('animate-spin', className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" opacity={0.3} />
      <path d="M21 12a9 9 0 0 0-9-9" />
    </svg>
  )
}

export default SpinnerIcon

import { cn } from '@/lib/cn'
import type { Theme } from '@/hooks/useTheme'
import MoonIcon from '@/components/icons/MoonIcon'
import SunIcon from '@/components/icons/SunIcon'

type ThemeToggleProps = {
  theme: Theme
  onToggle: () => void
  className?: string
}

/** Light and dark are day and night here — the backdrop is a sky — so the control says so. */
function ThemeToggle({ theme, onToggle, className }: ThemeToggleProps) {
  const nextSky = theme === 'dark' ? 'Day' : 'Night'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${nextSky.toLowerCase()} sky`}
      title={`Switch to ${nextSky.toLowerCase()} sky`}
      className={cn(
        'flex size-11 shrink-0 items-center justify-center rounded-full bg-field text-body transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-body sm:h-11 sm:w-auto sm:gap-2 sm:px-5 sm:text-base',
        className,
      )}
    >
      {theme === 'dark' ? <SunIcon className="size-4 sm:size-4.5" /> : <MoonIcon className="size-4 sm:size-4.5" />}
      <span className="hidden sm:inline">{nextSky}</span>
    </button>
  )
}

export default ThemeToggle

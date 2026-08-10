import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Joins class names and lets the last conflicting Tailwind utility win.
 * Without the merge, a `className` prop could not reliably override a component's own styles —
 * both classes would ship and the CSS source order would decide.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

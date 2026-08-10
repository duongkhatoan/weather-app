export type SearchParams = {
  city: string
  country: string
}

/** Reads the query the page was opened with, so a shared link reproduces the same search. */
export function readSearchParams(): SearchParams {
  const params = new URLSearchParams(window.location.search)
  return {
    city: params.get('city')?.trim() ?? '',
    country: params.get('country')?.trim() ?? '',
  }
}

/**
 * Keeps the address bar in step with what the page is showing.
 * `replaceState`, not `pushState`: repeated searches would otherwise fill the back stack.
 */
export function writeSearchParams({ city, country }: SearchParams): void {
  const params = new URLSearchParams()
  if (city) params.set('city', city)
  if (country) params.set('country', country)

  const query = params.toString()
  window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname)
}

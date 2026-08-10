import type { SearchFailure } from '../hooks/useWeatherSearch'

type ErrorBannerProps = {
  failure: SearchFailure
}

/** Each failure names what went wrong and what to do about it, rather than a generic apology. */
function describe({ kind, query }: SearchFailure) {
  switch (kind) {
    case 'not-found':
      return {
        title: 'Not found',
        body: `No weather data for “${query}”. Check the spelling, or use a country code like MY.`,
      }
    case 'rejected':
      return {
        title: 'Key rejected',
        body: 'Check that the API key is present and correct. A newly created key can take up to two hours to activate.',
      }
    case 'rate-limited':
      return {
        title: 'Request limit reached',
        body: 'Try again later, or check the API key quota for its current usage and limits.',
      }
    default:
      return {
        title: 'Search failed',
        body: 'Could not reach the weather service. Check your connection, then search again.',
      }
  }
}

/** Stands in for the weather block when a search comes back empty or the request fails. */
function ErrorBanner({ failure }: ErrorBannerProps) {
  const { title, body } = describe(failure)

  return (
    <section className="animate-reveal motion-reduce:animate-none px-1.5 pt-5 sm:px-2.5 sm:pt-11.5">
      <div role="alert" className="rounded-2xl bg-alert px-5 py-4 text-alert-fg sm:px-6 sm:py-5">
        <p className="text-sm font-bold sm:text-base">{title}</p>
        <p className="mt-1 text-xs sm:text-sm">{body}</p>
      </div>
    </section>
  )
}

export default ErrorBanner

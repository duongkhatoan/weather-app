/** First load, and after Clear — the card has no reading to show yet. */
function EmptyWeather() {
  return (
    <section className="animate-reveal motion-reduce:animate-none px-1.5 pt-5 sm:px-2.5 sm:pt-11.5">
      <h1 className="text-sm sm:text-base">Today&apos;s Weather</h1>
      <p className="mt-2 text-sm text-label sm:mt-3 sm:text-base">
        Enter a city to see its weather right now.
      </p>
    </section>
  )
}

export default EmptyWeather

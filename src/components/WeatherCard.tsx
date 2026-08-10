import weatherIcon from '@/assets/sun.png'
import type { Weather } from '@/types/weather'

type WeatherCardProps = {
  weather: Weather
}

function WeatherCard({ weather }: WeatherCardProps) {
  // OpenWeather's min/max is a spread across a city's stations, not across the day, and in practice
  // both equal the current reading — so this range almost never renders. See ASSUMPTIONS.md.
  const hasRange = weather.temperatureMin !== weather.temperatureMax

  return (
    <section className="relative animate-reveal motion-reduce:animate-none px-1.5 pt-5 sm:px-2.5 sm:pt-11.5">
      <img
        src={weatherIcon}
        alt=""
        className="pointer-events-none absolute -top-17 -right-8 w-39.25 sm:-top-23.75 sm:right-0 sm:w-75"
      />

      <h1 className="text-sm sm:text-base">Today&apos;s Weather</h1>

      <p className="mt-1.75 text-[72px] leading-[0.78] font-bold tracking-[-0.03em] text-temp sm:mt-4.5 sm:text-[118px]">
        {weather.temperature}°
      </p>

      {/* The mockup's Description row takes this slot whenever there is no range to show. */}
      <p className="mt-2.5 text-sm leading-tight sm:text-base">
        {hasRange
          ? `H: ${weather.temperatureMax}° L: ${weather.temperatureMin}°`
          : weather.description}
      </p>

      {/* Two columns on mobile; `sm:contents` flattens them into one row for desktop. */}
      <div className="mt-1.5 flex items-end justify-between gap-4 text-sm leading-tight text-subtle sm:mt-2.5 sm:items-center sm:justify-start sm:gap-x-6 sm:text-base">
        <span className="min-w-0 truncate font-bold" title={weather.label}>
          {weather.label}
        </span>

        {/* Negative margin lets the column rise alongside the temperature, as in the mockup. */}
        <div className="-mt-6.5 flex flex-col items-end gap-1.5 text-right sm:contents">
          <span className="sm:order-3 sm:whitespace-nowrap">Feels like {weather.feelsLike}°</span>
          <span className="sm:order-2 sm:ml-auto sm:whitespace-nowrap">
            Humidity: {weather.humidity}%
          </span>
          <span className="text-xs sm:order-1 sm:whitespace-nowrap sm:text-base">
            {weather.observedAt}
          </span>
        </div>
      </div>
    </section>
  )
}

export default WeatherCard

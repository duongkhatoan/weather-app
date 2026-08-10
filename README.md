# Today's Weather

A single-page weather lookup built for the Software Engineer (Frontend) test. Search a city, see
its current conditions, and keep a history of previous searches that can be replayed or removed.

Built from the Figma design supplied with the brief, in both its light and dark themes.

## Running it

Requires Node `^20.19.0 || >=22.12.0` — the range Vite 8 supports.

```bash
npm install
cp .env.example .env.local     # then paste your key into it
npm run dev
```

The app expects one environment variable:

```
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Get a free key at [openweathermap.org](https://openweathermap.org/api) — sign up, then copy the key
from **My API keys**. A newly created key can take up to two hours to activate; until it does, every
search returns "Key rejected".

```bash
npm run build      # type-check, then production build into dist/
npm run preview    # serve the production build
```

## What it does

- Search by city, with an optional country code. OpenWeather resolves a bare city name on its own.
- Results show the temperature, what it feels like, the conditions, humidity, and the observation
  time **in the searched city's timezone**.
- Search history persists across reloads. Each row can re-run its search or be deleted, and
  searching a place again moves it to the top rather than duplicating it.
- A failed search explains what to do next instead of only reporting failure.
- Light and dark themes: follows the system preference, including when it changes, until you
  pick a side — then it remembers that.
- The search is reflected in the URL (`?city=…&country=…`), so a result can be shared as a link and
  opening one runs the search automatically.

## Stack

| | |
|---|---|
| React 19 + TypeScript | |
| Vite 8 | build tooling |
| Tailwind CSS v4 | styling, via `@tailwindcss/vite` |
| clsx + tailwind-merge | the `cn` helper, so `className` props can override component styles |

No form library, no component library, no state management library — see
[ASSUMPTIONS.md](./ASSUMPTIONS.md) for why.

## Layout

```
src/
├── api/weather.ts          request + response mapping, typed errors
├── types/weather.ts        Weather, SearchRecord
├── lib/
│   ├── cn.ts               class merging
│   ├── format.ts           the two clocks, capitalisation
│   ├── storage.ts          localStorage that never throws
│   └── url.ts              search state in the query string
├── hooks/
│   ├── useWeatherSearch.ts request state
│   ├── useSearchHistory.ts history + persistence
│   └── useTheme.ts         theme + persistence
├── components/
│   ├── SearchForm.tsx      SearchField ×2, Search, Clear
│   ├── WeatherCard.tsx     the result
│   ├── ErrorBanner.tsx     failed searches
│   ├── EmptyWeather.tsx    before the first search
│   ├── SearchHistory.tsx   HistoryItem ×n, empty state
│   ├── ThemeToggle.tsx
│   └── icons/              one file per icon
├── App.tsx                 wiring only
└── index.css               theme tokens
```

### Theming

Both themes are driven by one set of semantic CSS variables in `index.css` — `--c-surface`,
`--c-temp`, `--c-pill-ring` and so on — read directly off the two Figma frames. Components reference
the tokens (`bg-surface`, `text-temp`) and never branch on the theme themselves, so switching is a
matter of swapping variable values. The background image is a variable too, so no JavaScript picks
it. A third theme would be one more CSS block and no component changes.

The class is applied at module load rather than in an effect, so a stored dark theme never flashes
light on first paint.

## Notes on the brief

The two supplied mockups disagree with each other in several places, and one line in the design
cannot be filled from the endpoint the brief specifies. Every such decision is recorded in
[ASSUMPTIONS.md](./ASSUMPTIONS.md), including the measurements behind them.

Two are worth knowing before reading the code:

- **The API key is readable in the built JavaScript.** Unavoidable for a page that calls the API
  from the browser, which is what the brief asks for. The free-plan key is rate limited and has no
  billing attached. [ASSUMPTIONS.md](./ASSUMPTIONS.md#5-implementation-notes) describes the
  serverless-proxy fix a real deployment would use.
- **`H: … L: …` from the design is not rendered.** The endpoint the brief names reports a spread
  across a city's weather stations, not across the day, and returns the same number for both in
  every one of the 23 locations tested. That line carries the mockup's Description row instead.

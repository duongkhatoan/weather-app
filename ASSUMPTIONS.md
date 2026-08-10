# Assumptions

Two mockups ship with the brief and they do not agree: the **wireframe** on page 1 lists the
information, the **Figma design** on pages 3–4 specifies the look. Where they conflict the
wireframe decides what appears and Figma decides how. Everything below is a decision one of them
left open, or a place where following either literally would have produced something broken.

Four are worth knowing before anything else:

- **`H: … L: …` is not rendered.** The endpoint the brief names cannot supply it — see §2.
- **The meta row shows Feels like** where the mockup repeats the condition — §1.
- **Label contrast was raised** above the mockup's, which failed WCAG AA at 1.94:1 — §4.
- **The API key ships in the bundle**, unavoidably for a browser-only page — §5.

## 1. Where the mockups disagree

**Temperature unit.** The wireframe reads `Temperature: 303.15°C ~ 306.15°C`. 303.15 is Kelvin, the
default unit of the OpenWeather response — the label is wrong, not the number. The app requests
`units=metric` and shows real Celsius.

**Date format.** Figma uses `01-09-2022 09:41am`, the wireframe `2021-03-16 03:15 PM`. Figma's
format is used throughout. `01-09` is ambiguous and is read as `DD-MM-YYYY`.

**Number of inputs.** Figma has one field, labelled *Country*. Requirement 2 asks for city **and**
country, so the requirement wins: two fields share one glass bar, styled after Figma.

**Clear button.** In the wireframe, absent from Figma. Added as a glass icon button beside Search,
which the wireframe pairs it with.

**Numbered history rows.** The wireframe numbers each row, Figma does not. Figma's appearance is
used, but the list is an `<ol>`: the order is real and assistive technology still announces
position, without markers the design lacks.

**Description row, and the slot it freed.** The wireframe lists both `Clouds` (`weather[0].main`)
and `Description: scattered clouds` (`weather[0].description`). Showing both repeats one fact: in
every location checked the short form sat inside the long one — `Rain` in `Light rain`, `Clear` in
`Clear sky`. The long form is kept, on the `H: … L: …` line that is otherwise always empty. Its old
slot now shows **Feels like**, which the reading does not otherwise carry and which diverged from
the measured temperature by 7°C in Singapore (33° against 40°).

## 2. What the API actually returns

**`temp_min` / `temp_max` are not the design's H and L.** OpenWeather documents them as the minimum
and maximum observed *at this moment* across a large urban area's weather stations — a spread
across space. The design's `H: 29° L: 26°` is a spread across time. Even if they differed, they
would answer a different question.

They also do not differ: checked against 23 locations — the ten largest megacities, mid-size cities
on five continents, three city districts, two mountain towns — the spread was exactly 0.0 every
time, Canillo in the Andorran Pyrenees included.

A real daily range needs `/data/2.5/forecast`, and needs computing: its 3-hourly entries are
equally flat, so the range comes from `Math.min`/`Math.max` over their `temp` values. That costs a
second request, and the resulting window spans two days — a search at 9pm would report tomorrow
afternoon's peak on a page titled "Today's Weather". Restricting it to today leaves late-evening
searches with one data point and no range. Since the requirements list Description and never
mention H/L, that line carries the Description. The range still renders if the values ever diverge.

**Country is optional.** OpenWeather resolves a bare city name on its own.

**One message covers three input mistakes.** A misspelt city, an unknown country code, and a valid
city paired with the wrong country all return `404 city not found`, so they share one "Not found".
Rejected keys, exhausted limits and network failures surface separately — "not found" would mislead
for any of them.

**Place names come back as OpenWeather has them.** `Da Nang` returns `Turan`, the colonial-era name
still in their dataset; `Haiphong` resolves but `Hai Phong` does not; `Phu Quoc` is absent.
Vietnamese diacritics do work. No alias table is kept, so the label always matches the data shown.

## 3. Behaviour the brief did not specify

**Two different clocks.** The observation time uses the searched city's timezone (`dt + timezone`),
because it says when the weather there was measured. Each history row uses the visitor's own clock,
because it says when they ran the search.

**Repeated searches do not duplicate.** Searching a place already in the history moves that row to
the top and updates its time.

**Clear only resets the inputs.** It empties both fields but leaves the reading or error, the URL
and the history in place. History rows have their own delete buttons.

**The search lives in the URL.** Every search writes `?city=…&country=…`, and opening such a link
fills the fields and runs it, so a reading can be shared. `replaceState` rather than `pushState`:
repeated searches would otherwise fill the back stack, and the link is identical either way.

**Reloading re-runs the search in the address bar,** moving that place back to the top of the
history. It follows from links being shareable.

**History is shared live between tabs.** Each tab holds its own copy and rewrites the whole list,
so a second tab would otherwise overwrite the first — reproduced, and it discarded three searches
silently. A `storage` listener keeps tabs in step, returning the existing array reference when
contents match so React bails out; without that the two tabs rewrite each other forever.

**History and theme persist in `localStorage`,** not cookies: no server reads either value, cookies
would ride along on every request including the 880 KB backgrounds, and 4 KB is tight for a list.

## 4. Deliberate deviations from the design

**Label contrast.** Figma sets the *City* / *Country* labels to `#00000066`. Against the rendered
glass bar that measures **1.94:1**, where WCAG AA wants 4.5:1 for small text. Raised to 70% light
and 75% dark, giving **4.57:1** and **4.55:1**.

**Focus states.** The mockups define none. Fields and the theme toggle take a 2px outline on focus;
without it a keyboard user cannot tell what is active, which fails WCAG 2.4.7.

**Interaction states.** Figma defines no hover, loading or empty state either. Buttons fade on
hover; the search button swaps its magnifier for a spinner mid-request; a history row shows a
hairline ring. A ring rather than a tint because the rows sit on a light glass card — even an
opaque white fill moved the rendered pixels by only 9 of 255. The row keeps `cursor: auto`: only
its buttons do anything.

**No skeleton while a search runs.** The card keeps the previous reading legible for the whole wait
— checked against a delayed request — so a skeleton would replace a usable answer with an outline
of one. The spinner and `aria-busy` report the work instead.

**The illustration does not change with the weather.** The API distinguishes nine conditions across
day and night; the design ships two illustrations, both containing rain, so neither fits "clear
sky". Figma uses one regardless: the artwork is decorative and the condition is stated in words.

**Its position differs on small screens.** Held where Figma puts it, the illustration overlaps the
"Today's Weather" heading by 29px at 320px — it is a fixed 157px while the card narrows, and the
mobile frame is drawn at 393px where that never shows. Shifting it 32px right clears the heading
down to 320px, at the cost of bleeding 11px past the card edge.

**Touch target.** The theme toggle is 44px to meet the minimum recommended tap size.

**History row date colour.** Figma's light frame uses `#000000` and its dark frame `#ffffff80` for
the same element. Each is followed exactly, but the inconsistency looks unintentional.

## 5. Implementation notes

**"Use AJAX"** is read as the general term for an asynchronous request that does not reload the
page, not a requirement for `XMLHttpRequest`. `fetch` is used, and the form calls `preventDefault()`
so submitting never navigates.

**Icons were redrawn.** The magnifier and bin in Figma are 96×96 PNGs (`RECTANGLE` nodes with an
image fill; the dark theme masks the same bitmap over a white rectangle). They cannot be recoloured
with CSS, which two themes require, so they are SVG paths matching the silhouettes and inheriting
`currentColor`.

**The large temperature is not type.** `26°` is a flattened `VECTOR`, so the typeface is
unrecoverable. Noto Sans Bold with negative tracking is close; a small difference in the
width-to-height ratio remains.

**No form or component library.** The form is two inputs, one `required` and one `preventDefault`.
React Hook Form would add indirection and complicate the URL syncing, since the field values must
live in `App` for sharing and replay. shadcn/ui earns its keep on dialogs, selects and comboboxes,
none of which this page has, and would add a second set of theme tokens. `cn` (clsx +
tailwind-merge) was adopted: a component accepting `className` cannot honour it without conflict
resolution.

**The API key ships in the bundle.** Vite inlines every `VITE_*` variable at build time — the
prefix is how Vite makes you declare a value public — so the key is readable in the JavaScript and
the network tab. Nothing avoids this in a page that calls the API from the browser, which is what
the brief asks for. The key is free-plan, rate limited and carries no billing, so the worst case is
a spent quota, and staying a static site keeps the project runnable in two commands.

For a real deployment the fix is a serverless function: the browser calls `/api/weather?city=…`,
the function reads `OPENWEATHER_API_KEY` from the server environment and forwards, passing the
upstream status through so the client keeps its 404 / 401 / 429 handling. That is a deployment
change rather than a frontend one, so it is described rather than built. Regenerate the key
afterwards.

# Assumptions

The brief asks for UI behaviour assumptions to be recorded separately. Everything below is a
decision that the brief or the mockups left open, or a place where following them literally would
have produced something broken.

Two mockups ship with the brief and they do not agree with each other:

- the **wireframe** on page 1 (plain HTML controls, labelled rows)
- the **Figma design** on pages 3–4 (glassmorphism, light and dark, desktop and mobile)

Where they conflict, the wireframe was treated as the list of information that must appear, and the
Figma file as the visual specification.

## 1. Where the mockups disagree

**Temperature unit.** The wireframe reads `Temperature: 303.15°C ~ 306.15°C`. 303.15 is not
Celsius, it is Kelvin — the default unit of the OpenWeather response. The label is wrong, not the
number. The app requests `units=metric` and shows real Celsius.

**Date format.** The Figma design uses `01-09-2022 09:41am`; the wireframe uses
`2021-03-16 03:15 PM`. The Figma format is used throughout. `01-09` is ambiguous, and is read as
`DD-MM-YYYY`.

**Number of inputs.** The Figma header has a single field labelled *Country*. Requirement 2 asks for
city **and** country. The requirement wins: two fields share one glass bar, styled after Figma.

**Clear button.** Present in the wireframe, absent from Figma. Added as a glass icon button beside
Search: the wireframe pairs the two, and the pairing reads as "run this search" / "start over".

**Numbered history rows.** The wireframe numbers each row (`1.`, `2.`, …); Figma does not. The Figma
appearance is used, but the list is an `<ol>` — the order is real (newest first) and assistive
technology still announces position, without adding markers the design does not have.

**Description row, and the slot it freed.** The wireframe lists both `Clouds` (the short
condition, `weather[0].main`) and `Description: scattered clouds` (`weather[0].description`).
Showing both turned out to repeat one fact twice: across every location checked, the short form
was contained in the long one — `Rain` inside `Light rain`, `Clouds` inside `Overcast clouds`,
`Clear` inside `Clear sky`. It is the same field at two levels of detail, not two facts.

So the long form is the one kept, and it takes the `H: … L: …` line, which is otherwise always
empty (see below). Its old place in the meta row now shows **Feels like**, which the reading does
not otherwise carry and which diverges from the measured temperature by as much as 7°C — 33° and
40° in Singapore on the day this was written. Deviating from the mockup here buys a fact the page
did not have, in a slot that was repeating one it already showed.

## 2. What the API actually returns

**`temp_min` / `temp_max` are not the design's H and L.** OpenWeather documents them as the minimum
and maximum temperature *observed at this moment* across the weather stations of a large urban area
— a spread across space, not across the day. The design's `H: 29° L: 26°` means today's high and
low, which is a spread across time. Even if the two fields differed they would answer a different
question: "the city centre is warmer than the suburbs right now", not "today peaks at 29°".

They also do not differ. Checked against 23 locations — the ten largest megacities, mid-size cities
across five continents, three city districts, and two small mountain towns — the spread was exactly
0.0 in every single case, including Canillo in the Andorran Pyrenees where a wide daily swing would
be expected. The endpoint reports one station reading and copies it into all three fields.

A real daily range is obtainable, but only from `/data/2.5/forecast`, and only by computing it:
that endpoint returns 3-hourly entries whose own `temp_min`/`temp_max` are equally flat, so the
range has to be derived with `Math.min`/`Math.max` over the entries' `temp` values. Doing so costs
a second request per search, and the resulting window spans two calendar days — searching at 9pm
would report tomorrow afternoon's peak on a page titled "Today's Weather". Restricting it to the
current day instead leaves late-evening searches with a single data point and no range at all.

Given the requirements list Description and never mention H/L, that line carries the Description
instead. The range still renders if the two values ever diverge.

**Country is optional.** OpenWeather resolves a bare city name on its own, so the country field is
not required.

**One error message covers three input mistakes.** A misspelt city, an unknown country code, and a
valid city paired with the wrong country all return `404 city not found`. They share the single
"Not found" message. Rejected API keys, exhausted request limits, and network failures each surface
separately, because "not found" would be misleading for any of them.

**Place names come back as OpenWeather has them, not as typed.** Searching `Da Nang` returns
`Turan` — the colonial-era name still held in their dataset. `Haiphong` resolves but `Hai Phong`
does not; `Phu Quoc` is absent entirely. Vietnamese diacritics (`Hà Nội`, `Đà Nẵng`) do work. No
alias table is maintained: the app displays what the provider resolved, so the label always matches
the data being shown.

## 3. Behaviour the brief did not specify

**Two different clocks.** The observation time is shown in the searched city's timezone
(`dt + timezone`), because it describes when the weather there was measured. The time on each
history row uses the visitor's own clock, because it describes when they ran the search.

**Repeated searches do not duplicate.** Searching a place already in the history moves that row to
the top and updates its time.

**Clear only resets the inputs.** It empties both fields but leaves the current result or error, URL,
and history in place. History rows have their own delete buttons.

**The search lives in the URL.** A successful or failed search writes `?city=…&country=…`, and
opening such a link fills the fields and runs the search, so a result can be shared. `replaceState`
is used rather than `pushState`: repeated searches would otherwise fill the back stack, and the
shared link is identical either way.

**Reloading re-runs the search in the address bar.** Because the URL carries the last search, a
refresh repeats it and moves that place back to the top of the history. This follows from links
being shareable, and keeps the page consistent with its own URL.

**History is shared live between tabs.** Each tab keeps its own copy and rewrites the whole list,
so without coordination a second tab would still be working from what it read when it opened and
would overwrite the first tab's searches — reproduced, and it silently discarded three of them. A
`storage` listener now keeps every open tab in step. It returns the existing array reference when
the contents match, which makes React bail out; without that the write it triggers would echo back
to the other tab and the two would rewrite each other forever.

**History and theme persist in `localStorage`.** Cookies were considered and rejected — this is a
static site with no server that reads either value, cookies would be attached to every request
including the 880 KB background images, and their ~4 KB ceiling is tight for a growing list.

## 4. Deliberate deviations from the design

**Label contrast.** Figma sets the *City* / *Country* labels to `#00000066` (40% black). Measured
against the rendered glass bar that is **1.94:1**, where WCAG AA requires 4.5:1 for small text.
Raised to 70% in light and 75% in dark, giving **4.57:1** and **4.55:1**.

**Focus states.** The mockups define none. Fields and the theme toggle take a 2px outline on
focus; without it a keyboard user cannot tell what is active, which fails WCAG 2.4.7.

**Interaction states the mockups do not cover.** Figma defines no hover, focus, loading or empty
state, so these were designed to fit rather than invented freely: buttons fade on hover, the search
button swaps its magnifier for a spinner while a request is in flight, and a history row shows a
hairline ring on hover. The ring rather than a background tint because the rows already sit on a
light glass card — measured, even a fully opaque white fill moved the rendered pixels by only 9 of
255, whereas a hairline echoes the border the main card already uses. The row deliberately keeps
`cursor: auto`: only its two buttons do anything, and a pointer cursor would promise otherwise.

**No skeleton while a search runs.** A skeleton replaces content with a placeholder, and here
there is usually content worth keeping: checked against an artificially delayed request, the
previous reading stays legible for the whole wait. Trading a usable answer for a grey outline of
one is a loss at any connection speed, and the slower the connection the longer that loss lasts.
The spinner in the search button reports the work instead, without moving the layout, and
`aria-busy` on the form says the same to assistive technology. The history's own search buttons
disable at the same moment, because on a phone the spinner sits above the fold and the row being
clicked may not.

On the connection this was built on the request returned in 110ms to 180ms across ten calls, fast
enough that a skeleton would have flashed rather than informed — but that is one machine on one
network, not something the app can assume.

**The weather illustration does not change with the weather.** The API distinguishes nine
conditions across day and night — eighteen icon codes — while the design ships two illustrations,
both of which contain rain. Neither fits "clear sky", so no honest mapping exists. Figma uses one
illustration regardless, and that is followed: the artwork is decorative and the actual condition
is stated in words beneath it.

**Its position differs from the mockup on small screens.** Figma keeps the illustration inside
the card. Held there, it overlaps the "Today's Weather" heading by 29px at 320px, because the
illustration is a fixed 157px while the card narrows with the viewport — the mobile frame is drawn
at 393px, where the collision does not appear. Shifting it 32px right clears the heading at every
width down to 320px. The cost is that it bleeds 11px past the card's edge, which reads as
deliberate against a glass panel, and it still stops 7px short of the viewport at 320px.

**Touch target.** The theme toggle is 44px tall to meet the minimum recommended tap size, rather
than matching the visual weight of surrounding text.

**History row date colour.** The Figma light frame uses `#000000` and the dark frame `#ffffff80` for
the same element. Each frame is followed exactly, but the inconsistency looks unintentional — light
gives the timestamp the same weight as the city name, dark does not.

## 5. Implementation notes

**"Use AJAX".** Read as the general term for an asynchronous browser request that does not reload
the page, not as a requirement to use `XMLHttpRequest` specifically. `fetch` is used, and the form
calls `preventDefault()` so submitting never navigates.

**Icons were redrawn.** The magnifier and bin in the Figma file are 96×96 PNGs (node type
`RECTANGLE` with an image fill; the dark theme masks the same bitmap over a white rectangle). They
cannot be recoloured with CSS, which the two themes require. They were redrawn as SVG paths that
match the original silhouettes and inherit `currentColor`.

**The large temperature is not type.** `26°` is a flattened `VECTOR` node, so the original typeface
is unrecoverable. Noto Sans Bold with negative tracking is close; a small difference in the
width-to-height ratio remains.

**No form or component library.** The form is two text inputs, one `required` attribute and one
`preventDefault`. React Hook Form would add indirection and make the URL syncing harder, since the
field values have to live in `App` for sharing and history replay to work. shadcn/ui was also
considered: its value is in Radix primitives for dialogs, selects and comboboxes, none of which
this page has, and it would introduce a second set of theme tokens alongside the ones taken from
Figma. `cn` (clsx + tailwind-merge) was adopted, because a component that accepts a `className`
prop cannot honour it reliably without conflict resolution.

**The API key ships in the bundle, and that is a considered choice rather than an oversight.**
Vite inlines every `VITE_*` variable at build time — the prefix is Vite's way of making you
declare that a value is public — so the key is readable in the JavaScript and in the network tab.
There is no way around this in a page that talks to the API from the browser: anything the browser
needs in order to send a request, the reader of that page can also see.

It is left this way here because the brief is a frontend test that asks for the weather to be
fetched from OpenWeatherAPI by the client, and never mentions a server. The key is on the free
plan, which is rate limited and carries no billing, so the worst outcome is a spent quota. Keeping
the project a pure static site also keeps it runnable in two commands, which matters more for
something meant to be read and run than the exposure does.

The fix, for a real deployment, is to move the request behind a serverless function: the browser
calls `/api/weather?city=…`, the function reads `OPENWEATHER_API_KEY` from the server environment
(no `VITE_` prefix, so it is never bundled) and forwards to OpenWeather, passing the upstream
status through so the client keeps its 404 / 401 / 429 handling. That is a deployment change, not
a frontend one, so it is described here rather than built.

Whoever runs this should regenerate the key afterwards.

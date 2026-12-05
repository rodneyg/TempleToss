# Reading Temple Toss usage

Temple Toss measures use with Vercel Web Analytics, the tool the game already uses. It sets no cookies, stores nothing on the player's device, and sends no names, scores or IP addresses.

## Turn it on (once)

1. In the Vercel project, open Analytics and click Enable.
2. In `index.html`, uncomment the single `<script id="vercel-analytics" ...>` tag. Merge that change.

Until both steps are done, the game sends nothing and there is no number to read.

## How to read the number

- Weekly actives: Vercel Analytics, Visitors, date range Last 7 days. Vercel counts a visitor with a daily rotating hash, so this is an estimate of people who loaded the game that week.
- Runs per week: Events, `game_start` count for the same range. Runs per visitor is `game_start` divided by Visitors.
- Finished runs: Events, `game_over`. Finish rate is `game_over` divided by `game_start`.
- Home screen installs: Events, `app_installed`.
- itch.io plays and downloads: the itch.io dashboard for the uploaded package, read separately. It is not in Vercel.

Event properties: `input_mode` (`touch` or `keyboard`) on run events only. `app_installed` has none.

# Kevin Mandin

Personal profile website for Kevin Mandin, a residential property accountant in Richmond, BC. It is a static site with no build step, published with GitHub Pages at [https://kevinmandin.github.io](https://kevinmandin.github.io).

## How the site is organized

Everything a visitor sees is in `index.html`: one page, with its CSS and JavaScript inline. There is no stylesheet, script bundle, or package manifest.

The page includes:

- A sticky header with the name, the free-backtests menu, the light/dark theme toggle (`localStorage` key `km-theme`), and a topic tab bar. The tabs are a row of pills: they scroll sideways on a phone and wrap on a wide screen. They are not a dropdown. One tab panel is visible at a time.
- A hero on the About tab. Its background is a full-bleed photo of the ocean, `ocean.jpg`, with a dark scrim so the white title stays readable. The page wash behind the cards is a pale ocean in light mode and a deep ocean in dark mode. Other tabs use a shorter banner of the same photo. `maple-leaf.jpg`, `bananas.jpg`, `skyline.mp4`, and `skyline-poster.jpg` are still in the repo and are not shown.
- A headshot, `photo.jpg`.
- Links to [LinkedIn](https://www.linkedin.com/in/kmandin), [Instagram](https://www.instagram.com/k9kvn), [X](https://x.com/kevmandin), and [YouTube](https://www.youtube.com/@BCLife-ky), plus a **Connect on Discord** button. The invite or server address is the `DISCORD_URL` constant at the top of the page script in `index.html`. Leave that string empty until Kevin has a link: the button then shows “Discord coming soon” and does not navigate. A real http(s) URL opens in a new tab. The same button is on the About hero and on the Connect tab.
- An **Install app** button, shown when the browser fires the install prompt, and a short iPhone hint that explains Share → Add to Home Screen.
- A **Connect with me** popup. It asks for a name and email and posts them to FormSubmit. The endpoint is a random FormSubmit alias, so Kevin's email address stays off the page and out of the source. Keep that alias. After a successful submit the popup stays hidden; Skip hides it for 7 days. The Connect tab has a button that opens the same popup.

### Tabs

| Tab | Hash | What's there |
| --- | --- | --- |
| About | `#about` | Hero, quick facts, a short intro, quote of the day |
| Work | `#work` | Where he's headed, the day-to-day work, tools, experience, skills, education, CPA tracker |
| Learning | `#learning` | What he's learning, and a lab that says projects are coming soon |
| Markets | `#markets` | Trending Stocks on X, the markets he follows, a not-financial-advice note |
| Videos | `#videos` | B.C. Life and Gambit Kingx |
| Sports & Games | `#sports` | Leagues, CS2, tennis, now playing / now watching |
| Fitness | `#fitness` | The end-of-2026 health reset, goals, favourite walk spot |
| Kitchen | `#kitchen` | Home cooking, with placeholder art to swap for his own photos |
| Connect | `#connect` | Socials, Discord, ask-me list, the connect popup |

Older hashes still open the right tab: `#experience`, `#skills`, and `#education` open Work and move to that block. `#top` opens About. `#lab` opens Learning at the lab card. Arrow keys move between tabs once focus is on the tab bar.

A few lines are meant to be edited in the `EASY EDITS` block at the top of the page script: now playing, now watching, fitness goals, and the walk spot. Leave them blank to keep the placeholders. Kitchen photos are swapped by replacing the placeholder block in each card with `<img class="plate-photo" ...>`.

`index.html` also understands two query parameters used for demos: `?demo=preview` (light theme, motion settled) and `?demo=open` (same, Work tab open, scrolled to Experience). Those are flags on the live page, not separate files.

### PWA files

The site is an installable web app. `index.html` registers `sw.js` on HTTPS and on localhost.

| File | Role |
| --- | --- |
| `manifest.webmanifest` | App name, theme color, start URL (`/`), and icons. |
| `sw.js` | Service worker. |
| `icon-192.png`, `icon-512.png` | Icons with purpose `any`. |
| `icon-maskable-512.png` | Maskable icon. |
| `apple-touch-icon.png` | Apple touch icon. |
| `favicon-32.png` | Browser favicon. |

`sw.js` treats requests like this:

- Navigations and HTML are network-first, and fall back to the cached `index.html` when offline.
- `photo.jpg`, `ocean.jpg`, and the icons are cache-first. They are precached on install, along with `index.html` and `manifest.webmanifest`.
- `skyline.mp4` is never cached. Range requests go straight to the network.
- Later requests for `manifest.webmanifest`, `sw.js`, and anything else use ordinary browser fetching.

`CACHE_VERSION` at the top of `sw.js` (currently `km-pwa-v9`) is the cache name. **When a cached file changes, bump `CACHE_VERSION`.** The cached files are the `PRECACHE` list: `index.html`, `photo.jpg`, `ocean.jpg`, the five icon files, and `manifest.webmanifest`. A push that changes one of those files without a new version leaves returning visitors on the old copies. `maple-leaf.jpg`, `bananas.jpg`, `skyline.mp4`, `skyline-poster.jpg`, this README, and `.cursor/rules/site.mdc` are not in that cache.

### Other files in the repo

`photo.jpg` is the headshot. `ocean.jpg` is the hero background. `maple-leaf.jpg`, `bananas.jpg`, `skyline.mp4`, and `skyline-poster.jpg` remain from earlier heroes and are not used by the page.

There are no backup copies, draft pages, or preview HTML files in the repository. The git history only contains the live page and its assets.

## Deploys

GitHub Pages serves the root of the `main` branch (`path: /`, legacy Pages build). Pushing to `main` publishes the site at [https://kevinmandin.github.io](https://kevinmandin.github.io), usually in under a minute. There is no build step and no GitHub Actions workflow.

## Editing

Open `index.html` in a browser and check the console for errors. The service worker registers on `https://` and on `localhost` / `127.0.0.1`.

Cursor agents working in this repo should follow `.cursor/rules/site.mdc`.

# Kevin Mandin

Personal profile website for Kevin Mandin, a residential property accountant in Richmond, BC. It is a static site with no build step, published with GitHub Pages at [https://kevinmandin.github.io](https://kevinmandin.github.io).

## How the site is organized

Everything a visitor sees is in `index.html`: one page, with its CSS and JavaScript inline. There is no stylesheet, script bundle, or package manifest.

The page includes:

- A hero whose background is a full-bleed photo of the ocean, `ocean.jpg`, with a dark scrim so the white title stays readable. The page wash behind the cards is a pale ocean in light mode and a deep ocean in dark mode. `maple-leaf.jpg`, `bananas.jpg`, `skyline.mp4`, and `skyline-poster.jpg` are still in the repo and are not shown.
- A headshot, `photo.jpg`.
- Links to [LinkedIn](https://www.linkedin.com/in/kmandin), [Instagram](https://www.instagram.com/k9kvn), and [X](https://x.com/kevmandin), plus a **Connect on Discord** button. The invite or server address is the `DISCORD_URL` constant at the top of the page script in `index.html`. Leave that string empty until Kevin has a link: the button then shows “Discord coming soon” and does not navigate. A real http(s) URL opens in a new tab.
- Profile sections for quick facts, About, Experience, Skills, and Education, plus a light/dark theme toggle (the choice is stored in `localStorage` as `km-theme`).
- An **Install app** button, shown when the browser fires the install prompt, and a short iPhone hint that explains Share → Add to Home Screen.
- A **Connect with me** popup. It asks for a name and email and posts them to FormSubmit. The endpoint is a random FormSubmit alias, so Kevin's email address stays off the page and out of the source. Keep that alias. After a successful submit the popup stays hidden; Skip hides it for 7 days.

`index.html` also understands two query parameters used for demos: `?demo=preview` (light theme, motion settled) and `?demo=open` (same, with the menu open and the page scrolled to Experience). Those are flags on the live page, not separate files.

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

`CACHE_VERSION` at the top of `sw.js` (currently `km-pwa-v8`) is the cache name. **When a cached file changes, bump `CACHE_VERSION`.** The cached files are the `PRECACHE` list: `index.html`, `photo.jpg`, `ocean.jpg`, the five icon files, and `manifest.webmanifest`. A push that changes one of those files without a new version leaves returning visitors on the old copies. `maple-leaf.jpg`, `bananas.jpg`, `skyline.mp4`, `skyline-poster.jpg`, this README, and `.cursor/rules/site.mdc` are not in that cache.

### Other files in the repo

`photo.jpg` is the headshot. `ocean.jpg` is the hero background. `maple-leaf.jpg`, `bananas.jpg`, `skyline.mp4`, and `skyline-poster.jpg` remain from earlier heroes and are not used by the page.

There are no backup copies, draft pages, or preview HTML files in the repository. The git history only contains the live page and its assets.

## Deploys

GitHub Pages serves the root of the `main` branch (`path: /`, legacy Pages build). Pushing to `main` publishes the site at [https://kevinmandin.github.io](https://kevinmandin.github.io), usually in under a minute. There is no build step and no GitHub Actions workflow.

## Editing

Open `index.html` in a browser and check the console for errors. The service worker registers on `https://` and on `localhost` / `127.0.0.1`.

Cursor agents working in this repo should follow `.cursor/rules/site.mdc`.

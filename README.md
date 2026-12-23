# app-showcase

Home of [apps.kareembullard.com](https://apps.kareembullard.com): a hub of small apps you can swipe through. Everything in it is made up. Visitors can also start with an empty one, and what they type stays in their own browser.

Plain HTML, CSS and JavaScript. No build step, no accounts, no trackers, no calls to other companies. GitHub Pages serves the main branch from the root.

## What is where

- `content.js` - the only file to change for words, colors, lanes, the contact link and the example data
- `index.html` - the hub: the map, the lanes, the Design Center and the set up page
- `kit.js` and `kit.css` - what every app shares: saving, the look, the drawings, forms, backup, "Work with me"
- `apps/` - one HTML file per app. Each one also works on its own
- `hub-link.js` - lets an app from its own repo join the hub
- `fonts/` - Sora and DM Sans, with their open license
- `404.html`, `icon.svg`, `share.png` - the missing page, the tab icon and the picture for shared links
- `CNAME` and `.nojekyll` - the domain and the Pages setting. Leave these in place

## Add an app from its own repo

1. In `content.js`, add a line under `apps` with an id, name, emoji, color, one line of text, the problem it solves and its `url`
2. Put its id in a lane under `lanes`
3. At the end of that app's body, add `<script src="https://apps.kareembullard.com/hub-link.js" defer></script>`
4. Not live yet? Add `soon: true`. The map then shows it as "On its way". Take it out when the app is live

## Add an app inside this repo

1. Copy a file in `apps/`, and change its title and `data-app` to the new id
2. In `content.js`, add the app to `apps` and to a lane, its examples to `demo`, and an empty start to `blank`
3. Want its own picture? Add a drawing with the same id to the drawings in `kit.js`. Without one it gets the hub's picture

## The rule for this repo

Made-up names, companies, addresses and numbers only. No real data, no screenshots of real use, no keys. Look at every picture before it goes in, because a text search can't see it.

## Try it on a computer

Run `python3 -m http.server` in this folder and open `http://localhost:8000`.

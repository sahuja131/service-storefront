# Technical services storefront

Browse six software and data services across three tiers. Build a fictional brief, review it, edit it or discard it without submitting personal information. The request dialog keeps its draft in React component state until it closes.

This standalone portfolio edition adapts an AI-assisted storefront prototype. All listed prices are fictional. The original owner worksheet, private quote rules and customer records are excluded. This frontend has no order processing, persistence, accounts or payment integration.

## Run locally

Use Node.js 24.24.0 and npm 11.21.3. The lockfile pins Next.js 16.5.3, React 19.3.1, Tailwind CSS 4.3.3, TypeScript 5.9.3 and ESLint 10.17.0. From this directory run

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run lint
npm run typecheck
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

Open http://127.0.0.1:3000 and choose **Professional → Data analytics → Use sample text → Review request**. Edit the brief, close the dialog with Escape, then reopen it to check that the fields cleared. Stop the server with Ctrl+C. For development run `npm run dev -- --hostname 127.0.0.1` instead of the build and start steps.

## What passed

A clean Linux install completed with ESLint peer dependency warnings. All eight catalogue tests passed, along with lint, strict type checking, a production build and an HTTP 200 homepage response. The browser test checked all 18 combinations at each of 320, 390, 768 and 1440 CSS pixels. It checked keyboard focus, blank input, sample text, review, edits and discarding. It observed no further page requests after initial load and no cookies or local or session storage entries.

To reproduce the optional browser check, leave the production server running and use a second terminal in this directory. The test ran with Python 3.12.16, Playwright 1.62.0 and headless Chromium 141.0.7390.0. To use an installed Chromium, set CHROMIUM_PATH to its executable and skip the browser download.

```sh
python3 -m pip install playwright==1.62.0
python3 -m playwright install chromium
python3 checks/browser.py
```

## Scope

The catalogue and CAD formatting live in `src/storefront/catalogue.ts`. The App Router page composes a server-rendered illustration with interactive service cards and a native dialog. These checks cover a local Linux build and one browser engine. The original laptop checkout and a deployed environment remain unverified.

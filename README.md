# Joydip Paul — Portfolio 2050

Angular 22 · standalone components · signals · zoneless · three.js (WebGL) · Lenis smooth scroll.

## ⚠ Replacing the old v13 project
This is a fresh project, not an in-place upgrade. In your repo:
1. Delete the old `src/`, `angular.json`, `karma.conf.js`, `tsconfig*.json`, `package.json`, `package-lock.json` and `node_modules/`.
2. Copy in everything from this folder.
3. `npm install` → `npm start`.

Don't open `dist/.../index.html` by double-clicking it — it won't work over `file://`. Preview a build with:
```bash
npm run build && npx serve dist/portfolio/browser -s
```

## Requirements
- Node **22.22.3+** (or 24.15+)
- npm 10+

## Run
```bash
npm install
npm start          # http://localhost:4200
npm run build      # output → dist/portfolio/browser
```

## Contact form → your Gmail
The form posts to **FormSubmit** (free, no backend, no API key) and the message lands in `joydippaul72@gmail.com`.

1. Deploy (or run locally) and send **one test message** from the form.
2. FormSubmit emails you an **activation link** — click it once. Every message after that arrives in your inbox (reply-to is set to the sender).
3. Optional: after activation, FormSubmit gives you a random alias string. Put it in `src/app/core/site.config.ts → contact.endpointId` so your email address is not visible in the page source.

Spam protection: hidden honeypot field + FormSubmit's own filtering.

## Where to edit content
- `src/app/core/site.config.ts` — name, email, socials, projects, articles
- `public/images/` — photo and project screenshots
- `src/styles.scss` — colour tokens (`--accent`, `--bg` …)

## Structure
```
src/app
├─ app.ts / app.config.ts / app.routes.ts
├─ core/        site.config.ts, contact.service.ts, pointer.service.ts, ui-state.service.ts, reveal.directive.ts
├─ layout/      scene (three.js), loader, cursor, nav
└─ pages/home/  hero, about, work, stack, writing, contact
```

## Deploy (Netlify)
`netlify.toml` is included (publish dir `dist/portfolio/browser`, Node 24, SPA redirect). In Netlify → Site settings → Build, clear any old *Publish directory* / *Build command* overrides so the toml is used.

## Migrated from v13
Removed: Bootstrap, jQuery, Owl Carousel, Swiper, Firebase/AngularFire, zone.js, Karma.

# Joydip Paul — Portfolio 2050

Angular 22 · standalone components · signals · zoneless · three.js (WebGL) · Lenis smooth scroll.

## Requirements
- Node **22.22.3+** (or 24.15+)
- npm 10+

## Run
```bash
npm install
npm start          # http://localhost:4200
npm run build      # output → dist/joydip-portfolio-2050/browser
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
`netlify.toml` is included — connect the repo and deploy. SPA redirect is configured.

## Migrated from v13
Removed: Bootstrap, jQuery, Owl Carousel, Swiper, Firebase/AngularFire, zone.js, Karma.

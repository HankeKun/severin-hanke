# Homepage from Severin Hanke

This is a homepage by the developer Severin Hanke @github.com/HankeKun.

Built as a static site with [Astro](https://astro.build), Tailwind CSS and [Motion](https://motion.dev) for the scroll animations.

## Commands

| Command           | Action                                           |
| ----------------- | ------------------------------------------------ |
| `npm install`     | Install dependencies                             |
| `npm run dev`     | Start the dev server at `http://localhost:4321`  |
| `npm run build`   | Build the static site to `./dist/`               |
| `npm run preview` | Serve the build locally                          |
| `npm run check`   | Type-check all `.astro` and `.ts` files          |

## Deployment

The site is hosted on Cloudflare Pages with these build settings:

| Setting                | Value                      |
| ---------------------- | -------------------------- |
| Framework preset       | Astro                      |
| Build command          | `npm run build`            |
| Build output directory | `dist`                     |
| Node.js version        | taken from `.node-version` |

Astro 7 needs Node.js 22.23.4 or newer. Do not set a `NODE_VERSION` environment variable in the Pages project,
otherwise it overrides `.node-version`.
Files for app verification (e.g. `assetlinks.json`) go into `public/.well-known/` and are served at `/.well-known/`.

## Structure

```
src/
  assets/            images, optimized at build time (AVIF/WebP)
  components/        sections of the onepager (Hero, About, Apps, Links) and Header/Footer
  content/privacy/   privacy policies of the apps as plain HTML
  data/site.ts       apps, social links, contact email
  i18n/ui.ts         German and English texts
  layouts/           page frame, simple content page, redirect stub
  pages/             routes; English at /, German at /de/ (browser language detected on first visit)
  scripts/motion.ts  scroll reveals, active navigation, card spotlight
  styles/global.css  Tailwind theme and global styles
public/              files copied as is (favicon, manifest, app-ads.txt, robots.txt)
```

## URLs that must stay stable

The privacy policies are linked from the app stores:

- `/SH-Coding/Poke-Manager`
- `/SH-Coding/Countdowns`

The old pages `/about-me`, `/links` and `/SH-Coding` redirect to the matching section of the homepage.

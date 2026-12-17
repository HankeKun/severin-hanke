# CLAUDE.md

Personal homepage of Severin Hanke, built as a static Astro site (Astro, Tailwind CSS, Motion).
Commands and folder structure are described in the [README.md](README.md).

## Git

- **Do not run any git commands that write.** This includes `commit`, `push`, `pull`, `stash`, `rm`, `mv`, `reset`, `restore`, `checkout`, `switch`, `merge`, `rebase`, `cherry-pick`, `tag`, and creating or deleting branches. The developer handles all of this.
- **Exception: `git add` is allowed** to stage your changes. Never commit them.
- **Read-only git commands are allowed**, for example `status`, `diff`, `log`, `show`, `blame`, and `branch` (listing only).
- Create, change, move, or delete files through the file system only, never through git.

## Language

- **The project language is English.** Code comments, identifiers, documentation (including this file and the README), and file names are written in English.
- Only the visible website content is bilingual: German and English texts live in `src/i18n/ui.ts`.

## Project rules

- **Stable URLs:** The privacy policies at `/SH-Coding/Poke-Manager` and `/SH-Coding/Countdowns` are linked from the app stores. These paths must not change.
- **Do not change legal texts:** The app privacy policies in `src/content/privacy/`, the website's privacy policy in `src/components/legal/`, and the legal notice are only edited when explicitly requested.
- **Keep the privacy policy current:** The site is hosted on Cloudflare Pages. When adding anything that processes personal data (third-party embeds, fonts, analytics, forms, new browser storage), point out that the privacy policy needs an update.
- **Bilingual site:** English lives at `/`, German at `/de/`. New texts are always added in both languages in `src/i18n/ui.ts`. The automatic language detection (`src/components/LanguageDetect.astro`) only redirects from English pages, never from German ones.
- **No CSS transitions on Motion-animated elements:** Elements faded in by `src/scripts/motion.ts` (`[data-reveal]` and the direct children of `[data-reveal-group]`) must not have a CSS transition on `opacity` or `transform` (e.g. Tailwind's `transition`), otherwise they flicker when the animation ends. Put hover transitions on an inner element.
- **Verify before finishing:** After changes, `npm run check` and `npm run build` must pass without errors.

## Maintaining this file

Extend this file when fixed rules come up during development that should apply permanently. One-off details, minor things, or anything already evident from the code or the README do not belong here.

// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";

// Old single-page-app URLs that now only redirect into a section of the
// homepage. They stay reachable but should not be listed in the sitemap.
const redirectStubs = ["/about-me/", "/links/", "/SH-Coding/"];

export default defineConfig({
  site: "https://www.severin-hanke.de",
  integrations: [
    icon(),
    sitemap({
      filter: (page) => !redirectStubs.includes(new URL(page).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

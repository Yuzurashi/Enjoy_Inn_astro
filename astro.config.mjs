// @ts-check
import { defineConfig } from "astro/config";

import preact from "@astrojs/preact";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://enjoy-inn-astro.vercel.app//",
  integrations: [preact(), sitemap()],
});

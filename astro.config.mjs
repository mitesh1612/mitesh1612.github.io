import { defineConfig } from "astro/config";

// The blog lives in a separate repo and is served from /blog/,
// so this site owns the root of mitesh1612.github.io.
export default defineConfig({
  site: "https://mitesh1612.github.io",
  trailingSlash: "ignore",
});

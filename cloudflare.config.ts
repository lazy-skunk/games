import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "games",
    compatibilityDate: "2026-10-30",
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});

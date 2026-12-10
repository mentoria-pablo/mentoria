// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// SITE_URL e BASE_PATH vêm do ambiente (CI/Pages). Padrões servem para rodar local.
// Produção: BASE_PATH=/rondonita/   Preview de PR: BASE_PATH=/rondonita/pr-preview/pr-N/
const site = process.env.SITE_URL ?? "https://mentoria-pablo.github.io";
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});

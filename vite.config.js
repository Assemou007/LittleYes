import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const DEFAULT_SITE_URL = "https://assemou007.github.io/LittleYes/";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const raw = (env.VITE_SITE_URL || DEFAULT_SITE_URL).trim();
  const siteUrl = raw.endsWith("/") ? raw : `${raw}/`;

  return {
    base: "./",
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "site-url-meta",
        transformIndexHtml(html) {
          return html.replaceAll("__SITE_URL__", siteUrl);
        },
      },
    ],
  };
});

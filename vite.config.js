import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const DEFAULT_SITE_URL = "https://assemou007.github.io/LittleYes/";

// En local, « npm run dev » n'a pas les fonctions Vercel (/api).
// Ce petit relais les exécute avec un stockage en mémoire (KV_MEMORY=1).
function localApi() {
  const routes = {
    "/api/invite": () => import("./api/invite.js"),
    "/api/answer": () => import("./api/answer.js"),
  };

  return {
    name: "local-api",
    configureServer(server) {
      process.env.KV_MEMORY = "1";
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url || "").split("?")[0];
        const load = routes[path];
        if (!load || path.startsWith("/api/") === false) return next();
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "method" }));
          return;
        }
        try {
          const mod = await load();
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const request = new Request(`http://localhost${path}`, {
            method: "POST",
            headers: {
              "Content-Type": req.headers["content-type"] || "application/json",
            },
            body: Buffer.concat(chunks).toString("utf8"),
          });
          const response = await mod.POST(request);
          res.statusCode = response.status;
          res.setHeader(
            "Content-Type",
            response.headers.get("content-type") || "application/json",
          );
          res.end(await response.text());
        } catch {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "server" }));
        }
      });
    },
  };
}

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
      localApi(),
    ],
  };
});

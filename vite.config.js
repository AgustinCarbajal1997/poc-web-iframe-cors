// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Usamos fetch nativo de Node 18+; si tu entorno es más viejo, instala node-fetch.
const SYSERREPAR_JWT2 = ""; // AGREGAR TOKEN DE PRUEBA

export default defineConfig({
  plugins: [
    react(),
    {
      name: "embed-proxy-middleware",
      configureServer(server) {
        server.middlewares.use("/embed", async (req, res) => {
          try {
            const urlObj = new URL(req.url, "http://localhost");
            const targetUrl = urlObj.searchParams.get("u");
            if (!targetUrl) {
              res.statusCode = 400;
              res.end("Missing ?u=");
              return;
            }

            const upstream = await fetch(targetUrl, {
              headers: SYSERREPAR_JWT2
                ? { Cookie: `syserrepar_JWT2=${SYSERREPAR_JWT2}` }
                : undefined,
            });

            if (!upstream.ok) {
              res.statusCode = upstream.status;
              res.end(`Upstream error ${upstream.status}`);
              return;
            }

            let html = await upstream.text();

            // Inyección de <base> y estilos para ocultar header/footer
            const baseHref = new URL(targetUrl).origin + "/";
            const injection =
              `<base href="${baseHref}">` +
              `<style>
                header,
                footer,
                [role='banner'],
                [role='contentinfo'],
                aside.col-derecha-aside,
                nav.breadcrumb-container { display: none !important; }
                body { margin:0 !important; padding:0 !important; }
              </style>`;

            html = html.replace(/<head[^>]*>/i, (m) => m + injection);

            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(html);
          } catch (e) {
            console.error(e);
            res.statusCode = 500;
            res.end("Proxy error");
          }
        });
      },
    },
  ],
});

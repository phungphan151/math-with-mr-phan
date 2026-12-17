import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Browsers refuse to load "module" scripts from a double-clicked file, so the
// build uses one classic script. The app then also works without a server.
const classicScript = (): Plugin => ({
  name: "classic-script",
  apply: "build",
  enforce: "post",
  transformIndexHtml: (html) =>
    html.replace(/<script type="module" crossorigin/g, "<script defer").replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
});

// The website's shared header, footer and icon. Their paths only exist once the
// app sits in sims/, so they are added to the build and left out of `npm run dev`.
const siteShell = (): Plugin => ({
  name: "site-shell",
  apply: "build",
  enforce: "post",
  transformIndexHtml: (html) =>
    html
      .replace("<!--site-head-->", `<link rel="icon" type="image/png" href="../../assets/favicon.png">
<link rel="stylesheet" href="../../css/app-shell.css">
<script src="../../js/app-shell.js" defer></script>`)
      .replace("<!--site-header-->", "<site-header></site-header>")
      .replace("<!--site-footer-->", "<site-footer></site-footer>"),
});

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), classicScript(), siteShell()],
  build: {
    outDir: "../../sims/proportional-relationships",
    emptyOutDir: true,
    modulePreload: false,
    cssCodeSplit: false, // otherwise the styles end up inside app.js
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: { format: "iife", entryFileNames: "app.js", assetFileNames: "app[extname]" },
    },
  },
});

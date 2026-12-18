import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// Content Security Policy for the built site only (the dev server needs inline scripts for hot reload).
// Kharchi loads nothing from other sites: scripts, fonts and images all come from its own origin.
// style-src needs 'unsafe-inline' for React style attributes and react-hot-toast.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const csp = (): Plugin => ({
  name: "kharchi-csp",
  apply: "build",
  transformIndexHtml: (html) =>
    html.replace("<meta charset=\"UTF-8\" />", `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
});

export default defineConfig({
  plugins: [react(), csp()],
  build: { sourcemap: false },
});

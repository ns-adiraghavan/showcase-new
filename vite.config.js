import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Mirrors the /demos/* rewrites in vercel.json for `npm run dev` / `npm run preview`.
const DEMOS = ["tcpl-ccm", "tcpl-audit-mentor", "divisa", "snapdeal", "myntra"];
const demoRewrite = () => (req, res, next) => {
  // Survey Explorer is a folder app (public/demos/survey); it needs the trailing slash.
  if (req.url && /^\/demos\/survey(\?.*)?$/.test(req.url)) { res.statusCode = 302; res.setHeader("Location", "/demos/survey/"); return res.end(); }
  if (req.url && /^\/demos\/survey\/(\?.*)?$/.test(req.url)) { req.url = "/demos/survey/index.html"; return next(); }
  // PhonePe offers benchmark is a folder app too (public/demos/phonepe).
  if (req.url && /^\/demos\/phonepe(\?.*)?$/.test(req.url)) { res.statusCode = 302; res.setHeader("Location", "/demos/phonepe/"); return res.end(); }
  if (req.url && /^\/demos\/phonepe\/(\?.*)?$/.test(req.url)) { req.url = "/demos/phonepe/index.html"; return next(); }
  const m = req.url && req.url.match(/^\/demos\/([^/?#]+)\/?(\?.*)?$/);
  if (m && DEMOS.includes(m[1])) req.url = `/demo-files/${m[1]}.html${m[2] || ""}`;
  next();
};
const demoRoutes = {
  name: "demo-routes",
  configureServer(s) { s.middlewares.use(demoRewrite()); },
  configurePreviewServer(s) { s.middlewares.use(demoRewrite()); },
};

export default defineConfig({
  plugins: [react(), demoRoutes],
  build: {
    outDir: "dist",
  },
});

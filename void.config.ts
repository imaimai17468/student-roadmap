import { defineConfig } from "void/config";

export default defineConfig({
  cloudflare: {
    name: "student-roadmap",
    routes: [{ custom_domain: true, pattern: "roadmap.imaim.ai" }],
  },
  // A read must see every write committed before it, which a lagging
  // replica does not, and omitting the option keeps replication as it was.
  database: { readReplication: false },
  head: {
    htmlAttrs: { lang: "ja" },
    link: [{ href: "/favicon.svg", rel: "icon", type: "image/svg+xml" }],
    meta: [
      { charset: "utf-8" },
      { content: "width=device-width, initial-scale=1", name: "viewport" },
      // Google Search Console reads this again from time to time, and the
      // owner loses access to the site's search data once it is gone.
      {
        content: "dWFmaY1xz1Fq4z8At1IHH3YdnXul8kJH-C7X_XWBxOA",
        name: "google-site-verification",
      },
    ],
  },
  routing: { typedRoutes: true },
  sourceDir: "src",
  worker: {
    compatibility_date: "2026-07-15",
    compatibility_flags: ["nodejs_compat"],
  },
});

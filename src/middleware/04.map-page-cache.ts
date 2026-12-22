import { defineMiddleware } from "void";
import { serveMapPage } from "@/features/roadmap/map-page-cache.server";

declare global {
  interface ImportMetaEnv {
    /** Names a production build, and is missing where the app runs unbuilt. */
    readonly VITE_BUILD_ID?: string;
  }
}

// Runs after the current user is read, which decides whether a page may be
// shared, and inside the document headers, which go on a cached page too.
export default defineMiddleware((c, next) =>
  serveMapPage(c.req.raw, {
    build: import.meta.env,
    currentUser: () => c.get("shared").currentUser,
    lifetime: () => c.executionCtx,
    render: () => next().then(() => c.res),
  })
);

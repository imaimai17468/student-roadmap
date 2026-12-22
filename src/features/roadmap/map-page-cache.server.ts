import { Effect, Option, Predicate, String } from "effect";
import type { CurrentUser } from "@/data/user/read";
import { serveEdgeCached } from "@/shared/infrastructure/edge-cache";
import { itemPath, MAP_PATH } from "./share-path.ts";

/** What the middleware brings to answering a request that may be for the map. */
interface MapPageRoute {
  /** Names the build the page is drawn by, but where the app runs unbuilt. */
  readonly build: { readonly VITE_BUILD_ID?: string };
  /** Reads who is signed in, which is known for a page alone and not for an API route. */
  readonly currentUser: () => CurrentUser;
  /** Keeps the request alive until the write to the cache settles. */
  readonly lifetime: () => {
    readonly waitUntil: (pending: Promise<void>) => void;
  };
  readonly render: () => Promise<Response>;
}

/** How long a data center may keep a page. A new build is stored under a key of its own. */
const STORED_CACHE_CONTROL = "public, max-age=604800";

const ITEM_PATHS = itemPath("");

const isMapPath = (path: string): boolean =>
  path === MAP_PATH || path.startsWith(ITEM_PATHS);

/** Whether `request` is for the page itself. Void answers one with this header with the page's data as JSON. */
const asksForDocument = ({ headers }: Request): boolean =>
  !headers.has("X-VoidPages");

/**
 * Whether every caller sending `request` gets the same page: nobody is signed
 * in, whose name the page's data would carry, and the address has no query,
 * which that data repeats.
 */
const isSameForAll = (
  request: Request,
  currentUser: () => CurrentUser
): boolean => {
  const { pathname, search } = new URL(request.url);
  return (
    isMapPath(pathname) &&
    String.isEmpty(search) &&
    asksForDocument(request) &&
    Predicate.isNullish(currentUser())
  );
};

/** The copy of `response` a data center may keep, or none where it is no whole page or sets a cookie. */
const pageToStore = (response: Response): Option.Option<Response> => {
  const isPage =
    response.ok &&
    !response.headers.has("Set-Cookie") &&
    Option.fromNullishOr(response.headers.get("Content-Type")).pipe(
      Option.exists(String.startsWith("text/html"))
    );
  if (!isPage) {
    return Option.none();
  }
  const copy = new Response(response.clone().body, response);
  copy.headers.set("Cache-Control", STORED_CACHE_CONTROL);
  return Option.some(copy);
};

/**
 * Answers `request` with the map from the data center's cache where nobody is
 * signed in, because drawing its thousands of boxes takes the Worker longer
 * than everything else before the first paint. Any other request, and every
 * request while the app runs unbuilt, is answered by `render`.
 */
export const serveMapPage = (
  request: Request,
  {
    build: { VITE_BUILD_ID: buildId },
    currentUser,
    lifetime,
    render,
  }: MapPageRoute
): Promise<Response> => {
  if (Predicate.isNullish(buildId) || !isSameForAll(request, currentUser)) {
    return render();
  }
  return serveEdgeCached(request, {
    copyToStore: pageToStore,
    render,
    version: Effect.succeed(buildId),
    waitUntil: (pending) => {
      lifetime().waitUntil(pending);
    },
  });
};

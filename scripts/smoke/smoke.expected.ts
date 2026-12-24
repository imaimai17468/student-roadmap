/** The routes the smoke run requests, and what each answer must hold. */

import type { Route } from "./smoke.ts";

/**
 * What the document-headers middleware has to put on a rendered document.
 *
 * Written out here rather than imported from `src/`, so a change to the
 * application's record has to be made on this side too and cannot drop a
 * header silently.
 */
// fallow-ignore-next-line code-duplication
export const EXPECTED_DOCUMENT_HEADERS = {
  "Cache-Control": "private, no-store",
  "Content-Security-Policy": "frame-ancestors 'none'",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
} satisfies Record<string, string>;

export const ROUTES: readonly Route[] = [
  {
    headers: EXPECTED_DOCUMENT_HEADERS,
    location: null,
    marker: "「いまいまいのエンジニアになるには」の全体図",
    method: "GET",
    path: "/",
    status: 200,
  },
  {
    headers: EXPECTED_DOCUMENT_HEADERS,
    location: null,
    marker: "Sign in With Google",
    method: "GET",
    path: "/login",
    status: 200,
  },
  {
    headers: EXPECTED_DOCUMENT_HEADERS,
    location: null,
    marker: "Sign-in failed",
    method: "GET",
    path: "/login?error=access_denied",
    status: 200,
  },
  {
    headers: EXPECTED_DOCUMENT_HEADERS,
    location: null,
    marker: "プライバシーポリシー | いまいまいのエンジニアになるには",
    method: "GET",
    path: "/privacy",
    status: 200,
  },
  // A build that stops copying `public/` answers 404 here while every
  // rendered route still passes.
  {
    headers: {},
    location: null,
    marker: null,
    method: "GET",
    path: "/favicon.svg",
    status: 200,
  },
  // Tells a search engine where the sitemap is.
  {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
    location: null,
    marker: null,
    method: "GET",
    path: "/robots.txt",
    status: 200,
  },
  {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
    location: null,
    marker: null,
    method: "GET",
    path: "/sitemap.xml",
    status: 200,
  },
  // The query is left out of the address the page gives search engines.
  {
    headers: EXPECTED_DOCUMENT_HEADERS,
    location: null,
    marker: '/items/tm-frontend" rel="canonical"',
    method: "GET",
    path: "/items/tm-frontend?from=smoke",
    status: 200,
  },
  // Signed out, so the profile loader answers with its redirect rather than a
  // page. Nothing else here runs that guard. A redirect is not an HTML
  // document, so this row names no headers.
  {
    headers: {},
    location: "/login",
    marker: null,
    method: "GET",
    path: "/profile",
    status: 302,
  },
  // A route file answers this path, so a request that missed it would answer
  // the not-found page. Signed out, the gateway answers its JSON 401 before
  // reading a key.
  {
    headers: { "Content-Type": "application/json" },
    location: null,
    marker: null,
    method: "GET",
    path: "/api/avatars",
    status: 401,
  },
  // Signed out, a reader has no saves of an account to be answered with.
  {
    headers: { "Content-Type": "application/json" },
    location: null,
    marker: null,
    method: "GET",
    path: "/api/saves",
    status: 401,
  },
  {
    body: { account: "smoke", progress: { start: "done" }, readLater: {} },
    headers: { "Content-Type": "application/json" },
    location: null,
    marker: null,
    method: "PATCH",
    path: "/api/saves",
    status: 401,
  },
  // A status the map does not have is refused before anything reads who asks.
  {
    body: { account: "smoke", progress: { start: "nope" }, readLater: {} },
    headers: { "Content-Type": "application/json" },
    location: null,
    marker: null,
    method: "PATCH",
    path: "/api/saves",
    status: 400,
  },
  // The social preview image. A HEAD answers the route's status and headers
  // without drawing the image, because drawing it needs the Chromium the dev
  // server downloads on the first render, which a CI runner lacks.
  {
    headers: { "Content-Type": "image/png" },
    location: null,
    marker: null,
    method: "HEAD",
    path: "/og",
    status: 200,
  },
  // A shared item opens on the server, so its details are in the page itself.
  {
    headers: EXPECTED_DOCUMENT_HEADERS,
    location: null,
    marker: "フロントエンド | いまいまいのエンジニアになるには",
    method: "GET",
    path: "/items/tm-frontend",
    status: 200,
  },
  {
    headers: EXPECTED_DOCUMENT_HEADERS,
    location: null,
    marker: "/og/items/start/2",
    method: "GET",
    path: "/items/start/2",
    status: 200,
  },
  {
    headers: {},
    location: "/items/nw-sns",
    marker: null,
    method: "GET",
    path: "/items/nw-own-views",
    status: 302,
  },
  {
    headers: {},
    location: "/items/start",
    marker: null,
    method: "GET",
    path: "/items/start/999",
    status: 302,
  },
  {
    headers: EXPECTED_DOCUMENT_HEADERS,
    location: null,
    marker: "ページが見つかりません",
    method: "GET",
    path: "/items/no-such-item",
    status: 404,
  },
  {
    headers: { "Content-Type": "image/png" },
    location: null,
    marker: null,
    method: "HEAD",
    path: "/og/items/tm-frontend",
    status: 200,
  },
  {
    headers: { "Content-Type": "image/png" },
    location: null,
    marker: null,
    method: "HEAD",
    path: "/og/items/start/2",
    status: 200,
  },
  // An address the map does not hold draws no picture.
  {
    headers: {},
    location: null,
    marker: null,
    method: "HEAD",
    path: "/og/items/no-such-item",
    status: 404,
  },
  {
    headers: {},
    location: null,
    marker: null,
    method: "HEAD",
    path: "/og/items/start/999",
    status: 404,
  },
];

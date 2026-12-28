import { onRequest } from "./functions/weather";
import { SITE_ORIGIN } from "./shared/const";
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}
function contentSecurityPolicy(production: boolean): string {
  return [
    "default-src 'self'",
    production
      ? "script-src 'self' https://www.googletagmanager.com https://static.cloudflareinsights.com"
      : "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    production
      ? "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com"
      : "img-src 'self' data:",
    production
      ? "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://cloudflareinsights.com"
      : "connect-src 'none'",
    "frame-src https://www.google.com",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

function withSecurity(response: Response, request: Request): Response {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  const production = new URL(request.url).origin === SITE_ORIGIN;
  if (headers.get("Content-Type")?.includes("text/html")) {
    headers.set("Cache-Control", "no-cache");
    headers.set("Content-Security-Policy", contentSecurityPolicy(production));
  }
  if (!production || response.status === 404)
    headers.set("X-Robots-Tag", "noindex");
  return new Response(
    request.method === "HEAD" ? null : response.body,
    { status: response.status, headers }
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (
      url.protocol === "http:" &&
      !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
    ) {
      url.protocol = "https:";
      return Response.redirect(url.href, 301);
    }
    if (!["GET", "HEAD"].includes(request.method))
      return new Response("Method not allowed", {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    if (url.pathname === "/weather")
      return withSecurity(onRequest({ request }), request);

    // Canonical redirects for bare index files and the /en prefix.
    if (url.pathname === "/index.html") {
      url.pathname = "/";
      return Response.redirect(url.href, 301);
    }
    if (url.pathname === "/en/index.html") {
      url.pathname = "/en/";
      return Response.redirect(url.href, 301);
    }

    const pathname = url.pathname;
    const hasExtension =
      pathname.includes(".") && !pathname.endsWith("/");

    // Real static assets (JS, CSS, images, fonts) are served directly.
    if (hasExtension) {
      const response = await env.ASSETS.fetch(request);
      return withSecurity(response, request);
    }

    // Prerendered HTML pages live at <path>/index.html. Try to resolve any
    // clean path (trailing-slash tolerant) to its prebuilt index.html.
    const clean =
      pathname === "/" || pathname === "/en/"
        ? pathname
        : pathname.endsWith("/")
          ? pathname.slice(0, -1)
          : pathname;
    const assetPath =
      clean === "/" || clean === "/en" || pathname === "/en/"
        ? clean === "/" ? "/index.html" : "/en/index.html"
        : clean + "/index.html";
    const assetUrl = new URL(url);
    assetUrl.pathname = assetPath;
    const assetResp = await env.ASSETS.fetch(
      new Request(assetUrl, request)
    );
    if (assetResp.status !== 404) {
      if (clean !== pathname) {
        url.pathname = clean;
        return Response.redirect(url.href, 301);
      }
      return withSecurity(assetResp, request);
    }

    // Not a prerendered page: fall back to the 404 page when appropriate.
    let response = await env.ASSETS.fetch(request);
    if (
      response.status === 404 ||
      pathname === "/404" ||
      pathname === "/404.html" ||
      pathname === "/en/404" ||
      pathname === "/en/404.html"
    ) {
      const fallbackUrl = new URL(url);
      fallbackUrl.pathname = pathname.startsWith("/en/")
        ? "/en/404.html"
        : "/404.html";
      const page = await env.ASSETS.fetch(
        new Request(fallbackUrl, request)
      );
      response = new Response(
        request.method === "HEAD" ? null : page.body,
        { status: 404, headers: page.headers }
      );
    }
    return withSecurity(response, request);
  },
};

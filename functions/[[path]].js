// Cloudflare Pages SPA fallback.
// Runs only for requests that did not match a real asset in the build output.

const ASSET_PATTERN =
  /\.(?:js|mjs|css|map|json|txt|xml|svg|png|jpe?g|gif|webp|avif|ico|woff2?|ttf|eot)$/i;

export async function onRequest(context) {
  const { request, next } = context;
  const { pathname } = new URL(request.url);

  if (ASSET_PATTERN.test(pathname)) {
    return next();
  }

  // SPA route (e.g. /products/inverter-5kw) -> serve the app shell.
  return context.env.ASSETS.fetch(new Request(new URL("/index.html", request.url), request));
}

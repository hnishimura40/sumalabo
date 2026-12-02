// Cloudflare Pages applies public/_headers to static assets only.
export function withSecurityHeaders(response) {
  const safe = new Response(response.body, response);
  safe.headers.set("X-Content-Type-Options", "nosniff");
  safe.headers.set("X-Frame-Options", "SAMEORIGIN");
  safe.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  safe.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  safe.headers.set("Strict-Transport-Security", "max-age=31536000");
  safe.headers.set("Content-Security-Policy", "base-uri 'none'; object-src 'none'; frame-ancestors 'self'; form-action 'self'");
  return safe;
}

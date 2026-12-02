import { isDeviceOfferEnded } from "../../src/lib/mnp-device-prices.mjs";
import { withSecurityHeaders } from "../../src/lib/response-security.mjs";

// A cached static build may still contain prices whose deadline has passed.
export function filterExpiredMnpPrices(response, now) {
  if (response.status !== 200 || !response.headers.get("Content-Type")?.includes("text/html")) {
    return response;
  }

  const filtered = new HTMLRewriter()
    .on("[data-mnp-ends]", {
      element(element) {
        if (isDeviceOfferEnded({ endsAt: element.getAttribute("data-mnp-ends") }, now)) {
          element.remove();
        }
      },
    })
    .transform(response);
  const headers = new Headers(filtered.headers);
  headers.set("Cache-Control", "no-store");
  headers.delete("Content-Length");
  headers.delete("ETag");
  headers.delete("Last-Modified");
  return new Response(filtered.body, { headers, status: filtered.status, statusText: filtered.statusText });
}

export async function onRequestGet({ request, next }) {
  const headers = new Headers(request.headers);
  headers.delete("If-None-Match");
  headers.delete("If-Modified-Since");
  const response = await next(new Request(request, { headers }));
  return withSecurityHeaders(filterExpiredMnpPrices(response, Date.now()));
}

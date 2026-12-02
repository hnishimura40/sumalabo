import { withSecurityHeaders } from "../../src/lib/response-security.mjs";

export async function onRequest({ next }) {
  return withSecurityHeaders(await next());
}

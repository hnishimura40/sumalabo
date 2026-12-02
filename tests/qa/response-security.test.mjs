import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { inlineJson } from "../../src/lib/inline-json.mjs";
import { withSecurityHeaders } from "../../src/lib/response-security.mjs";

test("inline JSON round trips HTML-like editorial text without raw markup", () => {
  const data = { title: "価格 < 100円", tags: ["<見出し>", "&", "比較"] };
  const encoded = inlineJson(data);
  assert.ok(!encoded.includes("<"));
  assert.deepEqual(JSON.parse(encoded), data);
});

test("dynamic and static routes send the same baseline protections", async () => {
  const config = readFileSync(new URL("../../public/_headers", import.meta.url), "utf8");
  const block = config.split(/^\/\*\s*$/m)[1].split(/^\//m)[0].trim();
  const response = withSecurityHeaders(new Response("missing", {
    status: 404, headers: { "Cache-Control": "no-store" },
  }));
  for (const header of block.split(/\r?\n/)) {
    const [name, value] = header.trim().split(/:\s+/);
    assert.equal(response.headers.get(name), value);
  }
  assert.match(response.headers.get("Content-Security-Policy"), /frame-ancestors 'self'/);
  assert.equal(response.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(response.status, 404);
  assert.equal(response.headers.get("Cache-Control"), "no-store");
  assert.equal(await response.text(), "missing");
});

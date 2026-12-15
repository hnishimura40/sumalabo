import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { promisify } from "node:util";

const exec = promisify(execFile);
const redirectStatuses = new Set([301, 302, 303, 307, 308]);
const transientCodes = new Set(["EAI_AGAIN", "ETIMEDOUT", "ECONNRESET", "UND_ERR_CONNECT_TIMEOUT", "UND_ERR_HEADERS_TIMEOUT", "TimeoutError"]);

function httpsAllowed(address, hosts) {
  const parsed = new URL(address);
  return parsed.protocol === "https:" && hosts.has(parsed.hostname) && !parsed.username && !parsed.password && !parsed.port;
}

export async function requestOfficialSource(url, options, fetchImpl = fetch) {
  try {
    return { response: await fetchImpl(url, options), via: "fetch" };
  } catch (error) {
    const original = error.cause?.code;
    if (fetchImpl !== fetch || process.platform !== "win32" ||
        original !== "ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED") throw error;
    const address = new URL(url);
    if (address.protocol !== "https:" || address.username || address.password || address.port) throw error;
    // Schannel's normal HTTPS validation succeeds where the Node TLS stack cannot connect.
    const curl = join(process.env.SystemRoot || "C:\\Windows", "System32", "curl.exe");
    const userAgent = new Headers(options.headers).get("user-agent");
    const { stdout } = await exec(curl, [
      "--disable", "--silent", "--show-error", "--proto", "=https", "--connect-timeout", "8", "--max-time", "20",
      ...(userAgent ? ["--user-agent", userAgent] : []),
      "--write-out", "\n%{json}", "--", url,
    ], { encoding: "buffer", maxBuffer: 16 * 1024 * 1024, timeout: 23_000, windowsHide: true });
    const metadataOffset = stdout.lastIndexOf(10);
    const result = JSON.parse(stdout.subarray(metadataOffset + 1).toString());
    const headers = new Headers();
    if (result.content_type) headers.set("content-type", result.content_type);
    if (result.redirect_url) headers.set("location", result.redirect_url);
    const status = result.http_code;
    const body = status >= 200 && status < 300 && status !== 204 && status !== 205
      ? stdout.subarray(0, metadataOffset)
      : null;
    return { response: new Response(body, { status, headers }), via: "windows-curl", fallbackFrom: original };
  }
}

async function readSource(url) {
  const { response, via, fallbackFrom } = await requestOfficialSource(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });
  const body = response.ok ? Buffer.from(await response.arrayBuffer()) : null;
  return { status: response.status, location: response.headers.get("location"), body, via, fallbackFrom };
}

async function checkTarget(address, hosts, includeText) {
  let url = address;
  let via;
  let fallbackFrom;
  let status = null;
  let retried = false;
  try {
    for (let step = 0; step < 5; step++) {
      if (!httpsAllowed(url, hosts)) throw Error("Redirect outside official sources");
      let result;
      try {
        result = await readSource(url);
      } catch (error) {
        if (!transientCodes.has(error.cause?.code ?? error.code ?? error.name)) throw error;
        retried = true;
        result = await readSource(url);
      }
      if (!retried && [500, 502, 503, 504].includes(result.status)) {
        retried = true;
        result = await readSource(url);
      }
      ({ via, fallbackFrom, status } = result);
      if (redirectStatuses.has(status) && result.location) {
        url = new URL(result.location, url).href;
        continue;
      }
      if (status < 200 || status >= 300) throw Error("HTTP " + status);
      if (!result.body?.length || /<title[^>]*>[^<]*(?:Access Denied|Just a moment|メンテナンス中)/i.test(result.body.subarray(0, 8192).toString()))
        throw Error("No public source content");
      return { address, url, status, via, fallbackFrom, retried, transport: "ok",
        ...(includeText ? { text: result.body.toString("utf8") } : {}),
        sha256: createHash("sha256").update(result.body).digest("hex") };
    }
    throw Error("Too many redirects");
  } catch (error) {
    return { address, url, status, via, fallbackFrom, retried, transport: "unavailable",
      error: error.cause?.code ?? error.code ?? (error.name === "TimeoutError" ? error.name : error.message) };
  }
}

export async function sweepOfficialSources(targets, { includeText = false } = {}) {
  const results = [];
  for (let start = 0; start < targets.length; start += 4) {
    results.push(...await Promise.all(targets.slice(start, start + 4)
      .map(({ url, hosts }) => checkTarget(url, new Set(hosts), includeText))));
  }
  return results;
}

import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { promisify } from "node:util";

const exec = promisify(execFile);
const redirectStatuses = new Set([301, 302, 303, 307, 308]);
const transientCodes = new Set(["EAI_AGAIN", "ETIMEDOUT", "ECONNRESET", "UND_ERR_CONNECT_TIMEOUT", "UND_ERR_HEADERS_TIMEOUT", "TimeoutError"]);

function httpsAllowed(address, hosts) {
  const parsed = new URL(address);
  return parsed.protocol === "https:" && hosts.has(parsed.hostname) && !parsed.username && !parsed.password && !parsed.port;
}

async function readSource(url) {
  try {
    const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15_000) });
    const body = response.ok ? Buffer.from(await response.arrayBuffer()) : null;
    return { status: response.status, location: response.headers.get("location"), body, via: "fetch" };
  } catch (error) {
    const original = error.cause?.code;
    if (process.platform !== "win32" || original !== "ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED") throw error;
    // Schannel's normal HTTPS validation succeeds where the Node TLS stack cannot connect.
    const { stdout } = await exec("curl.exe", [
      "--disable", "--silent", "--show-error", "--proto", "=https", "--connect-timeout", "8", "--max-time", "20",
      "--write-out", "\n%{http_code}\n%{redirect_url}", "--", url,
    ], { encoding: "buffer", maxBuffer: 16 * 1024 * 1024, timeout: 23_000, windowsHide: true });
    const last = stdout.lastIndexOf(10);
    const statusLine = stdout.lastIndexOf(10, last - 1);
    return {
      status: Number(stdout.subarray(statusLine + 1, last).toString()),
      location: stdout.subarray(last + 1).toString(),
      body: stdout.subarray(0, statusLine),
      via: "windows-curl",
      fallbackFrom: original,
    };
  }
}

async function checkTarget(address, hosts) {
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
        sha256: createHash("sha256").update(result.body).digest("hex") };
    }
    throw Error("Too many redirects");
  } catch (error) {
    return { address, url, status, via, fallbackFrom, retried, transport: "unavailable",
      error: error.cause?.code ?? error.code ?? (error.name === "TimeoutError" ? error.name : error.message) };
  }
}

export async function sweepOfficialSources(targets) {
  const results = [];
  for (let start = 0; start < targets.length; start += 4) {
    results.push(...await Promise.all(targets.slice(start, start + 4)
      .map(({ url, hosts }) => checkTarget(url, new Set(hosts)))));
  }
  return results;
}

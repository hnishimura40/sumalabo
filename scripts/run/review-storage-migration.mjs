const url = "https://sumalabo.com/api/review-storage-migration";
const secret = process.env.REVIEW_NOTIFY_SECRET;
const args = process.argv.slice(2);

try {
  if (!secret) throw new Error("REVIEW_NOTIFY_SECRET が設定されていません。");
  let payload = { action: "inspect" };
  if (args.length) {
    if (args.length !== 2 || !["--activate", "--retire-index"].includes(args[0]) || !/^[a-f0-9]{64}$/.test(args[1])) throw new Error("使い方: node scripts/run/review-storage-migration.mjs [--activate 照合値 | --retire-index 照合値]");
    payload = { action: args[0].slice(2), fingerprint: args[1] };
  }
  const response = await fetch(url, {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(60000),
    headers: { "Content-Type": "application/json", "X-Notify-Secret": secret },
    body: JSON.stringify(payload),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.ok !== true) throw new Error("移行API HTTP " + response.status + " (" + (result.state || result.message || "invalid_response") + ")");
  console.log(JSON.stringify({ state: result.state, fingerprint: result.fingerprint, counts: result.counts }, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

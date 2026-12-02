import { baselineKey } from "./review-storage.mjs";

const encode = new TextEncoder();
const maxRecords = 3000;
const maxBytes = 4 * 1024 * 1024;

async function collectReviewSnapshot(kv) {
  const keys = [];
  let cursor;
  do {
    const page = await kv.list({ prefix: "review:item:", limit: 1000, ...(cursor ? { cursor } : {}) });
    keys.push(...page.keys.map(entry => entry.name));
    if (keys.length > maxRecords) throw new Error("移行対象が1回の処理上限を超えました。");
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);

  // Include indexed records even when a KV list is still catching up.
  const rawIndex = await kv.get("review:index", "text") ?? "[]";
  const slugs = JSON.parse(rawIndex);
  if (!Array.isArray(slugs) || slugs.some(slug => typeof slug !== "string")) throw new Error("旧索引の形式が不正です。");
  const ordered = [...new Set([...keys, ...slugs.map(slug => "review:item:" + slug)])].sort();
  if (ordered.length > maxRecords) throw new Error("移行対象が1回の処理上限を超えました。");
  const records = { "review:index": rawIndex };
  const counts = { indexed: slugs.length, records: 0, waiting: 0, stopped: 0 };
  let bytes = encode.encode(rawIndex).length;
  for (let i = 0; i < ordered.length; i += 100) {
    const batch = ordered.slice(i, i + 100);
    const rows = await kv.get(batch, "text");
    for (const key of batch) {
      const raw = rows.get(key);
      if (typeof raw !== "string") throw new Error("旧索引とレコードに差があります。時間をおいて再確認してください。");
      const row = JSON.parse(raw);
      if (!row || row.slug !== key.slice("review:item:".length)) throw new Error("旧レコードの内容を検証できません。");
      bytes += encode.encode(raw).length;
      if (bytes > maxBytes) throw new Error("移行対象が1回の容量上限を超えました。");
      records[key] = raw;
      counts.records++;
      if (row.status === "vetoed" || row.vetoedAt) counts.stopped++;
      else if (row.status === "review_waiting" || row.status === "review") counts.waiting++;
    }
  }
  const digest = await crypto.subtle.digest("SHA-256", encode.encode(JSON.stringify(records)));
  const fingerprint = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  return { version: 2, fingerprint, counts, records };
}

export async function migrateReviewStorage(kv, action, expected) {
  if (!kv) return { status: 503, result: { ok: false, message: "運営用KVが設定されていません。" } };
  if (!["inspect", "activate", "retire-index"].includes(action) || (action !== "inspect" && !/^[a-f0-9]{64}$/.test(expected ?? ""))) {
    return { status: 400, result: { ok: false, message: "移行方法または照合値が不正です。" } };
  }
  const active = await kv.get(baselineKey, "json");
  if (action === "retire-index") {
    if (active?.version !== 2 || active.fingerprint !== expected) return { status: 409, result: { ok: false, state: "baseline_mismatch" } };
    const currentIndex = await kv.get("review:index", "text");
    if (currentIndex && JSON.stringify(JSON.parse(currentIndex)) !== "[]") {
      const current = await collectReviewSnapshot(kv);
      if (current.fingerprint !== expected) return { status: 409, result: { ok: false, state: "source_changed" } };
      // Old handlers enumerate only this index. All original records and the backed-up index remain available.
      await kv.put("review:index", "[]");
    }
    return { status: 200, result: { ok: true, state: "retired", fingerprint: expected, counts: active.counts } };
  }
  if (active) {
    const matches = active.version === 2 && (action === "inspect" || expected === active.fingerprint);
    return { status: matches ? 200 : 409, result: { ok: matches, state: "active", fingerprint: active.fingerprint, counts: active.counts } };
  }
  const snapshot = await collectReviewSnapshot(kv);
  const summary = { fingerprint: snapshot.fingerprint, counts: snapshot.counts };
  if (action === "inspect") return { status: 200, result: { ok: true, state: "prepared", ...summary } };
  if (expected !== snapshot.fingerprint) return { status: 409, result: { ok: false, state: "source_changed", ...summary } };
  // A single KV value activates the complete baseline. All later operations write separate live keys.
  await kv.put(baselineKey, JSON.stringify(snapshot));
  return { status: 200, result: { ok: true, state: "active", ...summary } };
}

// The historical Pages deployments only address review:* and push:subscription:*.
export const baselineKey = "operator:v2:baseline";
const livePrefix = "operator:v2:live:";

export function storagePending() {
  return Response.json({ ok: false, message: "運営データを移行中です。" }, { status: 503, headers: { "Cache-Control": "no-store" } });
}

export async function openReviewStorage(kv) {
  if (!kv) return null;
  const snapshot = await kv.get(baselineKey, "json");
  if (snapshot?.version !== 2 || !snapshot.records || typeof snapshot.records !== "object") return null;
  const baseline = snapshot.records;

  async function get(key, type = "text") {
    const raw = await kv.get(livePrefix + key, "text") ?? baseline[key] ?? null;
    return raw === null || type !== "json" ? raw : JSON.parse(raw);
  }
  async function getMany(keys) {
    const values = new Map();
    for (let i = 0; i < keys.length; i += 100) {
      const batch = keys.slice(i, i + 100);
      const live = await kv.get(batch.map(key => livePrefix + key), "text");
      for (const key of batch) values.set(key, live.get(livePrefix + key) ?? baseline[key] ?? null);
    }
    return values;
  }
  return {
    get,
    getMany,
    put: (key, value) => kv.put(livePrefix + key, value),
    // Only used for expired v2 subscriptions. Subscriptions are never imported.
    delete: key => kv.delete(livePrefix + key),
  };
}

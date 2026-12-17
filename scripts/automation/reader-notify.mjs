import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { origin, publicArticle } from "../../src/lib/reader-notifications.mjs";

export function canNotify(args, result) {
  return !args.dryRun && !args.skipWrangler && !args.noVerify && !args.skipPostVerify && !args.verifyUrl
    && !result.errorReason && result.steps.verify?.status === "ok" && result.steps.postPublishVerify?.status === "ok";
}

export function newArticles(previous, current) {
  if (!previous?.buildId || !previous.articles?.length || !current?.buildId) throw new Error("baseline");
  const existing = new Set(previous.articles.map(item => item.slug));
  if (existing.has(undefined) || existing.size !== previous.articles.length) throw new Error("baseline");
  return current.articles.filter(item => !existing.has(item.slug) && publicArticle(item));
}

export async function notifyReaders(previous, current, secret, send = fetch) {
  const articles = newArticles(previous, current);
  const result = { status: "ok", articles: articles.length, sent: 0, failed: 0, expired: 0 };
  if (articles.length && !secret) throw new Error("credentials");
  for (const { slug } of articles) {
    let cursor;
    do {
      const response = await send(origin + "/api/reader/notify", {
        method: "POST", redirect: "error", signal: AbortSignal.timeout(30000),
        headers: { "Content-Type": "application/json", "X-Notify-Secret": secret },
        body: JSON.stringify({ slug, buildId: current.buildId, cursor }),
      });
      if (!response.ok) throw new Error("notify");
      const batch = await response.json();
      if (!batch.ok || (batch.next && batch.next === cursor)) throw new Error("batch");
      for (const key of ["sent", "failed", "expired"]) result[key] += batch[key] || 0;
      cursor = batch.next;
    } while (cursor);
  }
  if (result.failed) result.status = "warning";
  return result;
}

// Run HTTP requests in a child like search-notify. Never print credentials, endpoints or payloads.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const previous = JSON.parse(readFileSync(0, "utf8"));
    const current = JSON.parse(readFileSync("dist/reader-feed.json", "utf8"));
    console.log(JSON.stringify(await notifyReaders(previous, current, process.env.REVIEW_NOTIFY_SECRET)));
  } catch {
    console.log(JSON.stringify({ status: "warning", reason: "reader_notify_failed" }));
    process.exitCode = 1;
  }
}

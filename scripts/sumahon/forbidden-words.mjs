export function normalizeForbiddenWords(json) {
  return (json.patterns || []).map((p) => ({
    pattern: p.pattern,
    severity: p.severity === "warning" ? "warning" : "violation",
    kind: p.kind === "regex" ? "regex" : "literal",
    flags: p.flags || "",
    appliesTo: Array.isArray(p.appliesTo) ? p.appliesTo : ["mdx", "draft"],
    // 誤検知対策: この正規表現に一致する行は検査対象外にする
    //（例: slide_plan の「『最強』などの煽り文句は使わない」という禁止指示文）
    excludeLineRegex: typeof p.excludeLineRegex === "string" ? p.excludeLineRegex : null,
    note: p.note || "",
  }));
}

export function scanForbiddenWords(text, scope, patterns) {
  const findings = [];
  const lines = text.split(/\r?\n/);
  for (const p of patterns) {
    if (!p.appliesTo.includes(scope)) continue;
    let re;
    try {
      re = p.kind === "regex"
        ? new RegExp(p.pattern, p.flags.includes("g") ? p.flags : p.flags + "g")
        : new RegExp(p.pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
    } catch (e) {
      findings.push({ severity: "violation", code: "config", message: `パターン不正 "${p.pattern}": ${e.message}` });
      continue;
    }
    let excludeRe = null;
    if (p.excludeLineRegex) {
      try { excludeRe = new RegExp(p.excludeLineRegex); } catch { excludeRe = null; }
    }
    lines.forEach((line, idx) => {
      if (excludeRe && excludeRe.test(line)) return;
      if (re.test(line)) {
        findings.push({ severity: p.severity, code: "forbidden-word", line: idx + 1, pattern: p.pattern,
          message: `L${idx + 1}: 「${p.pattern}」${p.note ? `（${p.note}）` : ""} → ${line.trim().slice(0, 60)}` });
      }
      re.lastIndex = 0;
    });
  }
  return findings;
}

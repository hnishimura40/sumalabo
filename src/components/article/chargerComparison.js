import chargerProducts from "./chargerProducts.json";
// USB-C comparison, 2026-12-26. Ranking, pricing and references are in chargerProducts.json.
export function mountChargerStory() {
  const host = document.querySelector("#charge-story");
  if (!host) return;
  const one = (s, root = host) => root.querySelector(s);
  const all = (s, root = host) => Array.from(root.querySelectorAll(s));
  function node(tag, cls = "", text = "") {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    return el;
  }
  function link(id, text) {
    const a = document.createElement("a");
    a.href = "#" + id;
    a.textContent = text;
    return a;
  }
  function detail(label, parent) {
    const d = document.createElement("details");
    d.append(node("summary", "", label));
    parent.append(d);
    return d;
  }
  const yen = (n) => n.toLocaleString("ja-JP") + "円";
  const products = chargerProducts.map((p) => {
    const shop = node("div"), photo2 = node("figure", "r-photo");
    const rak = document.createElement("a"), am = document.createElement("a");
    rak.href = "https://hb.afl.rakuten.co.jp/hgc/55f569f3.98a66352.55f569f4.924c9179/?pc=" + encodeURIComponent(p.url) + "&m=" + encodeURIComponent(p.url);
    am.href = "https://www.amazon.co.jp/s?k=" + encodeURIComponent(p.maker + " " + p.model);
    for (const a of [rak, am]) {
      a.rel = "sponsored nofollow noopener";
      a.target = "_blank";
    }
    const img = new Image();
    img.alt = p.maker + " " + p.model;
    img.src = p.pic;
    img.loading = "lazy";
    const imageLink = rak.cloneNode(false);
    imageLink.append(img);
    photo2.append(imageLink, node("figcaption", "", p.rank === 7 ? "楽天市場\n白が対象" : p.rank === 6 ? "楽天市場\nグレー" : "写真：楽天市場"));
    rak.textContent = "楽天市場";
    am.textContent = "Amazon";
    shop.append(rak, am);
    return { ...p, photo: photo2, shop };
  });
  const f13 = [[[89, 66, 29], "単3・単4形の充電池を合計4本まで充電。", "USB-Cは入力用。スマホには給電できません。", "パナソニック公式"], [[65, 61, 31], "PCに最大100W。1.5mのケーブル付き。", "出力は1口。スマホと同時には使えません。", "Belkin公式・プラグ収納時"], [[48, 43, 28], "約52g。スマホ1台なら最大20W。", "2台をつなぐと各7.5Wまで。", "Anker Japan公式"], [[120, 68, 28], "コンセントに直接挿して充電池を充電。", "スマホやPCに給電する端子はありません。", "パナソニック公式"], [[56.5, 38, 31.5], "約105g。国内出張でPCを持ち歩く人に。", "日本国内専用。2口ではPC側は45Wまで。", "エレコム公式"], [[66, 40, 31], "USB-C 2口で45Wと20W。約130g。", "同時に使うとPCへ65Wは出せません。", "UGREENカナダ公式・同一SKUのインチ値をmmに換算した概算"], [[63, 62, 32.5], "USB-C①と②なら65Wと30W。", "3台をつなぐとPC側は最大45W。", "多摩電子工業公式・プラグを除く"], [[106, 93, 40], "手動設定でUSB-Cを2口とも100Wにできます。", "約640g。電源コードを使う据え置き型です。", "Anker Japan公式"], [[69, 55, 34], "3台同時でもUSB-C①は最大80W。", "3台接続時の2口目は12W、USB-Aは7.5W。", "Anker Japan公式"], [[52, 40.5, 38], "約112gで単独なら最大65W。", "メーカー販売終了。流通在庫のみです。", "エレコム公式"]], series = [[{ "day": "2026-12-01", "id": "K0001801807", "model": "BQ-CCE5", "price": 2325, "source": "962db963" }, { "day": "2026-12-26", "id": "K0001801807", "model": "BQ-CCE5", "price": 2325, "source": "https://kakaku.com/kaden/battery/ranking_2209/spec=101-2/" }], [{ "day": "2026-12-26", "id": "K0001791372", "model": "WCH025qc1.5WHB6", "price": 4306, "source": "https://kakaku.com/kaden/battery/ranking_2209/spec=101-2/" }], [{ "day": "2026-11-04", "id": "K0001660595", "model": "B2348N21", "price": 1290, "source": "d0070847" }, { "day": "2026-12-01", "id": "K0001660595", "model": "B2348N21", "price": 946, "source": "962db963" }, { "day": "2026-12-26", "id": "K0001660595", "model": "B2348N21", "price": 1290, "source": "https://kakaku.com/kaden/battery/ranking_2209/spec=101-2/" }], [{ "day": "2026-12-01", "id": "K0001074944", "model": "BQ-CC85", "price": 2607, "source": "962db963" }, { "day": "2026-12-26", "id": "K0001074944", "model": "BQ-CC85", "price": 2607, "source": "https://kakaku.com/kaden/battery/ranking_2209/spec=101-2/" }], [{ "day": "2026-12-01", "id": "K0001690130", "model": "EC-AC10367BK", "price": 2762, "source": "962db963" }, { "day": "2026-12-26", "id": "K0001690130", "model": "EC-AC10367BK", "price": 3490, "source": "https://kakaku.com/kaden/battery/ranking_2209/spec=101-2/" }], [{ "day": "2026-12-26", "id": "K0001546845", "model": "10334", "price": 2990, "source": "https://kakaku.com/kaden/battery/ranking_2209/spec=101-2/" }], [{ "day": "2026-12-26", "id": "K0001763978", "model": "PR-AP160UC3W", "price": 3280, "source": "https://kakaku.com/kaden/battery/ranking_2209/spec=101-2/" }], [{ "day": "2026-12-26", "id": "K0001654351", "model": "A2345541", "price": 19990, "source": "https://kakaku.com/kaden/battery/ranking_2209/spec=101-2/" }], [{ "day": "2026-12-26", "id": "K0001722328", "model": "B121BN41", "price": 9375, "source": "https://kakaku.com/kaden/battery/ranking_2209/spec=101-2/" }], [{ "day": "2026-12-01", "id": "K0001551606", "model": "EC-AC4465BK", "price": 2515, "source": "962db963" }, { "day": "2026-12-26", "id": "K0001551606", "model": "EC-AC4465BK", "price": 2490, "source": "https://kakaku.com/kaden/battery/ranking_2209/spec=101-2/" }]], manual13 = "https://lp.ankerjapan.com/hubfs/aoos/manual/A2345Manual.pdf";
  const basis13 = (p) => p.rank === 8 ? manual13 : p.rank === 7 ? p.refs[2][1] : p.refs[1][1];
  const sizeRef = (p) => p.rank === 6 ? p.refs[2][1] : p.watts ? p.refs[1][1] : p.refs[1][1].replace(".html", "/spec.html");
  for (const p of products) {
    p.dims = f13[p.rank - 1][0];
    p.facts["本体寸法"] = p.dims.join(" × ") + " mm" + (p.rank === 6 ? "（概算）" : "");
    if (p.rank === 8) {
      p.dual = [140, 100];
      p.triple = [100, 100, 22.5];
      p.facts["同時使用時"] = "C①② 140＋100W ／ C①②＋A 100＋100＋22.5W";
      p.trip = "C①②＋A・手動";
      p.two = "C①②・手動";
      p.refs.push(["手動配分図（4〜5ページ）", manual13]);
    }
    if (!p.watts) p.refs.push(["本体の寸法", sizeRef(p)]);
  }
  function ext13(title, href) {
    const el = node("a", "ext13", title + " ↗");
    el.href = href;
    el.target = "_blank";
    el.rel = "noopener";
    return el;
  }
  function pros13(el, p) {
    const [, plus, minus] = f13[p.rank - 1], wrap = node("div", "pm13");
    for (const [tag, text] of [["よい点", plus], ["注意点", minus]]) {
      const d = node("div");
      d.append(node("b", "", tag), node("span", "", text));
      wrap.append(d);
    }
    const old = el.querySelector(".note10,.cg-warn");
    if (old) old.replaceWith(wrap);
  }
  function diff13(table, current) {
    if (!current.length) return;
    const wrap = node("div", "diff13");
    wrap.setAttribute("aria-live", "polite");
    const base = current[0];
    wrap.append(node("div", "base13", current.length === 1 ? "もう1機種を選ぶと差額が出ます" : "左端の " + base.maker + " " + base.model + " を基準に比較"));
    const num = (a, b, unit) => a === b ? "同じ" : (a > b ? "＋" : "−") + Math.abs(a - b).toLocaleString("ja-JP") + unit;
    for (const p of current.slice(1)) {
      const row = node("div", "delta13");
      const ok = p.watts && base.watts;
      row.append(node("b", "", p.maker + " " + p.model));
      const specs = [["参考価格", num(p.price, base.price, "円")], ["重さ", num(p.grams, base.grams, "g")], ["1口最大", ok ? num(p.watts, base.watts, "W") : "用途違い"], ["Cを2口・PC側", !ok ? "用途違い" : p.dual.length && base.dual.length && p.rank !== 3 && base.rank !== 3 ? num(p.dual[0], base.dual[0], "W") : "比較対象外"]];
      for (const [label, text] of specs) {
        const cell = node("div");
        cell.append(node("small", "", label), node("strong", text.startsWith("＋") ? "up13" : text.startsWith("−") ? "down13" : "", text));
        row.append(cell);
      }
      wrap.append(row);
    }
    if (current.some((p) => [8, 9].includes(p.rank))) wrap.append(node("small", "", "2口はUSB-C①と②の例。A2345541は手動配分、B121BN41は70＋30W時の差。"));
    if (current.some((p) => p.end)) wrap.append(node("small", "", "EC-AC4465BKはメーカー販売終了。価格は流通在庫の参考値です。"));
    table.after(wrap);
  }
  const pair = [products[5], products[6]];
  function photo(p) {
    const box = p.photo.cloneNode(true);
    all("script", box).forEach((n) => n.remove());
    const img = box.querySelector("img");
    const anchor = box.querySelector("a"), cap = box.querySelector("figcaption");
    box.replaceChildren(anchor, cap);
    anchor.className = "cg-image";
    if (!cap.textContent.includes("楽天")) cap.prepend("写真：楽天市場 ");
    let retry = 0;
    img.addEventListener("error", () => {
      if (retry < 2) {
        retry++;
        setTimeout(() => {
          img.src = p.pic.replace("tshop.r10s.jp/", "thumbnail.image.rakuten.co.jp/@0_mall/");
        }, retry * 500);
        return;
      }
      box.classList.add("cg-missing");
      const fallback = node("i", "cg-mark " + (p.watts ? "m1" : "m3"));
      fallback.setAttribute("aria-hidden", "true");
      anchor.replaceChildren(fallback);
      box.replaceChildren(anchor, node("figcaption", "", "写真を販売店で見る ↗"));
    });
    return box;
  }
  function buy(p) {
    const box = p.shop.cloneNode(true);
    box.className = "cg-buy";
    all("a", box).forEach((a) => {
      a.textContent = a.textContent.includes("楽天") ? "楽天市場 ↗" : "Amazon ↗";
      a.append(node("small", "", "広告"));
      a.setAttribute("aria-label", p.model + " " + a.textContent);
    });
    return box;
  }
  function remaining(p) {
    const box = node("div", "cg-spec");
    const fields = ["ポート構成", "同時使用時", "充電規格・必要ケーブル", "入力電圧・プラグ", "国内の保証・窓口", "PSE表示"];
    for (const key of fields) {
      const value = p.facts[key];
      if (!value) continue;
      const line = node("div");
      const short = { "充電規格・必要ケーブル": "規格と配線", "入力電圧・プラグ": "電源", "国内の保証・窓口": "国内窓口", "ポート構成": "端子", "同時使用時": "同時出力" };
      line.append(node("b", "", short[key] || key), node("span", "", value));
      if (key === "同時使用時" && p.triple.length) {
        line.lastChild.replaceChildren(...value.split(" ／ ").map((v) => node("span", "line9", v)));
      }
      box.append(line);
      if (key === "同時使用時" && p.picked) {
        const scale = node("figure", "cg-split");
        const values = p.triple;
        scale.append(node("figcaption", "", "3台同時の最大出力"));
        for (const [i, v] of values.entries()) {
          const part = node("span", "", ["C①", "C②", p.rank === 7 ? "C③" : "A"][i] + "  " + v + "W");
          part.style.setProperty("--part", String(v / 45 * 100) + "%");
          scale.append(part);
        }
        box.append(scale);
      }
    }
    return box;
  }
  for (const [i, p] of pair.entries()) {
    const card = node("article", "cg-pick");
    card.dataset.target = p.id;
    const scene = node("div", "cg-hero");
    const cover = document.createElement("img");
    cover.src = host.querySelector("#cg-backgrounds img:nth-child(" + (i + 1) + ")").src;
    cover.width = 762;
    cover.height = 506;
    cover.alt = "";
    scene.append(cover, node("span", "", i ? "PCに65W必要なら" : "PCが45Wで足りるなら"), node("h3", "", i ? "スマホに30W" : "スマホに20W"));
    const body = node("div", "cg-pad"), main = node("div", "cg-model"), copy = node("div");
    copy.append(node("small", "", p.maker), node("h4", "", p.model), node("b", "", yen(p.price)));
    main.append(photo(p), copy);
    const metrics = node("div", "cg-metrics");
    for (const [label, val] of [["1口最大", p.watts + "W"], ["C①＋C②", p.dual.join("＋") + "W"], ["重さ", p.weight]]) {
      const stat = node("div");
      stat.append(node("span", "", label), node("b", "", val));
      metrics.append(stat);
    }
    const warning = node("p", "cg-warn", i ? "C①とC②に接続。3台目をつなぐとPC側は45Wまで。" : "スマホと同時ならPC側は45Wまで。65W出せるのは1台のとき。");
    body.append(main, metrics, warning, buy(p));
    detail("3台の配分・端子・保証", body).append(remaining(p));
    card.append(scene, body);
    one(".cg-pairs").append(card);
  }
  const groups = { spec: ["単独最大", "重さ", "本体寸法", "ポート構成", "同時使用時"], use: ["対応する機器", "USB PD", "PPS", "充電規格・必要ケーブル"], origin: ["メーカーの拠点", "製造国", "国内の保証・窓口", "入力電圧・プラグ", "PSE表示"] };
  const selected = /* @__PURE__ */ new Set();
  let topic = "spec";
  const compareButtons = /* @__PURE__ */ new Map();
  function compare() {
    const n = selected.size;
    one("#cg-count").textContent = n ? n + " / 3台を選択中" : "最大3台まで比較できます";
    one(".cg-controls a").hidden = !n;
    one("#cg-versus").hidden = !n;
    one("#cg-reset").hidden = !n;
    for (const [prod, btn] of compareButtons) {
      btn.setAttribute("aria-pressed", String(selected.has(prod)));
      btn.disabled = n === 3 && !selected.has(prod);
      btn.title = btn.disabled ? "選択中の機種を外すか、比較表の入れ替えを使ってください" : "";
      btn.hidden = btn.disabled;
      const slot = btn.parentElement;
      slot.querySelector("select")?.remove();
      if (btn.disabled) {
        const swap = document.createElement("select");
        swap.setAttribute("aria-label", prod.maker + " " + prod.model + "を比較に入れる");
        swap.add(new Option("入れ替え", "", true, true));
        swap.options[0].disabled = true;
        [...selected].forEach((q, i) => swap.add(new Option(q.maker + " " + q.model + "と交代", String(i))));
        swap.onchange = () => {
          const next = [...selected];
          next[Number(swap.value)] = prod;
          selected.clear();
          next.forEach((q) => selected.add(q));
          compare();
          one("#cg-versus").scrollIntoView({ block: "start", behavior: "instant" });
        };
        slot.append(swap);
      }
      btn.textContent = selected.has(prod) ? "✓ 選択中" : "＋ 比較";
    }
    const result = one(".cg-result");
    one("#cg-versus h2")?.replaceChildren(n + "機種の違いを比べる");
    result.replaceChildren();
    if (!n) {
      if (one("#shape13")) paintSize();
      return;
    }
    const table = document.createElement("table");
    const head = table.createTHead().insertRow();
    head.append(node("th", "", "比較項目"));
    const body = table.createTBody();
    for (const p of selected) {
      const col = node("th");
      col.append(link(p.id, p.model));
      head.append(col);
    }
    for (const k of ["参考価格", ...groups[topic]]) {
      const r = body.insertRow(), th = node("th", "", k);
      th.setAttribute("scope", "row");
      r.append(th);
      for (const p of selected) {
        const v = k === "参考価格" ? yen(p.price) : k === "単独最大" ? p.watts ? p.watts + "W" : "対象外" : k === "重さ" ? p.weight : p.facts[k] || "未確認";
        const cell = r.insertCell();
        cell.textContent = v;
        const metric = k === "参考価格" ? p.price : k === "単独最大" ? p.watts : k === "重さ" ? p.grams : 0;
        if (metric) {
          const top = Math.max(...Array.from(selected, (x) => k === "参考価格" ? x.price : k === "単独最大" ? x.watts : x.grams));
          const meter = node("i", "cg-meter");
          meter.style.setProperty("--meter", metric / top * 100 + "%");
          cell.append(meter);
        }
        if (k === "同時使用時" && p.triple.length) {
          cell.replaceChildren();
          const lines = [[p.two, ...p.dual.map((x) => x + "W")], [p.trip, ...p.triple.map((x) => x + "W")]];
          for (const [label, ...powers] of lines) {
            const chips = node("div", "cg-chips");
            chips.append(node("small", "", label));
            powers.forEach((w) => chips.append(node("span", "", w)));
            cell.append(chips);
          }
        }
      }
    }
    result.append(table);
    for (const a of all("thead a", table)) {
      const label = a.textContent;
      const pieces = label === "WCH025qc1.5WHB6" ? ["WCH025", "qc1.5WHB6"] : label.startsWith("EC-AC") ? [label.slice(0, 5), label.slice(5)] : label.startsWith("PR-") ? [label.slice(0, 6), label.slice(6)] : [label];
      a.replaceChildren(...pieces.map((s) => node("span", "model9", s)));
    }
    enhanceTable();
    if (one("#shape13")) paintSize();
  }
  const catalog2 = one(".cg-catalog");
  for (const p of products) {
    const card = node("article", "cg-unit");
    card.dataset.group = p.watts ? "usb" : "cell";
    card.id = "line-" + p.model;
    if (!p.picked) card.dataset.target = p.id;
    const title = node("div", "cg-row"), copy = node("div");
    copy.append(node("small", "", p.maker), node("h3", "", p.model), node("b", "", yen(p.price)));
    title.append(photo(p), copy);
    const tag = node("div", "cg-tag", p.watts ? p.watts + "W　·　約" + p.grams + "g" : "充電池専用");
    const action = node("div", "cg-select"), btn = document.createElement("button");
    btn.setAttribute("aria-label", p.model + "を比較");
    btn.onclick = () => {
      if (selected.has(p)) selected.delete(p);
      else if (selected.size < 3) selected.add(p);
      compare();
    };
    compareButtons.set(p, btn);
    action.append(tag, btn);
    const rank = node("div", "rank9");
    rank.append(node("span", "", p.rank + "位"), node("em", p.end ? "ended9" : "", !p.watts ? "充電池用" : p.end ? "メーカー販売終了" : p.picked ? "おすすめ" : ""));
    card.append(rank, title, action);
    const d = detail("仕様と価格を見る", card);
    if (p.picked) d.append(link(p.id, "おすすめの理由 ↑"));
    d.append(node("p", "", p.note));
    d.append(remaining(p));
    if (!p.end) d.append(buy(p));
    catalog2.append(card);
  }
  function pickButtons(key, cb) {
    const items = all("[data-" + key + "]");
    for (const b of items) b.onclick = () => {
      items.forEach((i) => i.setAttribute("aria-pressed", String(i === b)));
      cb(b.dataset[key]);
    };
  }
  const cards = all(".cg-unit");
  pickButtons("only", (v) => cards.forEach((c) => c.hidden = v !== "all" && v !== c.dataset.group));
  pickButtons("topic", (v) => {
    topic = v;
    compare();
  });
  one("#cg-reset").onclick = () => {
    selected.clear();
    compare();
  };
  compare();
  const badges11 = [
    ["cell", "充電池専用", "USB入力", "battery"],
    ["power", "最大100W", "PC 1台用", "bolt"],
    ["light", "約52g", "スマホ20W", "phone"],
    ["cell", "充電池専用", "コンセント式", "battery"],
    ["light", "約105g", "国内出張用", "bag"],
    ["dual", "2台同時", "45W＋20W", "devices"],
    ["power", "最大100W", "2台で65W＋30W", "bolt"],
    ["power", "最大140W", "最大6台", "bolt"],
    ["power", "最大100W", "2台で70W＋30W", "bolt"],
    ["end", "販売終了", "流通在庫のみ", "alert"]
  ];
  const marks11 = {
    battery: "M8 5h8v16H8z M10 2h4 M10.5 10h3 M12 8.5v3 M10.5 17h3",
    bolt: "M13.5 2 4 14h7l-1 8 10-13h-8z",
    phone: "M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2 M11 18.5h2",
    bag: "M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2 M9 7V3h6v4 M7 10v8 M17 10v8",
    devices: "M12 17H2V4h17v4 M5 20h7 M15 10h7v11h-7z M18 18h1",
    alert: "M12 3 1.8 21h20.4z M12 10v4 M12 17.5v.1"
  };
  function badge11(p) {
    const [k, label, extra, icon] = badges11[p.rank - 1];
    const badge = node("div", "f11 f11-" + k);
    badge.dataset.sku = p.model;
    const title = node("strong", "f11-head");
    title.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + marks11[icon] + '"/></svg>';
    title.append(document.createTextNode(label));
    badge.append(title, node("span", "f11-tail", extra));
    return badge;
  }
  function decorate11(card, p) {
    const [k] = badges11[p.rank - 1];
    card.classList.add("f11-" + k);
    const row = one(".rank9", card);
    row.lastChild.replaceWith(badge11(p));
    if (p.picked) row.firstElementChild.textContent += " ★";
  }
  function facts11(card, p) {
    const rows = all(".cg-spec > div", card);
    for (const row of rows) {
      const key = row.firstElementChild.textContent, box = row.lastElementChild;
      if (key === "端子" && p.watts) {
        const parts = p.facts["ポート構成"].split("・");
        box.replaceChildren(...parts.map((s) => node("span", "port11 " + (s.trim().startsWith("C") ? "portC" : "portA"), "USB-" + s.trim())));
      } else if (key === "同時出力" && p.watts) {
        const lines = p.facts["同時使用時"].split(" ／ ");
        box.replaceChildren(...lines.map((v) => {
          const el = node("span", "dist11");
          const m = v.match(/^(.+?) ([0-9.＋]+W)$/);
          if (!m) el.textContent = v;
          else {
            el.append(node("span", "", m[1]), node("strong", "", m[2]));
          }
          return el;
        }));
      } else if (key === "電源" && box.textContent.includes("専用")) box.classList.add("notice11");
    }
    const info = one(".note10", card);
    if (info) {
      const phrase = ["USB-Cからスマホへは給電できません。", "1台専用", "各7.5W", "充電池専用", "日本国内専用", "45Wと20W", "45＋30＋18W", "合計最大250W", "95＋5W", "メーカー販売終了"][p.rank - 1];
      const [a, b] = info.textContent.split(phrase);
      if (b !== void 0) info.replaceChildren(a, node("strong", p.end ? "notice11" : "focus11", phrase.replace("USB-C", "USB‑C")), b);
    }
  }
  const labels10 = ["USB入力の充電池用", "PCを1台、最大100W", "スマホ1台に20W", "コンセント式の充電池用", "国内出張用・約105g", "PC 45W＋スマホ20W", "PC 65W＋スマホ30W", "デスクで最大6台", "2口で70W＋30W", "メーカー販売終了"];
  const use10 = (p) => labels10[p.rank - 1];
  const code10 = (p) => node("small", "code10", p.model);
  function drawRows(axis) {
    const list = products.filter((p) => p.watts).sort((a, b) => axis === "watts" ? b.watts - a.watts : a[axis] - b[axis]);
    const max = Math.max(...list.map((p) => p[axis]));
    one("#cg-axis").textContent = { price: "参考価格の安い順", watts: "1口の最大出力が大きい順", grams: "本体が軽い順" }[axis];
    const bars = one(".cg-bars");
    bars.replaceChildren();
    const unit = (v, p) => v === "price" ? yen(p.price) : v === "watts" ? p.watts + "W" : "約" + p.grams + "g";
    for (const p of list) {
      const row = link("model-" + p.rank, "");
      row.className = "line10" + (p.picked ? " cg-hit" : "") + (p.end ? " end10" : "");
      const pic = document.createElement("img");
      pic.src = p.pic;
      pic.alt = "";
      pic.width = 58;
      pic.height = 58;
      pic.onerror = () => {
        if (pic.src.includes("tshop.r10s.jp/")) pic.src = pic.src.replace("tshop.r10s.jp/", "thumbnail.image.rakuten.co.jp/@0_mall/");
        else pic.hidden = true;
      };
      const brand = node("div", "brand10");
      brand.append(node("strong", "", p.maker), code10(p));
      const usage = node("div", "use10");
      usage.append(badge11(p), node("small", "", p.facts["ポート構成"].replace("C", "USB-C").replace(" A ", " USB-A ")));
      const meter = node("div", "meter10"), track = node("i"), bar = node("i");
      bar.style.width = p[axis] / max * 100 + "%";
      track.append(bar);
      const extra = ["price", "watts", "grams"].filter((v) => v !== axis).map((v) => (v === "watts" ? "最大" : "") + unit(v, p));
      meter.append(track, node("small", "", extra.join("　／　")));
      row.append(pic, brand, usage, meter, node("b", "", unit(axis, p)));
      bars.append(row);
    }
  }
  function enhanceTable() {
    const table = one(".cg-result table");
    if (!table) return;
    const current = [...selected];
    all("thead a", table).forEach((a, i) => {
      const p = current[i];
      a.href = "#model-" + p.rank;
      const head = a.parentElement;
      const brand = node("strong", "th10", p.maker);
      a.prepend(brand);
      const sel = document.createElement("select");
      sel.className = "swap10";
      sel.setAttribute("aria-label", i + 1 + "列目の機種を変更");
      sel.add(new Option("入れ替え", "", true, true));
      sel.options[0].disabled = true;
      for (const q of products) if (!selected.has(q)) sel.add(new Option(q.maker + "　" + q.model + "　" + (q.watts ? q.watts + "W" : "充電池用"), q.id));
      sel.onchange = () => {
        current[i] = products.find((q) => q.id === sel.value);
        selected.clear();
        current.forEach((q) => selected.add(q));
        compare();
        all(".swap10")[i].focus({ preventScroll: true });
      };
      head.append(sel);
    });
    const first = table.tBodies[0].insertRow(0);
    first.append(node("th", "", "使い方・特徴"));
    for (const p of current) first.insertCell().append(badge11(p));
    diff13(table, current);
  }
  pickButtons("axis", (v) => drawRows(v));
  drawRows("price");
  const sources = one(".cg-sources");
  function external(d, name, href) {
    const a = node("a", "", name + " ↗");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    d.append(a);
  }
  external(sources, "売れ筋の集計元｜価格.com", "https://kakaku.com/kaden/battery/ranking_2209/spec=101-2/");
  const method = detail("選び方と価格の読み方", sources);
  for (const msg of ["売れ筋の上位10機種から、充電池用2機種を分けました。比較の順位は価格.comの掲載順です。", "おすすめはUSB PD対応・国内窓口・PSEの記載を確認した販売終了品以外が対象。PC＋スマホで45＋20W、65＋30Wを満たす各候補から、参考価格を基に選びました。", "価格は12月26日取得の価格.com掲載額。販売店のセール・クーポン・ポイントは反映しません。重量は公称値または販売店の表示です。"]) method.append(node("p", "", msg));
  for (const p of products) {
    const card = one('[data-target="' + p.id + '"]');
    card.id = p.id;
    const d = detail(p.maker + "　" + p.model, sources);
    for (const [name, href] of p.refs) external(d, name, href);
  }
  const $ = (s) => document.querySelector(s);
  const planner = node("section", "planner13");
  planner.id = "find13";
  planner.innerHTML = '<div class="qhead13"><h2>どの機器を一緒に充電する？</h2><span>USB充電器 8機種</span></div><div class="presets13"></div><div class="targets13"></div><p class="how13">必要な出力を選択。2台ならUSB‑Cを2口、3台目にはUSB‑Aを使います。</p><div class="out13" aria-live="polite"></div><div class="actions13"></div><div class="res13"></div><p class="how13">各端子の公称上限で照合。機器やケーブルによって実際の電力は変わります。販売終了品は候補から外しています。</p>';
  const select13 = [], qs = (s) => planner.querySelector(s);
  const choices = [[0, 45, 65, 90, 100], [0, 10, 20, 30], [0, 5, 10, 15]];
  for (const [i, label] of ["PC", "スマホ", "小物"].entries()) {
    const d = node("label");
    const field = node("div"), sel = document.createElement("select");
    sel.setAttribute("aria-label", label + "に必要な電力");
    sel.id = "target13-" + i;
    for (const n of choices[i]) sel.add(new Option(n ? n + "W" : "なし", n));
    select13.push(sel);
    sel.onchange = calc13;
    field.append(node("span", "", label), sel);
    d.append(field);
    qs(".targets13").append(d);
  }
  for (const [title, values] of [["スマホだけ", [0, 20, 0]], ["PCだけ", [65, 0, 0]], ["PC＋スマホ", [65, 20, 0]], ["3台同時", [65, 10, 5]]]) {
    const b = node("button", "", title);
    b.type = "button";
    b.dataset.preset = values.join(",");
    b.onclick = () => {
      values.forEach((v, i) => select13[i].value = v);
      calc13();
    };
    qs(".presets13").append(b);
  }
  host.prepend(planner);
  function calc13() {
    const req = select13.map((s) => Number(s.value));
    select13[0].options[0].disabled = !req[1];
    select13[1].options[0].disabled = !req[0];
    select13[2].disabled = !(req[0] && req[1]);
    if (select13[2].disabled) {
      select13[2].value = 0;
      req[2] = 0;
    }
    const ask = req.filter(Boolean), n = ask.length;
    [...qs(".presets13").children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === (n === 3 ? 3 : n === 2 ? 2 : req[0] ? 1 : 0))));
    const roles = n === 1 ? [req[0] ? "PC" : "スマホ"] : ["PC", "スマホ", "小物"], ports = ["C①", "C②", "A"];
    const ranks = products.filter((p) => p.watts).map((p) => {
      let vals = n === 1 ? [p.watts] : n === 2 ? p.dual : p.rank === 7 ? [45, 30, 18] : p.triple;
      let state = 0, note = "公称値で条件内";
      if (p.end) {
        state = 4;
        note = "メーカー販売終了";
      } else if (n > 1 && [2, 3].includes(p.rank)) {
        state = 3;
        note = "USB-Cが1口のみ";
        vals = [];
      } else if (vals.length !== n) {
        state = 2;
        note = "配分が未確認";
      } else if (ask.some((v, j) => v > vals[j])) {
        state = 3;
        note = ask.map((v, j) => v > vals[j] ? roles[j] + "に" + (v - vals[j]) + "W不足" : "").filter(Boolean).join("・");
        if (n === 2 && p.rank === 9) note = "70＋30W、95＋5Wとも不足";
      } else if (n > 1 && p.rank === 8) {
        state = 1;
        note = "手動配分の設定が必要";
      } else if (n === 2 && p.rank === 9) {
        state = 1;
        note = "70＋30W時のみ。95＋5Wでは不足";
      }
      return { p, vals, state, note };
    }).sort((a, b) => a.state - b.state || a.p.price - b.p.price);
    const box = qs(".out13"), items = qs(".res13"), ops = qs(".actions13");
    box.replaceChildren();
    items.replaceChildren();
    ops.replaceChildren();
    const direct = ranks.filter((r) => !r.state), conditional = ranks.filter((r) => r.state === 1);
    const summary = node("div", "sum13");
    for (const [txt, count] of [["条件内", direct.length], ["条件付き", conditional.length], ["不足", ranks.filter((r) => r.state === 3).length], ["終売", ranks.filter((r) => r.state === 4).length], ["未確認", ranks.filter((r) => r.state === 2).length]]) {
      if (count || txt === "条件内") summary.append(node("span", "", txt + " " + count + "件"));
    }
    const best = ranks[0];
    box.append(summary);
    if (best.state < 2) {
      const lead = node("div", "best13"), copy = node("div");
      copy.append(node("small", "", best.state === 1 ? "条件付きで使える候補" : "条件内で参考価格が最も低い機種"), node("b", "", best.p.maker + " " + best.p.model), node("strong", "", yen(best.p.price)));
      lead.append(photo(best.p), copy, link("model-" + best.p.rank, "仕様を見る ↓"));
      box.append(lead);
    } else box.append(node("strong", "", "指定した組み合わせを満たす機種は確認できません。"));
    const add13 = node("button", "compare13", "候補を比較表に入れる ↓");
    const top = ranks.filter((r) => r.state <= 1).slice(0, 3);
    if (top.length > 1) {
      add13.textContent = top.length + "機種を比較表に入れる ↓";
      add13.onclick = () => {
        selected.clear();
        top.forEach(({ p }) => selected.add(p));
        one("[data-topic=spec]").click();
        one("#cg-versus").scrollIntoView({ block: "start" });
      };
      ops.append(add13);
    }
    for (const { p, vals, state, note } of ranks) {
      const row = node("div", "option13 st" + state);
      row.dataset.rank = p.rank;
      row.dataset.state = state;
      const caption = link("model-" + p.rank, "");
      caption.append(node("b", "", p.maker), node("small", "", p.model));
      const pills = node("div", "pills13");
      if (vals.length === n) vals.forEach((v, i) => {
        const pill = node("div", state === 4 ? "" : v >= ask[i] ? "ok13" : "low13");
        pill.append(node("small", "", ports[i]), node("strong", "", v + "W"));
        pills.append(pill);
      });
      else pills.append(node("span", "", "端子不足"));
      const money = node("div", "money13");
      money.append(node("b", "", yen(p.price)), ext13(p.rank === 8 ? "配分図" : "資料", basis13(p)));
      row.append(caption, pills, node("div", "why13", note), money);
      items.append(row);
    }
  }
  qs('[data-preset="65,20,0"]').click();
  one(".cg-delta").innerHTML = "<span><b>差額</b> <strong>290円</strong></span><span>2口使用時のPC側が <strong>45W → 65W</strong></span><span>重さは <strong>＋100g</strong></span>";
  one(".cg-qa details:last-child p").textContent = "スマホに20W以上を割り当てながら、PCに45Wまたは65Wを供給できる機種を比較。販売終了のEC-AC4465BKは、価格が残っていても選外です。";
  const scenes = [[pair[0], "PCとスマホ", "45W ＋ 20W", "PCは45Wで足りる？ USB-Cを2本使う例。"], [products[4], "出張でPCを充電", "約105g ・ 最大67W", "国内専用。PCだけなら最大67W。2口では45Wまで。"], [pair[1], "机の上で3台", "45W ＋ 30W ＋ 20W", "USB-Cを3本。3本目をUSB-Aに替えると、そこは18Wに。"]];
  all(".cg-scenes a").forEach((a, i) => {
    const [p, h, b, t] = scenes[i];
    a.href = "#" + p.id;
    one("h3", a).textContent = h;
    one("b", a).textContent = b;
    one("p", a).textContent = t;
    one("strong", a).textContent = p.model + (i === 1 ? "　↓" : "　↑");
  });
  const lineup = one(".cg-catalog");
  lineup.before(node("p", "cg-foot", "価格.com 売れ筋順　／　12月19日〜25日集計。おすすめ順とは異なります。"));
  const quick = node("button", "quick9", "おすすめ2台と軽量モデルを比較 →");
  quick.type = "button";
  one(".cg-delta").after(quick);
  quick.onclick = () => {
    selected.clear();
    for (const p of [...pair, products[4]]) selected.add(p);
    one("[data-only=all]").click();
    one("[data-topic=spec]").click();
    one("#cg-versus").scrollIntoView({ block: "start", behavior: "instant" });
  };
  const vs = one("#cg-versus");
  one("#cg-all").before(vs);
  const compareHead = node("header", "cg-title");
  compareHead.innerHTML = "<div><small>04　/　COMPARE</small><h2>3機種の違いを比べる</h2></div>";
  vs.querySelector("h3").replaceWith(compareHead);
  compareHead.append(one(".cg-switch", vs));
  compareHead.after(node("p", "cg-foot", "列ごとに機種を変更できます。CとAは端子の種類、①②③は端子の番号です。"));
  one("#cg-all h2").textContent = "全10機種の写真と仕様";
  one("#cg-all .cg-title small").textContent = "05　/　LINEUP";
  one("#cg-check .cg-title small").textContent = "06　/　CHECK";
  one("#cg-data .cg-title small").textContent = "07　/　SOURCES";
  one("#cg-plot h2").textContent = "USB充電器8機種を比較";
  one(".cg-key span").textContent = "オレンジの棒はおすすめの2台。行を押すと詳しい仕様へ。写真は楽天市場。";
  one('.cg-nav a[href="#cg-scenes"]').replaceWith(link("cg-versus", "3機種比較"));
  one('.cg-nav a[href="#cg-plot"]').after(one('.cg-nav a[href="#cg-versus"]'));
  one(".cg-aside p").prepend("Panasonic の ");
  all(".cg-scenes strong").forEach((el, i) => el.prepend(scenes[i][0].maker + "　"));
  all(".shift b").forEach((b, i) => b.prepend(products[[4, 9, 2][i]].maker + "　"));
  all(".cg-pick details,.cg-unit details").forEach((d) => {
    const div = node("div", "spec10");
    div.append(...[...d.children].slice(1));
    d.replaceWith(div);
  });
  all(".cg-unit").forEach((el, i) => {
    const p = products[i], main = one(".cg-row", el);
    main.id = "model-" + p.rank;
    decorate11(el, p);
    one(".cg-row small", el).classList.add("brandname10");
    const spec = one(".cg-spec", el);
    const figure = spec.querySelector("figure");
    if (figure) figure.remove();
    const original = one(".spec10 p", el);
    original.className = "note10";
    facts11(el, p);
    const a = el.querySelector(".spec10>a");
    if (a) a.remove();
    const footer = one(".spec10", el);
    if (p.end) {
      const off = node("a", "maker10", "メーカーの販売終了案内 ↗");
      off.href = p.refs[1][1];
      off.rel = "noopener";
      off.target = "_blank";
      footer.append(off);
    }
  });
  all(".cg-pick .cg-model small").forEach((el) => el.classList.add("brandname10"));
  const check = one("#cg-check");
  const advice = [
    ["必要な電力を確認", "スマホをつないだときも、PCに必要な電力を供給できるか確認します。"],
    ["端子とケーブルを確認", "USB-Cは端子の形。60Wを超える場合は5A対応のケーブルを選びます。"],
    ["旅行先で使える？", "入力電圧とプラグの形を確認。エレコムの67W機は日本国内専用です。"],
    ["PSE表示と国内保証", "本体のPSE表示に加え、保証期間と問い合わせ先を確認しておきましょう。"]
  ];
  all(".cg-advice details", check).forEach((d, i) => {
    const item = node("article", "tip10");
    item.append(one("i", d), node("h3", "", advice[i][0]), node("p", "", advice[i][1]));
    d.replaceWith(item);
  });
  const qa = one(".cg-qa");
  qa.replaceChildren();
  for (const [q, a] of [["100Wなら2台とも100W？", "多摩電子工業の100W機は、USB-Cの①と②に同時につなぐと65Wと30Wに分かれます。"], ["買い替えは必要？", "今の充電器で使う台数と必要な出力をまかなえるなら、そのまま使えます。"], ["なぜこの2機種？", "スマホに20W以上を割り当てたまま、PCに45Wか65Wを供給できる機種を価格で選びました。"]]) {
    const r = node("article", "answer10");
    r.append(node("h3", "", q), node("p", "", a));
    qa.append(r);
  }
  one(".cg-controls a").textContent = "比較表へ ↑";
  const restore = node("button", "restore10", "最初の3台に戻す");
  restore.onclick = () => quick.click();
  one(".cg-controls").append(restore);
  const viz = node("section", "viz13");
  viz.id = "shape13";
  viz.innerHTML = '<header class="cg-title"><div><small>05　/　SIZE</small><h2>バッグに収まる大きさは？</h2></div></header><p class="cg-foot">比較表で選んだ機種の本体寸法。長い辺を横にそろえ、3辺のうち最も短い辺を厚みとして表示します。</p><div class="faces13"></div><div class="vizfoot13"><span>目盛りは10mm間隔。画面上の長さは原寸ではありません。</span><a href="#cg-versus">比較する機種を変更 ↑</a></div>';
  vs.after(viz);
  function paintSize() {
    const el = one(".faces13");
    const chosen = [...selected];
    el.replaceChildren();
    if (!chosen.length) {
      el.append(node("p", "", "商品欄で比較したい機種を選んでください。"), link("cg-all", "機種を選ぶ ↓"));
      return;
    }
    const w = chosen.length * 145;
    let shapes = "";
    const cs = ["#52bfff", "#ffbc66", "#68dfbc"];
    chosen.forEach((p, i) => {
      const [x, y, z] = p.dims, mid = 145 * i + 72.5;
      shapes += '<g transform="translate(' + mid + ',0)"><rect x="' + -x / 2 + '" y="' + (110 - y) + '" width="' + x + '" height="' + y + '" rx="5" fill="' + cs[i] + '" fill-opacity=".24" stroke="' + cs[i] + '"/><path d="M' + -x / 2 + " 116v4m0 -2h" + x + 'm0 -2v4" stroke="' + cs[i] + '" stroke-width=".9"/><text x="0" y="132" fill="' + cs[i] + '">' + x + ' mm</text><text x="0" y="' + (104 - y / 2) + '" fill="#ffffff">' + y + '</text><rect x="' + -x / 2 + '" y="' + (183 - z) + '" width="' + x + '" height="' + z + '" rx="3" fill="' + cs[i] + '" fill-opacity=".58" stroke="' + cs[i] + '"/><text x="0" y="199" fill="' + cs[i] + '">厚み ' + z + " mm</text></g>";
    });
    const graphic = node("div", "graphic13");
    graphic.innerHTML = '<svg aria-hidden="true" viewBox="0 0 ' + w + ' 207" width="100%" style="max-width:' + chosen.length * 300 + 'px"><defs><pattern id="grid13" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#30455e" stroke-width=".45"/></pattern></defs><rect width="100%" height="100%" fill="url(#grid13)"/><g text-anchor="middle" font-size="11" font-family="Arial,sans-serif" font-weight="bold">' + shapes + "</g></svg>";
    const labels = node("div", "dimlabels13"), numbers = node("div", "numbers13");
    labels.style.maxWidth = numbers.style.maxWidth = chosen.length * 300 + "px";
    labels.style.gridTemplateColumns = numbers.style.gridTemplateColumns = "repeat(" + chosen.length + ",minmax(0,1fr))";
    for (const [i, p] of chosen.entries()) {
      const label = node("div");
      label.style.color = cs[i];
      const mini = document.createElement("img");
      mini.alt = "";
      mini.src = p.pic;
      mini.onerror = () => {
        if (mini.src.includes("tshop.r10s.jp/")) mini.src = mini.src.replace("tshop.r10s.jp/", "thumbnail.image.rakuten.co.jp/@0_mall/");
        else mini.hidden = true;
      };
      label.append(mini, node("b", "", p.maker), node("small", "", p.model));
      labels.append(label);
      const nums = node("div");
      nums.append(node("b", "", p.dims.join("×") + " mm"), node("small", "", p.weight), ext13("寸法の出典", sizeRef(p)));
      numbers.append(nums);
    }
    el.append(labels, graphic, numbers);
    if (chosen.some((p) => [2, 6, 7].includes(p.rank))) el.append(node("p", "dimnote13", chosen.filter((p) => [2, 6, 7].includes(p.rank)).map((p) => p.maker + "は" + { 2: "プラグ収納時", 6: "同一SKUの海外公称値から換算した概算", 7: "プラグを除く寸法" }[p.rank]).join("。") + "。"));
  }
  const hist = node("section", "hist13");
  hist.id = "prices13";
  viz.after(hist);
  hist.innerHTML = '<header class="cg-title"><div><small>06　/　HISTORY</small><h2>前回からいくら変わった？</h2></div></header><p class="cg-foot">価格.comの参考価格を同じ型番・色で比較。棒は機種ごとに0円から表示し、差額は直近2回の比較です。</p><div class="trends13"></div>';
  const dates13 = [...new Set(series.flat().map((r) => r.day))].sort();
  for (const p of products.filter((p2) => series[p2.rank - 1].length >= 2).sort((a, b) => Number(!a.watts) - Number(!b.watts) || series[b.rank - 1].length - series[a.rank - 1].length)) {
    const arr = series[p.rank - 1], last = arr.at(-1).price, prior = arr.at(-2).price, max = Math.max(...arr.map((v) => v.price));
    const cell = node("article", "trend13"), cap = link("model-" + p.rank, "");
    cap.append(node("b", "", p.maker), node("span", "", p.model + (p.end ? "・終売" : "")));
    const bars = node("div", "bars13");
    for (const day of dates13) {
      const rec = arr.find((x) => x.day === day), v = node("div");
      const rod = node("i");
      rod.style.height = rec ? Math.round(rec.price / max * 53) + "px" : "0px";
      v.append(node("strong", "", rec ? yen(rec.price) : "記録なし"), rod, node("small", "", day.slice(5).replace("-", "/")));
      bars.append(v);
    }
    const delta = last - prior;
    cell.append(cap, bars, node("b", delta > 0 ? "plus13" : delta < 0 ? "minus13" : "flat13", delta > 0 ? "前回比 ＋" + yen(delta) : delta < 0 ? "前回比 −" + yen(-delta) : "前回と同じ"));
    one(".trends13", hist).append(cell);
  }
  const single = node("article", "trend13 new13");
  single.append(node("b", "", "今回が初記録"));
  for (const p of products.filter((p2) => series[p2.rank - 1].length === 1)) single.append(link("model-" + p.rank, p.maker + " " + p.model + "　" + yen(p.price)));
  one(".trends13", hist).append(single);
  hist.append(node("p", "cg-foot", "2026年の記録です。価格の記録がない日は補っていません。送料・還元・販売店の特価は別途ご確認ください。"));
  one("#cg-all .cg-title small").textContent = "07　/　LINEUP";
  one("#cg-check .cg-title small").textContent = "08　/　CHECK";
  one("#cg-data .cg-title small").textContent = "09　/　SOURCES";
  const nav13 = one(".cg-nav");
  nav13.replaceChildren(...[["find13", "診断"], ["cg-best", "おすすめ"], ["cg-plot", "8機種"], ["cg-versus", "比較表"], ["shape13", "サイズ"], ["prices13", "価格推移"], ["cg-all", "商品一覧"], ["cg-check", "選び方"]].map(([id, t]) => link(id, t)));
  one(".cg-qa article:last-child h3").textContent = "なぜおすすめは2機種？";
  one(".cg-qa article:last-child p").textContent = "8機種の診断は電力と端子で判定。おすすめは国内窓口なども確認し、PCに45Wまたは65W、スマホに20W以上を供給できる機種から参考価格で選んでいます。";
  all(".cg-pick").forEach((el, i) => pros13(el, pair[i]));
  all(".cg-unit").forEach((el, i) => {
    const p = products[i];
    pros13(el, p);
    const line = node("div", "rowdim13");
    line.append(node("b", "", "本体寸法"), ext13(p.facts["本体寸法"], sizeRef(p)));
    one(".cg-spec", el).append(line);
  });
  one(".cg-key span").textContent = "オレンジの棒はおすすめ2台。行を押すと詳しい仕様へ。写真は楽天市場。";
  one(".cg-delta").after(link("prices13", "価格の推移を見る ↓"));
  one("#cg-all h2").textContent = "商品写真と詳しい仕様";
  one('[data-only="usb"]').click();
  for (const p of [...pair, products[4]]) selected.add(p);
  compare();
  function navigate(id) {
    const card = document.getElementById(id)?.closest(".cg-unit");
    if (!card?.matches(".cg-unit")) return;
    if (card.hidden) one('[data-only="all"]').click();
  }
  host.addEventListener("click", (ev) => {
    const a = ev.target.closest('a[href^="#"]');
    if (a) navigate(a.hash.slice(1));
  });
  const originalContent = document.querySelector(".charge-page .article-content");
  if (originalContent) {
    originalContent.hidden = true;
    for (const el of originalContent.querySelectorAll("[id]")) if (host.querySelector("#" + CSS.escape(el.id))) el.removeAttribute("id");
  }
  host.hidden = false;
  setupNavigation();
  const toolbar = document.querySelector(".charge-page .gr-launch");
  if (toolbar) toolbar.hidden = true;
  const jump = () => {
    const id = location.hash.slice(1);
    if (!id.startsWith("product-") && !id.startsWith("model-")) return;
    navigate(id);
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  };
  window.addEventListener("hashchange", jump);
  jump();
}
function setupNavigation() {
  const q = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)];
  const nav = q(".cg-nav"), story = q("#charge-story");
  const meta = document.createElement("div");
  meta.className = "info14";
  meta.append(q(".article-breadcrumb"), q(".ad-disclosure"));
  q(".cover14").before(meta);
  q(".charge-date").classList.add("stamp14");
  q("#cg-data .cg-title").after(q(".charge-date"));
  story.prepend(nav);
  const heads = [
    ["find13", "充電器を選ぶ", "診断"],
    ["cg-best", "PCとスマホにおすすめの2台", "おすすめ"],
    ["cg-plot", "USB充電器8機種を比較", "グラフ"],
    ["cg-versus", null, "比較表"],
    ["shape13", "本体サイズを比べる", "サイズ"],
    ["prices13", "参考価格の推移", "価格推移"],
    ["cg-all", "商品写真と詳しい仕様", "商品一覧"],
    ["cg-check", "買う前に見るところ", "選び方"],
    ["cg-data", "選定基準と出典", "出典"]
  ];
  nav.replaceChildren();
  for (const [i, [id, title, label]] of heads.entries()) {
    const h = q("#" + id + " h2"), cap = h.parentElement.querySelector("small");
    if (cap) cap.remove();
    if (title) h.textContent = title;
    const num = String(i + 1).padStart(2, "0");
    h.dataset.number = num;
    const a = document.createElement("a");
    a.href = "#" + id;
    a.textContent = label;
    a.dataset.number = num;
    nav.append(a);
  }
  q("#cg-scenes .cg-title small").remove();
  q("#cg-scenes h2").textContent = "使う場面から選ぶ";
  q(".qhead13 span").textContent = "2026年12月26日 確認";
  q(".targets13 label span").textContent = "ノートPC";
  q(".targets13 label:last-child span").textContent = "イヤホンなど";
  const watch = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) {
      const id = e.target.id === "cg-scenes" ? "cg-best" : e.target.id;
      for (const a of nav.children) a.toggleAttribute("data-current", a.hash === "#" + id);
    }
  }, { rootMargin: "-16% 0px -65% 0px" });
  for (const [id] of heads) watch.observe(q("#" + id));
  watch.observe(q("#cg-scenes"));
  const back = document.createElement("a");
  back.className = "back14";
  back.href = "#top14";
  back.textContent = "↑";
  back.setAttribute("aria-label", "記事の先頭へ");
  q("#cg-data").append(back);
  const check = () => back.hidden = scrollY < innerHeight;
  check();
  addEventListener("scroll", check, { passive: true });
  const refreshPhotos = () => {
    const pics = all(".dimlabels13 img");
    all(".cg-result .swap10").forEach((field, i) => {
      const head = field.closest("th,td");
      if (!head || !pics[i]) return;
      head.querySelector(".mini14")?.remove();
      const pic = pics[i].cloneNode();
      pic.className = "mini14";
      pic.alt = "";
      pic.hidden = false;
      pic.onerror = () => {
        if (pic.src.includes("tshop.r10s.jp/")) pic.src = pic.src.replace("tshop.r10s.jp/", "thumbnail.image.rakuten.co.jp/@0_mall/");
        else pic.hidden = true;
      };
      head.prepend(pic);
    });
  };
  refreshPhotos();
  new MutationObserver(refreshPhotos).observe(q(".faces13"), { childList: true });
  const retry14 = (im) => {
    if (!im.closest("#charge-story") || !im.src.includes("rakuten.co.jp/") && !im.src.includes("r10s.jp/")) return;
    if (im.dataset.attempt14 || !im.isConnected) return;
    im.dataset.attempt14 = "1";
    const url = im.src;
    setTimeout(() => {
      if (im.isConnected && !im.naturalWidth && im.src === url) {
        im.hidden = false;
        im.src = url;
      }
    }, 900);
  };
  story.addEventListener("error", (e) => {
    if (e.target instanceof HTMLImageElement) retry14(e.target);
  }, true);
  for (const im of all("#charge-story img")) if (im.complete && !im.naturalWidth) retry14(im);
}

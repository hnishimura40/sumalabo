// 画面の描画：frames.json（1行=1状態）を読み、口の開閉2枚ずつPNGにする。サムネイル案も同じ仕組みで作る。
// 使い方: node render.mjs <frames.json> <出力フォルダ>
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // 環境に入っているものを使う

const [framesPath, outDir] = process.argv.slice(2);
const data = JSON.parse(fs.readFileSync(framesPath, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{width:1920px;height:1080px;overflow:hidden;font-family:"Noto Sans CJK JP","IPAPGothic",sans-serif;
  background:linear-gradient(160deg,#12233f 0%,#1c3a5e 55%,#234a6b 100%);color:#16202c}
.chip{position:absolute;left:300px;top:22px;font-size:26px;color:#cfe3f5;letter-spacing:.06em}
.prog{position:absolute;right:300px;top:22px;font-size:24px;color:#9fbad3}
.panel{position:absolute;left:290px;top:66px;width:1340px;height:720px;background:#fdfcf8;border-radius:26px;
  box-shadow:0 14px 40px rgba(0,0,0,.35);padding:44px 56px;display:flex;flex-direction:column}
.panel h1{font-size:52px;line-height:1.25;font-weight:900;color:#0e3a5c;border-left:14px solid #e8a33d;padding-left:22px;margin-bottom:30px}
.body{flex:1;display:flex;flex-direction:column;justify-content:center;gap:20px}
.item{font-size:38px;line-height:1.4;font-weight:700;padding:16px 24px;border-radius:16px;background:#eef3f7;color:#55626f;display:flex;gap:18px;align-items:flex-start}
.item .n{flex:none;width:58px;height:58px;border-radius:50%;background:#9db3c6;color:#fff;display:flex;align-items:center;justify-content:center;font-size:32px;margin-top:-2px}
.item.on{background:#fff3d6;color:#14202b;outline:5px solid #e8a33d}
.item.on .n{background:#d9822b}
.item.plain{color:#14202b}
table{width:100%;border-collapse:separate;border-spacing:0 12px;font-size:36px;font-weight:700}
th{background:#0e3a5c;color:#fff;padding:14px 22px;text-align:left;font-size:30px}
td{background:#eef3f7;color:#55626f;padding:13px 22px;line-height:1.35}
tr.on td{background:#fff3d6;color:#14202b;border-top:5px solid #e8a33d;border-bottom:5px solid #e8a33d}
tr.plain td{color:#14202b}
.note{font-size:28px;line-height:1.45;color:#5b6772;padding:12px 20px;border-radius:12px}
.note.on{background:#fff3d6;color:#14202b;outline:4px solid #e8a33d;font-weight:700}
.title .big{font-size:66px;font-weight:900;color:#0e3a5c;line-height:1.3;text-align:center}
.title .sub{font-size:40px;color:#4a5a69;text-align:center;margin-top:28px;font-weight:700}
.src{font-size:22px;color:#8a949e;text-align:right;margin-top:8px}
.chara{position:absolute;bottom:250px;width:250px;text-align:center;transition:none}
.chara.l{left:22px}.chara.r{right:22px}
.chara .tag{margin-top:6px;font-size:22px;color:#dfeaf4;background:rgba(0,0,0,.35);border-radius:10px;padding:4px 8px;display:inline-block}
.chara.off{filter:brightness(.72);transform:scale(.92)}
.sub-bar{position:absolute;left:60px;right:60px;bottom:34px;height:196px;border-radius:22px;background:rgba(8,16,28,.82);
  display:flex;align-items:center;justify-content:center;padding:14px 48px;text-align:center}
.sub-bar p{font-size:50px;line-height:1.38;font-weight:900;color:#fff;paint-order:stroke fill;-webkit-text-stroke:9px var(--c)}
.sub-bar p.s{font-size:42px}
.proto{position:absolute;right:24px;top:20px;font-size:20px;color:#ffd9a0;background:rgba(0,0,0,.4);padding:4px 12px;border-radius:8px}
`;

// 立ち絵は差し替え枠。既存素材は規約を確認できるまで使わず、自作の仮の人形を置く。
function chara(who, open) {
  const c = who === 'R' ? { face: '#ffe9d6', hair: '#5a3b2a', acc: '#d43c3c', name: '霊夢（仮の絵）' }
                        : { face: '#ffe9d6', hair: '#e6c14a', acc: '#2b2b33', name: '魔理沙（仮の絵）' };
  const mouth = open ? '<ellipse cx="125" cy="168" rx="20" ry="16" fill="#a8323a"/>'
                     : '<path d="M105 166 Q125 178 145 166" stroke="#7a2a30" stroke-width="6" fill="none" stroke-linecap="round"/>';
  return `<svg width="250" height="240" viewBox="0 0 250 240">
  <ellipse cx="125" cy="130" rx="112" ry="100" fill="${c.hair}"/>
  <ellipse cx="125" cy="140" rx="96" ry="84" fill="${c.face}"/>
  <rect x="60" y="22" width="130" height="34" rx="12" fill="${c.acc}"/>
  <ellipse cx="88" cy="126" rx="11" ry="17" fill="#2b2b33"/><ellipse cx="162" cy="126" rx="11" ry="17" fill="#2b2b33"/>
  <ellipse cx="62" cy="158" rx="14" ry="8" fill="#f6b6a6"/><ellipse cx="188" cy="158" rx="14" ry="8" fill="#f6b6a6"/>
  ${mouth}</svg><div class="tag">${c.name}</div>`;
}

function panel(f) {
  const s = f.slide; const hl = f.hl; const has = hl !== null && hl !== undefined;
  const cls = (i) => (has ? (i === hl ? 'on' : '') : 'plain');
  let body = '';
  if (s.kind === 'title') {
    body = `<div class="body title"><div class="big">${esc(s.title)}</div><div class="sub">${esc(s.sub || '')}</div></div>`;
    return `<div class="panel">${body}</div>`;
  }
  if (s.kind === 'table') {
    body = `<table><tr>${s.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>` +
      s.rows.map((r, i) => `<tr class="${cls(i)}">${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('') + '</table>';
  } else {
    body = s.items.map((it, i) => `<div class="item ${cls(i)}">${s.kind === 'steps' ? `<span class="n">${i + 1}</span>` : '<span class="n">・</span>'}<span>${esc(it)}</span></div>`).join('');
  }
  const n = (s.rows || s.items).length;
  const note = s.note ? `<div class="note ${has && hl === n ? 'on' : ''}">${esc(s.note)}</div>` : '';
  return `<div class="panel"><h1>${esc(s.title)}</h1><div class="body">${body}${note}</div><div class="src">元記事の内容にもとづく（URLは概要欄）</div></div>`;
}

function page(f, open) {
  const col = f.sp === 'R' ? '#c62f3b' : '#a8780a';
  const small = f.text.length > 46 ? 's' : '';
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>${CSS}</style></head><body>
  <div class="chip">${esc(f.slide.section)}</div><div class="prog">${f.slideNo} / ${f.slideTotal}</div>
  <div class="proto">試作・非公開</div>
  ${panel(f)}
  <div class="chara l ${f.sp === 'R' ? '' : 'off'}">${chara('R', open && f.sp === 'R')}</div>
  <div class="chara r ${f.sp === 'M' ? '' : 'off'}">${chara('M', open && f.sp === 'M')}</div>
  <div class="sub-bar"><p class="${small}" style="--c:${col}">${esc(f.text)}</p></div>
  </body></html>`;
}

function thumb(t) {
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
  *{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;font-family:"Noto Sans CJK JP",sans-serif;background:${t.bg};position:relative}
  .k{position:absolute;left:56px;top:44px;font-size:40px;font-weight:900;color:${t.kc};background:${t.kb};padding:8px 24px;border-radius:12px}
  .m{position:absolute;left:56px;top:150px;width:860px;font-size:${t.size}px;line-height:1.16;font-weight:900;color:#fff;paint-order:stroke fill;-webkit-text-stroke:16px ${t.stroke}}
  .m em{font-style:normal;color:#ffe14a}
  .b{position:absolute;left:56px;bottom:48px;font-size:44px;font-weight:900;color:#14202b;background:#fff;padding:12px 28px;border-radius:14px}
  .c{position:absolute;right:40px;bottom:36px;transform:scale(1.35);transform-origin:bottom right;text-align:center}
  .c .tag{font-size:16px;color:#fff;background:rgba(0,0,0,.4);border-radius:8px;padding:2px 6px;display:inline-block}
  .c2{position:absolute;right:60px;top:40px;transform:scale(.9);transform-origin:top right;text-align:center}
  .c2 .tag{font-size:16px;color:#fff;background:rgba(0,0,0,.4);border-radius:8px;padding:2px 6px;display:inline-block}
  </style></head><body><div class="k">${esc(t.kicker)}</div><div class="m">${t.mainHtml}</div><div class="b">${esc(t.badge)}</div>
  <div class="c2">${chara('R', false)}</div><div class="c">${chara('M', true)}</div></body></html>`;
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const pg = await ctx.newPage();
let overflow = [];
for (const f of data.frames || []) {
  for (const open of [0, 1]) {
    await pg.setContent(page(f, !!open));
    if (!open) {
      const bad = await pg.evaluate(() => {
        const p = document.querySelector('.panel'); const s = document.querySelector('.sub-bar');
        return (p.scrollHeight > p.clientHeight + 2) || (s.scrollHeight > s.clientHeight + 2);
      });
      if (bad) overflow.push(f.id);
    }
    await pg.screenshot({ path: path.join(outDir, `${f.id}_${open}.png`) });
  }
}
if ((data.thumbs || []).length) {
  await pg.setViewportSize({ width: 1280, height: 720 });
  for (const t of data.thumbs) { await pg.setContent(thumb(t)); await pg.screenshot({ path: path.join(outDir, t.file) }); }
}
await browser.close();
console.log(JSON.stringify({ frames: (data.frames || []).length, overflow }));
if (overflow.length) process.exit(3);

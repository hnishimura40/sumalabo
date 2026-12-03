#!/usr/bin/env python3
"""記事 → 台本 → 画面 → 音声 → 動画 を1コマンドで通す試作。

  python3 build.py [--work <作業フォルダ>] [--engine openjtalk]

入力は script.json（台本・画面・根拠の単一の元）と reading_dict.json（読み辞書）。
声は差し替え式。今回は AquesTalk 評価版を無人で入手できなかったため、仮の声（Open JTalk）で通している。
"""
import argparse, json, os, re, subprocess, sys, time, wave
from pathlib import Path

HERE = Path(__file__).resolve().parent
FORBIDDEN = ["倍になる", "絶対", "必ず得", "必ず", "ヤバい", "やばい", "衝撃", "今すぐ", "危険すぎ", "知らないと損", "普通の人"]
MAX_SAME_SCREEN_SEC = 30.0
GAP = 0.32  # せりふの後の間（秒）

def run(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode != 0:
        sys.exit(f"失敗: {' '.join(map(str, cmd))[:300]}\n{r.stdout[-800:]}\n{r.stderr[-1500:]}")
    return r.stdout

def to_reading(text, entries):
    for a, b in sorted(entries, key=lambda e: -len(e[0])):
        text = text.replace(a, b)
    return text

def tts_openjtalk(reading, sp, out):
    """仮の声。話者の区別は声の高さだけ。"""
    fm = "5.5" if sp == "R" else "1.5"
    rate = "1.38"
    p = subprocess.run(["open_jtalk", "-x", "/var/lib/mecab/dic/open-jtalk/naist-jdic",
                        "-m", "/usr/share/hts-voice/nitech-jp-atr503-m001/nitech_jp_atr503_m001.htsvoice",
                        "-r", rate, "-fm", fm, "-ow", str(out)], input=reading, text=True, capture_output=True)
    if p.returncode != 0 or not out.exists():
        sys.exit(f"音声合成に失敗: {reading}\n{p.stderr}")

def tts_aquestalk(reading, sp, out):
    # 差し替え口。AquesTalk1（霊夢=f1 / 魔理沙=f2）のライブラリを呼ぶ小さな実行ファイルを置き、
    # かな音声記号列（読み辞書＋AqKanji2Koe の出力）を渡して wav を受け取る。
    # 評価版・製品版とも入手に人の操作（ダウンロード時の確認、ライセンス証の受け取り）が要るため未接続。
    sys.exit("AquesTalk は未接続です（報告書の『自動化を妨げている点』を参照）")

ENGINES = {"openjtalk": tts_openjtalk, "aquestalk": tts_aquestalk}

def wav_sec(p):
    with wave.open(str(p)) as w:
        return w.getnframes() / w.getframerate()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--work", default=str(HERE / "work"))
    ap.add_argument("--engine", default="openjtalk", choices=ENGINES)
    a = ap.parse_args()
    work = Path(a.work); out = HERE / "out"
    for d in (work / "wav", work / "png", work / "seg", out):
        d.mkdir(parents=True, exist_ok=True)
    timing = {}
    script = json.loads((HERE / "script.json").read_text(encoding="utf-8"))
    entries = json.loads((HERE / "reading_dict.json").read_text(encoding="utf-8"))["entries"]
    slides = script["slides"]; names = script["meta"]["speakers"]

    # 1) 台本の機械検品（言い切り・あおり語）
    t0 = time.time()
    bad = [(s["id"], l["t"], w) for s in slides for l in s["lines"] for w in FORBIDDEN if w in l["t"]]
    bad += [(s["id"], x, w) for s in slides for x in [s["title"], *s.get("items", [])] for w in FORBIDDEN if w in x]
    if bad:
        sys.exit(f"台本に使わない語があります: {bad}")
    timing["台本の機械検品"] = time.time() - t0

    # 2) 音声
    t0 = time.time()
    lines = []
    for si, s in enumerate(slides):
        for li, l in enumerate(s["lines"]):
            lid = f"{s['id']}_{li:02d}"
            reading = to_reading(l["t"], entries)
            wav = work / "wav" / f"{lid}.wav"
            ENGINES[a.engine](reading, l["sp"], wav)
            lines.append({"id": lid, "si": si, "sp": l["sp"], "text": l["t"], "reading": reading,
                          "hl": l.get("hl"), "sec": wav_sec(wav), "basis": l["basis"]})
    timing["音声の合成"] = time.time() - t0

    # 3) 同じ画面が30秒を超えないかの検査（画面＝スライド＋強調位置）
    runs, cur = [], None
    for l in lines:
        key = (l["si"], l["hl"])
        d = l["sec"] + GAP
        if cur and cur[0] == key:
            cur[1] += d
        else:
            cur = [key, d]; runs.append(cur)
    longest = max(runs, key=lambda r: r[1])
    if longest[1] > MAX_SAME_SCREEN_SEC:
        sys.exit(f"同じ画面が {longest[1]:.1f} 秒続きます: {slides[longest[0][0]]['id']} 強調={longest[0][1]}")

    # 4) 画面
    t0 = time.time()
    frames = [{"id": l["id"], "sp": l["sp"], "text": l["text"], "hl": l["hl"],
               "slide": {k: v for k, v in slides[l["si"]].items() if k != "lines"},
               "slideNo": l["si"] + 1, "slideTotal": len(slides)} for l in lines]
    thumbs = json.loads((HERE / "thumbs.json").read_text(encoding="utf-8"))
    (work / "frames.json").write_text(json.dumps({"frames": frames, "thumbs": thumbs}, ensure_ascii=False), encoding="utf-8")
    print(run(["node", str(HERE / "render.mjs"), str(work / "frames.json"), str(work / "png")]).strip())
    for t in thumbs:
        os.replace(work / "png" / t["file"], out / t["file"])
    timing["画面とサムネイルの描画"] = time.time() - t0

    # 5) せりふごとの動画片 → 連結
    t0 = time.time()
    concat = []
    for l in lines:
        seg = work / "seg" / f"{l['id']}.mp4"
        d = l["sec"]; total = d + GAP
        run(["ffmpeg", "-y", "-loglevel", "error",
             "-loop", "1", "-framerate", "30", "-i", str(work / "png" / f"{l['id']}_0.png"),
             "-loop", "1", "-framerate", "30", "-i", str(work / "png" / f"{l['id']}_1.png"),
             "-i", str(work / "wav" / f"{l['id']}.wav"),
             "-filter_complex",
             f"[0:v][1:v]overlay=enable='lt(mod(t,0.26),0.13)*lt(t,{d:.3f})'[v];[2:a]aresample=48000,apad=whole_dur={total:.3f}[a]",
             "-map", "[v]", "-map", "[a]", "-t", f"{total:.3f}", "-r", "30",
             "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-pix_fmt", "yuv420p",
             "-c:a", "aac", "-b:a", "128k", "-ac", "2", str(seg)])
        concat.append(f"file '{seg}'")
    (work / "concat.txt").write_text("\n".join(concat), encoding="utf-8")
    mp4 = out / f"yukkuri-proto_{script['meta']['slug']}.mp4"
    run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(work / "concat.txt"),
         "-c", "copy", "-movflags", "+faststart", str(mp4)])
    timing["動画の組み立て"] = time.time() - t0

    # 6) 文書の書き出し（台本・事実の対応表・読み辞書の一覧）
    t0 = time.time()
    total_sec = sum(l["sec"] + GAP for l in lines)
    md = [f"# 台本：{script['meta']['articleTitle']}", "",
          f"- 元記事：{script['meta']['articleUrl']}", f"- 長さ：{int(total_sec // 60)}分{int(total_sec % 60)}秒（{len(lines)}せりふ・画面{len(slides)}枚）",
          "- 役割：霊夢＝聞き手／魔理沙＝解説", ""]
    fact = ["# 事実の対応表", "", "台本の主張ごとに、元記事のどの文に基づくかを示します。「（進行）」は相づち・問いかけで、事実の主張を含みません。", "",
            "| 画面 | 話者 | 台本 | 元記事の文 |", "|---|---|---|---|"]
    si_prev = -1; t = 0.0
    for l in lines:
        if l["si"] != si_prev:
            s = slides[l["si"]]; si_prev = l["si"]
            md += ["", f"## {s['id']}｜{s['section']}｜{s['title']}（{int(t // 60)}:{int(t % 60):02d}〜）", ""]
        md.append(f"**{names[l['sp']]}**：{l['text']}")
        md.append("")
        if l["basis"] != "（進行）":
            fact.append(f"| {l['id']} | {names[l['sp']]} | {l['text']} | {l['basis']} |")
        t += l["sec"] + GAP
    (out / "台本.md").write_text("\n".join(md), encoding="utf-8")
    (out / "事実の対応表.md").write_text("\n".join(fact) + "\n", encoding="utf-8")
    used = [e for e in entries if any(e[0] in l["text"] for l in lines)]
    rd = ["# 読み辞書（この動画で実際に当たった語）", "", "| 表記 | 読み |", "|---|---|"] + \
         [f"| {a_} | {b_ or '（読まない）'} |" for a_, b_ in used]
    (out / "読み辞書.md").write_text("\n".join(rd) + "\n", encoding="utf-8")
    timing["文書の書き出し"] = time.time() - t0

    probe = json.loads(run(["ffprobe", "-v", "error", "-show_entries", "format=duration,size:stream=codec_name,width,height,r_frame_rate",
                            "-of", "json", str(mp4)]))
    summary = {"mp4": str(mp4), "seconds": float(probe["format"]["duration"]), "bytes": int(probe["format"]["size"]),
               "streams": probe["streams"], "lines": len(lines), "slides": len(slides),
               "longestSameScreenSec": round(longest[1], 1), "engine": a.engine,
               "timingSec": {k: round(v, 1) for k, v in timing.items()}}
    (out / "build-summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()

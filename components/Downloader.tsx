"use client";
import { useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { detect } from "@/lib/platforms";

type Option = { id: string; kind: "video" | "audio" | "best"; height?: number; label: string; ext: string; size?: number | null };
type Info = { platform: string; title: string; thumbnail?: string; duration?: number; uploader?: string; options: Option[]; source: string };

const size = (b?: number | null) => (!b ? "" : b > 1e9 ? `${(b / 1e9).toFixed(1)} GB` : `${Math.max(1, Math.round(b / 1e6))} MB`);
const dur = (s?: number) => (!s ? "" : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`);

export function Downloader({ placeholder = "Paste a video link here" }: { placeholder?: string }) {
  const [url, setUrl] = useState("");
  const [phase, setPhase] = useState<"idle" | "checking" | "ready" | "error">("idle");
  const [info, setInfo] = useState<Info | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState<{ id: string; done: boolean } | null>(null);
  const ref = useRef<HTMLInputElement>(null);
  const platform = detect(url);

  async function analyze(value = url) {
    const v = value.trim();
    if (!v) return ref.current?.focus();
    setPhase("checking"); setError(""); setInfo(null); setSaving(null);
    try {
      const r = await fetch(`${SITE.api}/api/info`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: v }) });
      const d = await r.json();
      if (!r.ok) throw new Error(typeof d.detail === "string" ? d.detail : "We couldn't read that link.");
      setInfo({ ...d, source: v }); setPhase("ready");
    } catch (e) {
      setError(e instanceof TypeError
        ? "Couldn't reach the Linkgrab backend. Check that it's running and NEXT_PUBLIC_API_URL points to it."
        : (e as Error).message);
      setPhase("error");
    }
  }

  async function paste() {
    try { const t = await navigator.clipboard.readText(); setUrl(t); analyze(t); } catch { ref.current?.focus(); }
  }

  function save(o: Option) {
    if (!info) return;
    const p = new URLSearchParams({ url: info.source, kind: o.kind });
    if (o.height) p.set("height", String(o.height));
    setSaving({ id: o.id, done: false });
    const a = document.createElement("a");
    a.href = `${SITE.api}/api/download?${p}`; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => setSaving({ id: o.id, done: true }), 3000);
  }

  return (
    <div className="tool">
      <form className="slot" onSubmit={(e) => { e.preventDefault(); analyze(); }}>
        <span className={"chip" + (platform ? " on" : "")} aria-live="polite">{platform ? platform.name : "Any site"}</span>
        <label className="sr" htmlFor="link">Video link</label>
        <input id="link" ref={ref} type="url" inputMode="url" autoComplete="off" spellCheck={false}
          placeholder={placeholder} value={url} onChange={(e) => setUrl(e.target.value)}
          onPaste={(e) => { const t = e.clipboardData.getData("text"); if (t) { e.preventDefault(); setUrl(t); analyze(t); } }} />
        <button type="button" className="ghost" onClick={paste}>Paste</button>
        <button type="submit" className="go" disabled={phase === "checking"}>{phase === "checking" ? "Checking…" : "Check link"}</button>
      </form>

      <div role="status" aria-live="polite">
        {phase === "checking" && <p className="note"><span className="spin" aria-hidden /> Finding the video and its qualities…</p>}
        {phase === "error" && <p className="err">{error}</p>}
      </div>

      {phase === "ready" && info && (
        <section className="result" aria-label="Download options">
          <div className="meta">
            {info.thumbnail && /* eslint-disable-next-line @next/next/no-img-element */ <img src={info.thumbnail} alt="" referrerPolicy="no-referrer" width={192} height={108} />}
            <div>
              <p className="from">{platform?.name ?? info.platform}{info.duration ? ` · ${dur(info.duration)}` : ""}</p>
              <h3>{info.title}</h3>
              {info.uploader && <p className="by">{info.uploader}</p>}
            </div>
          </div>
          <ul className="opts">
            {info.options.map((o) => (
              <li key={o.id}>
                <span className="q">{o.label}</span>
                <span className="s">{o.ext.toUpperCase()}{o.size ? ` · ${size(o.size)}` : ""}</span>
                <button className="go sm" onClick={() => save(o)} disabled={saving?.id === o.id && !saving.done}>
                  {saving?.id === o.id ? (saving.done ? "Download again" : "Processing…") : "Download"}
                </button>
              </li>
            ))}
          </ul>
          <p className="note" role="status">
            {saving && !saving.done && "Processing your file. The download starts in a moment."}
            {saving?.done && "Your download has started. Check your browser's downloads."}
          </p>
        </section>
      )}
    </div>
  );
}

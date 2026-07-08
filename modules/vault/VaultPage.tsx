import { useState, useMemo } from "react";
import { Search, Plus, Pin, FileText, Image as ImageIcon, StickyNote, ChevronRight, X } from "lucide-react";
import { useMynd } from "../../store/useMynd";
import { Card, Eyebrow } from "../../components/ui/primitives";
import { ago } from "../../lib/tokens";
import type { FileType } from "../../store/types";

const TYPE: Record<FileType, { icon: any; c: string }> = {
  pdf: { icon: FileText, c: "#FB7185" }, image: { icon: ImageIcon, c: "#38BDF8" }, note: { icon: StickyNote, c: "#FBBF24" }, doc: { icon: FileText, c: "#A78BFA" },
};

export function VaultPage() {
  const spaces = useMynd((s) => s.vault.spaces);
  const items = useMynd((s) => s.vault.items);
  const createSpace = useMynd((s) => s.createSpace);
  const [q, setQ] = useState("");
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");

  const spaceName = (id: string) => spaces.find((s) => s.id === id)?.name || "";
  const derived = useMemo(() => {
    const count = (id: string) => items.filter((i) => i.space === id).length;
    const last = (id: string) => { const ts = items.filter((i) => i.space === id).map((i) => i.date); return ts.length ? Math.max(...ts) : 0; };
    const list = spaces.map((sp) => ({ ...sp, count: count(sp.id), last: last(sp.id) })).sort((a, b) => Number(b.pinned) - Number(a.pinned));
    return { spaces: list, pinned: items.filter((i) => i.pinned), recent: [...items].sort((a, b) => b.date - a.date).slice(0, 5) };
  }, [spaces, items]);

  const results = q.trim()
    ? items.filter((i) => i.title.toLowerCase().includes(q.toLowerCase()) || i.tags.some((t) => t.toLowerCase().includes(q.toLowerCase())) || spaceName(i.space).toLowerCase().includes(q.toLowerCase()))
    : null;

  return (
    <div className="animate-rise px-[18px] pb-5 pt-12">
      <Eyebrow>Vault</Eyebrow>
      <h1 className="mb-4 font-display text-[25px] font-semibold tracking-tight">Your second brain.</h1>

      {/* search */}
      <div className="glass flex items-center gap-2.5 rounded-full px-[18px] py-[13px]" style={{ background: "linear-gradient(135deg,rgba(139,92,246,0.12),rgba(255,255,255,0.03))" }}>
        <Search size={17} className="text-purple-soft" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search documents, notes, spaces…" className="flex-1 bg-transparent text-[14px] outline-none" />
        {q && <button onClick={() => setQ("")}><X size={16} className="text-faint" /></button>}
      </div>

      {results ? (
        <div className="mt-5">
          <Eyebrow>{results.length} result{results.length !== 1 ? "s" : ""}</Eyebrow>
          <Card className="p-2">
            {results.length === 0 ? <div className="py-8 text-center text-[12.5px] text-faint">Nothing found. Try asking Toto.</div> :
              results.map((i, k) => <FileRow key={i.id} item={i} sub={spaceName(i.space)} last={k === results.length - 1} />)}
          </Card>
        </div>
      ) : (
        <>
          {/* spaces */}
          <div className="mt-6 flex items-center justify-between">
            <Eyebrow className="mb-0">Spaces</Eyebrow>
            <button onClick={() => setCreating(true)} className="flex items-center gap-1 text-[12px] text-purple-soft"><Plus size={13} /> New</button>
          </div>
          {creating && (
            <Card className="mb-3 flex items-center gap-2 p-2.5">
              <input autoFocus value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && name.trim()) { createSpace(name, "📁"); setName(""); setCreating(false); } }} placeholder="Space name" className="flex-1 bg-transparent px-2 text-[14px] outline-none" />
              <button onClick={() => { if (name.trim()) { createSpace(name, "📁"); setName(""); setCreating(false); } }} className="rounded-full bg-grad-purple px-3 py-1.5 text-[12px] font-medium text-white">Create</button>
            </Card>
          )}
          <div className="grid grid-cols-2 gap-3">
            {derived.spaces.map((sp) => (
              <div key={sp.id} className="glass relative overflow-hidden rounded-[20px] p-4" style={{ background: sp.pinned ? "linear-gradient(135deg,rgba(139,92,246,0.18),rgba(255,255,255,0.03))" : undefined }}>
                <div className="pointer-events-none absolute -right-3 -top-5 text-6xl opacity-[0.08]">{sp.icon}</div>
                <div className="relative flex items-center justify-between">
                  <span className="text-[26px]">{sp.icon}</span>
                  {sp.pinned && <Pin size={13} className="text-purple-soft" fill="#A78BFA" />}
                </div>
                <div className="mt-3 text-[14px] font-semibold">{sp.name}</div>
                <div className="mt-0.5 text-[11px] text-faint">{sp.count} item{sp.count !== 1 ? "s" : ""}{sp.last ? ` · ${ago(sp.last)}` : ""}</div>
              </div>
            ))}
          </div>

          {/* pinned */}
          {derived.pinned.length > 0 && (
            <>
              <Eyebrow className="mt-6">Pinned</Eyebrow>
              <div className="-mx-[18px] flex gap-2.5 overflow-x-auto px-[18px] pb-1">
                {derived.pinned.map((i) => {
                  const T = TYPE[i.type];
                  return (
                    <div key={i.id} className="glass w-[130px] shrink-0 rounded-2xl p-[13px]">
                      <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-white/[0.06]" style={{ color: T.c }}><T.icon size={16} /></span>
                      <div className="mt-2.5 truncate text-[12.5px] font-medium">{i.title}</div>
                      <div className="text-[10.5px] text-faint">{spaceName(i.space)}</div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* Toto helper */}
          <Card className="mt-6 flex items-center gap-3" style={{ background: "linear-gradient(135deg,rgba(139,92,246,0.15),rgba(255,255,255,0.03))" } as any}>
            <span className="text-[26px]">🐼</span>
            <div className="flex-1">
              <div className="text-[13px] font-medium">Need help organizing?</div>
              <div className="mt-0.5 text-[11.5px] text-sub">“Store this in Career” · “Find my resume”</div>
            </div>
            <ChevronRight size={17} className="text-faint" />
          </Card>

          {/* recent */}
          <Eyebrow className="mt-6">Recent</Eyebrow>
          <Card className="p-2">
            {derived.recent.map((i, k) => <FileRow key={i.id} item={i} sub={`${spaceName(i.space)} · ${ago(i.date)}`} last={k === derived.recent.length - 1} />)}
          </Card>
        </>
      )}
    </div>
  );
}

function FileRow({ item, sub, last }: { item: any; sub: string; last: boolean }) {
  const T = TYPE[item.type as FileType];
  return (
    <div className={`flex items-center gap-3 p-2 ${!last ? "border-b border-line" : ""}`} style={{ paddingBlock: 11 }}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-white/[0.05]" style={{ color: T.c }}><T.icon size={16} /></span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 truncate text-[13.5px] font-medium">{item.title}{item.pinned && <Pin size={11} className="text-purple-soft" fill="#A78BFA" />}</div>
        <div className="text-[11px] text-faint">{sub}</div>
      </div>
      <ChevronRight size={15} className="text-faint" />
    </div>
  );
}

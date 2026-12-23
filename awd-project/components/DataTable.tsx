"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSavedState } from "@/hooks/useSavedState";

export type Col = {
  key: string;
  label: string;
  options?: string[];
  type?: "text" | "email" | "password" | "url";
  required?: boolean;
  createOnly?: boolean;
};
type Row = Record<string, any>;
type Props = { resource: string; title: string; cols: Col[]; canAdd?: boolean };

export default function DataTable({ resource, title, cols, canAdd = true }: Props) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [q, setQ] = useSavedState(`q:${resource}`, "");
  const [draft, setDraft] = useSavedState<Row>(`draft:${resource}`, {});
  const [editId, setEditId] = useState<string | null>(null);
  const [edit, setEdit] = useState<Row>({});
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const visibleCols = useMemo(() => cols.filter((c) => !c.createOnly), [cols]);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const r = await fetch(`/api/${resource}`);
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || `Could not load ${title.toLowerCase()}.`);
      setRows(data);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : `Could not load ${title.toLowerCase()}.`);
    } finally {
      setLoading(false);
    }
  }, [resource, title]);
  useEffect(() => { load(); }, [load]);

  const say = (ok: boolean, text: string) => { setMsg({ ok, text }); setTimeout(() => setMsg(null), 2500); };

  const input = (c: Col, val: any, set: (v: string) => void) =>
    c.options ? (
      <select value={val ?? ""} onChange={(e) => set(e.target.value)}>
        <option value="">Select…</option>
        {c.options.map((o) => <option key={o}>{o}</option>)}
      </select>
    ) : (
      <input type={c.type || "text"} required={c.required} value={val ?? ""} placeholder={c.label} onChange={(e) => set(e.target.value)} />
    );

  const add = async () => {
    const missing = cols.find((c) => c.required && !String(draft[c.key] ?? "").trim());
    if (missing) return say(false, `${missing.label} is required.`);
    try {
      const r = await fetch(`/api/${resource}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(draft) });
      const d = await r.json();
      if (!r.ok) return say(false, d.error || "Could not add the record.");
      setDraft({}); say(true, "Record added."); load();
    } catch (error) {
      say(false, error instanceof Error ? error.message : "Could not add the record.");
    }
  };

  const update = async (id: string) => {
    const missing = visibleCols.find((c) => c.required && !String(edit[c.key] ?? "").trim());
    if (missing) return say(false, `${missing.label} is required.`);
    try {
      const r = await fetch(`/api/${resource}/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(edit) });
      const d = await r.json();
      if (!r.ok) return say(false, d.error || "Could not update the record.");
      setEditId(null); say(true, "Record updated."); load();
    } catch (error) {
      say(false, error instanceof Error ? error.message : "Could not update the record.");
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this record? This cannot be undone.")) return;
    try {
      const r = await fetch(`/api/${resource}/${id}`, { method: "DELETE" });
      const d = await r.json();
      if (!r.ok) return say(false, d.error || "Could not delete the record.");
      say(true, "Record deleted."); load();
    } catch (error) {
      say(false, error instanceof Error ? error.message : "Could not delete the record.");
    }
  };

  const shown = useMemo(
    () => rows.filter((r) => cols.some((c) => String(r[c.key] ?? "").toLowerCase().includes(q.toLowerCase()))),
    [rows, q, cols]
  );

  const exportCsv = () => {
    const esc = (v: any) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [cols.map((c) => esc(c.label)).join(","), ...shown.map((r) => cols.map((c) => esc(r[c.key])).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `${resource}.csv`; a.click();
  };

  return (
    <section className="card">
      <div className="card-head">
        <h2>{title} <span className="count">{shown.length}</span></h2>
        <div className="tools">
          <input className="search" placeholder={`Search ${title.toLowerCase()}…`} value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="btn ghost" onClick={exportCsv}>Export CSV</button>
        </div>
      </div>

      {msg && <p className={msg.ok ? "toast ok" : "toast bad"}>{msg.text}</p>}
      {loadError && <p className="toast bad">{loadError} <button className="btn ghost sm" onClick={load}>Retry</button></p>}

      {canAdd && (
        <div className="add-row">
          {cols.map((c) => <div key={c.key}>{input(c, draft[c.key], (v) => setDraft({ ...draft, [c.key]: v }))}</div>)}
          <button className="btn primary" onClick={add}>Add</button>
        </div>
      )}

      <div className="scroll">
        <table>
          <thead><tr>{visibleCols.map((c) => <th key={c.key}>{c.label}</th>)}<th className="actions">Actions</th></tr></thead>
          <tbody>
            {loading && <tr><td colSpan={visibleCols.length + 1} className="empty">Loading…</td></tr>}
            {!loading && !loadError && shown.length === 0 && <tr><td colSpan={visibleCols.length + 1} className="empty">No records yet. Add the first one above.</td></tr>}
            {shown.map((r) => {
              const editing = editId === r._id;
              return (
                <tr key={r._id}>
                  {visibleCols.map((c) => <td key={c.key}>{editing ? input(c, edit[c.key], (v) => setEdit({ ...edit, [c.key]: v })) : r[c.key] || "—"}</td>)}
                  <td className="actions">
                    {editing ? (
                      <>
                        <button className="btn primary sm" onClick={() => update(r._id)}>Save</button>
                        <button className="btn ghost sm" onClick={() => setEditId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button className="btn update sm" onClick={() => { setEditId(r._id); setEdit(r); }}>Update</button>
                        <button className="btn delete sm" onClick={() => remove(r._id)}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

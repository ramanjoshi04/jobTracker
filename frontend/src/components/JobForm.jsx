import React, { useEffect, useState } from "react";
import Input from "./Input.jsx";
import Button from "./Button.jsx";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

export default function JobForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
    link: "",
    location: "",
    salary: "",
    notes: "",
  });

  useEffect(() => {
    if (initial) setForm({
      company: initial.company || "",
      role: initial.role || "",
      status: initial.status || "Applied",
      link: initial.link || "",
      location: initial.location || "",
      salary: initial.salary || "",
      notes: initial.notes || "",
    });
  }, [initial]);

  function upd(k, v) { setForm(s => ({ ...s, [k]: v })); }

  return (
    <form className="space-y-3" onSubmit={(e)=>{ e.preventDefault(); onSubmit(form); }}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Input label="Company" value={form.company} onChange={e=>upd("company", e.target.value)} required />
        <Input label="Role" value={form.role} onChange={e=>upd("role", e.target.value)} required />
        <label className="block md:col-span-2">
          <div className="text-xs text-slate-300 mb-1">Status</div>
          <select value={form.status} onChange={e=>upd("status", e.target.value)} className="w-full rounded-xl bg-slate-950/60 border border-slate-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500/30">
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <Input label="Link" value={form.link} onChange={e=>upd("link", e.target.value)} placeholder="https://..." />
        <Input label="Location" value={form.location} onChange={e=>upd("location", e.target.value)} placeholder="Toronto, ON" />
        <Input label="Salary (optional)" value={form.salary} onChange={e=>upd("salary", e.target.value)} placeholder="$ / yr" />
      </div>
      <label className="block">
        <div className="text-xs text-slate-300 mb-1">Notes</div>
        <textarea value={form.notes} onChange={e=>upd("notes", e.target.value)} rows={4} className="w-full rounded-xl bg-slate-950/60 border border-slate-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500/30" />
      </label>

      <div className="flex items-center justify-end gap-2 pt-2">
        <Button variant="ghost" onClick={onCancel} type="button">Cancel</Button>
        <Button variant="primary" type="submit">{initial ? "Save" : "Create"}</Button>
      </div>
    </form>
  );
}

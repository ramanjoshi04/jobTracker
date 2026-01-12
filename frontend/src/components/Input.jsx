import React from "react";

export default function Input({ label, ...props }) {
  return (
    <label className="block">
      {label ? <div className="text-xs text-slate-300 mb-1">{label}</div> : null}
      <input
        {...props}
        className="w-full rounded-xl bg-slate-950/60 border border-slate-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500/30"
      />
    </label>
  );
}

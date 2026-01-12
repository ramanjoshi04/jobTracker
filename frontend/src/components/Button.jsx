import React from "react";

export default function Button({ children, onClick, variant = "primary", className = "", type="button", disabled=false }) {
  const base = "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition border";
  const styles = {
    primary: "bg-emerald-500/15 text-emerald-200 border-emerald-500/30 hover:bg-emerald-500/25",
    ghost: "bg-transparent text-slate-200 border-slate-700 hover:bg-slate-800/60",
    danger: "bg-rose-500/15 text-rose-200 border-rose-500/30 hover:bg-rose-500/25",
  };
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={`${base} ${styles[variant]} ${disabled ? "opacity-60 cursor-not-allowed" : ""} ${className}`}>
      {children}
    </button>
  );
}

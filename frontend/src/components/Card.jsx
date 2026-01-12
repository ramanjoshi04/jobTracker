import React from "react";

export default function Card({ children, className = "" }) {
  return (
    <div className={"rounded-2xl bg-slate-900/60 border border-slate-800 shadow-glow " + className}>
      {children}
    </div>
  );
}

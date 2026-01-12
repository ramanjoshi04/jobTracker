import React from "react";
import Button from "./Button.jsx";

export default function Navbar({ onNewJob }) {
  function logout() {
    localStorage.removeItem("jt_token");
    window.location.href = "/login";
  }

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      {/* ✅ Removed "Deploy-ready" / interview-ish wording */}
      <div className="flex items-center gap-2 text-slate-300">
        <span className="text-sm">Manage your applications in one place</span>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="primary" onClick={onNewJob}>
          + New Job
        </Button>
        <Button variant="ghost" onClick={logout}>
          Logout
        </Button>
      </div>
    </div>
  );
}

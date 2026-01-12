import React, { useState } from "react";
import Shell from "../components/Shell.jsx";
import Card from "../components/Card.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import api from "../lib/api.js";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    // ✅ Important: clear any old token so wrong login can't "look logged in"
    localStorage.removeItem("jt_token");
    setLoading(true);

    try {
      const res = await api.post("/api/auth/login", { email, password });
      localStorage.setItem("jt_token", res.data.token);
      window.location.href = "/app";
    } catch (e2) {
      setErr(e2?.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Shell
      title="Welcome back"
      subtitle="Sign in to track applications, save notes, and monitor progress over time."
      right={
        <a className="text-sm text-emerald-200 hover:underline" href="/register">
          Create account
        </a>
      }
    >
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <Card className="p-6">
          <form className="space-y-3" onSubmit={submit}>
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {err ? <div className="text-sm text-rose-200">{err}</div> : null}
            <Button className="w-full" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Login"}
            </Button>
          </form>
        </Card>

        {/* ✅ Replaced "Interview demo script" and "Tip" with product-style content */}
        <div className="space-y-4 text-slate-300">
          <Card className="p-5">
            <div className="text-sm font-semibold text-slate-100">
              Organize your job search
            </div>
            <ul className="mt-2 text-sm space-y-2">
              <li>• Move applications across stages with a Kanban pipeline.</li>
              <li>• Save links, notes, salary, and location details in one place.</li>
              <li>• View status distribution and weekly trends.</li>
            </ul>
          </Card>

          <Card className="p-5">
            <div className="text-sm font-semibold text-slate-100">Secure by design</div>
            <p className="mt-2 text-sm">
              Your data is private to your account. Passwords are hashed and the API
              uses JWT authentication for protected routes.
            </p>
          </Card>
        </div>
      </div>
    </Shell>
  );
}

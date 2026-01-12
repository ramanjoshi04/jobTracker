import React, { useState } from "react";
import Shell from "../components/Shell.jsx";
import Card from "../components/Card.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import api from "../lib/api.js";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      await api.post("/api/auth/register", { email, password });
      const res = await api.post("/api/auth/login", { email, password });
      localStorage.setItem("jt_token", res.data.token);
      window.location.href = "/app";
    } catch (e2) {
      setErr(e2?.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Shell
      title="Create your account"
      subtitle="Create an account to keep your job search organized and measurable."
      right={
        <a className="text-sm text-emerald-200 hover:underline" href="/login">
          Back to login
        </a>
      }
    >
      <div className="max-w-xl">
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
              placeholder="min 6 chars"
            />
            {err ? <div className="text-sm text-rose-200">{err}</div> : null}
            <Button className="w-full" type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create account"}
            </Button>
          </form>
        </Card>
      </div>
    </Shell>
  );
}

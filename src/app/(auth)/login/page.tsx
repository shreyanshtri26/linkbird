"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const next = sp.get("next") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    const res = await fetch("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    setLoading(false);
    if (!res.ok) return setErr("Invalid credentials");
    router.push(next);
  }

  return (
    <div className="min-h-dvh grid place-items-center">
      <form onSubmit={onSubmit} className="w-full max-w-sm border rounded-lg p-6 space-y-3">
        <h1 className="text-xl font-semibold">Sign in</h1>
        <label className="block text-sm">
          Email*
          <input className="mt-1 w-full px-3 py-2 rounded border" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label className="block text-sm">
          Password*
          <input type="password" className="mt-1 w-full px-3 py-2 rounded border" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button disabled={loading} className="w-full py-2 rounded bg-neutral-900 text-white">
          {loading ? "Signing in…" : "Sign in"}
        </button>
        <button
          type="button"
          className="w-full py-2 rounded border"
          onClick={() => (window.location.href = "/api/auth/google")}
        >
          Continue with Google
        </button>
      </form>
    </div>
  );
}

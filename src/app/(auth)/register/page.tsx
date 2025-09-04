"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    const res = await fetch("/api/auth/register", { method: "POST", body: JSON.stringify({ email, password }) });
    setLoading(false);
    if (!res.ok) return setErr("Registration failed");
    router.push("/(auth)/login");
  }

  return (
    <div className="min-h-dvh grid place-items-center">
      <form onSubmit={onSubmit} className="w-full max-w-sm border rounded-lg p-6 space-y-3">
        <h1 className="text-xl font-semibold">Create account</h1>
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
          {loading ? "Creating…" : "Create account"}
        </button>
      </form>
    </div>
  );
}

"use client";
import { SessionUser } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function AppTopbar({ user }: { user: SessionUser | null }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/(auth)/login");
  }

  return (
    <header className="h-14 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-6">
      <div className="text-sm text-neutral-500">Search, actions</div>
      <div className="flex items-center gap-3">
        <span className="text-sm">{user?.email ?? "Guest"}</span>
        <button onClick={logout} className="text-xs px-3 py-1 rounded bg-neutral-900 text-white dark:bg-neutral-100 dark:text-black">
          Logout
        </button>
      </div>
    </header>
  );
}

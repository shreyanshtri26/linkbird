"use client";
import { usePathname } from "next/navigation";

export default function AppBreadcrumbs() {
  const pathname = usePathname();
  const parts = pathname.split("/").filter(Boolean);
  return (
    <div className="text-sm text-neutral-500">
      {parts.length === 0 ? "Home" : ["Home", ...parts].join(" › ")}
    </div>
  );
}

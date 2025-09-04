"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/ui";
import { Home, Users, Megaphone, Settings, ChevronLeft, ChevronRight } from "lucide-react";

const NAV = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/settings", label: "Settings", icon: Settings }
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { collapsed, toggle } = useUIStore();

  return (
    <aside className={cn("border-r border-neutral-200 dark:border-neutral-800 h-dvh transition-all duration-200", collapsed ? "w-16" : "w-64")}>
      <div className="flex items-center justify-between px-4 h-14">
        <span className={cn("font-semibold text-lg", collapsed && "sr-only")}>Linkbird.ai</span>
        <button onClick={toggle} className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-900">
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
      <nav className="px-2 py-2 space-y-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 px-3 py-2 rounded-md text-sm hover:bg-neutral-100 dark:hover:bg-neutral-900",
                active && "bg-neutral-100 dark:bg-neutral-900 font-medium"
              )}
              title={item.label}
            >
              <Icon size={18} className={cn(collapsed ? "mx-auto" : "opacity-80")} />
              <span className={cn(collapsed && "sr-only")}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

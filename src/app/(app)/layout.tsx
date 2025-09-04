import "../globals.css";
import { ReactNode } from "react";
import QueryProvider from "@/components/providers/QueryProvider";
import AppThemeProvider from "@/components/providers/ThemeProvider";
import ToasterProvider from "@/components/providers/ToasterProvider";
import AppSidebar from "@/components/app/AppSidebar";
import AppTopbar from "@/components/app/AppTopbar";
import AppBreadcrumbs from "@/components/app/AppBreadcrumbs";
import { getSession } from "@/lib/auth";

export default async function Layout({ children }: { children: ReactNode }) {
  // Server component fetch auth (used for avatar, name)
  const session = await getSession();
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="h-dvh bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
        <QueryProvider>
          <AppThemeProvider>
            <div className="flex h-dvh">
              <AppSidebar />
              <div className="flex-1 flex flex-col">
                <AppTopbar user={session} />
                <div className="px-6 py-4">
                  <AppBreadcrumbs />
                </div>
                <main className="px-6 pb-8">{children}</main>
              </div>
            </div>
            <ToasterProvider />
          </AppThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}

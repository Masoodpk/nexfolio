import Link from "next/link";
import type { ReactNode } from "react";
import { logoutAction } from "@/app/auth/actions";

export function AppShell({ children, userEmail }: { children: ReactNode; userEmail?: string }) {
  return (
    <main className="min-h-screen">
      <header className="border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4">
          <Link href="/dashboard" className="text-lg font-semibold text-ink">
            Nexfolio
          </Link>
          <nav className="flex items-center gap-2 text-sm font-semibold text-ink/70">
            {userEmail ? <span className="hidden max-w-48 truncate px-2 text-ink/45 md:inline">{userEmail}</span> : null}
            <Link className="rounded px-3 py-2 hover:bg-white" href="/dashboard">
              Dashboard
            </Link>
            <Link className="rounded bg-ink px-3 py-2 text-white" href="/dashboard/new">
              New portfolio
            </Link>
            <form action={logoutAction}>
              <button className="rounded border border-ink/15 bg-white px-3 py-2 text-ink">Logout</button>
            </form>
          </nav>
        </div>
      </header>
      {children}
    </main>
  );
}

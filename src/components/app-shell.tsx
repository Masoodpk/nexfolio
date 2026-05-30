import Link from "next/link";
import type { ReactNode } from "react";
import { logoutAction } from "@/app/auth/actions";

export function AppShell({ children, userEmail }: { children: ReactNode; userEmail?: string }) {
  return (
    <main className="min-h-screen bg-canvas-white text-midnight-charcoal font-inter">
      <header className="sticky top-0 z-20 border-b border-ash-gray bg-canvas-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3">
          <Link href="/dashboard" className="font-plus-jakarta-sans text-xl font-bold tracking-[-0.011em] text-deep-space-charcoal">
            Nexfolio
          </Link>
          <nav className="flex items-center gap-3 text-sm font-medium text-midnight-charcoal">
            {userEmail ? <span className="hidden max-w-48 truncate px-2 text-smoke-gray md:inline">{userEmail}</span> : null}
            <Link className="rounded-lg px-3 py-2 hover:bg-hint-of-sky transition-colors" href="/dashboard">
              Dashboard
            </Link>
            <Link className="rounded-lg bg-dark-onyx text-canvas-white px-4 py-2 shadow-sm hover:opacity-90 transition-opacity" href="/dashboard/new">
              New portfolio
            </Link>
            <form action={logoutAction}>
              <button className="rounded-lg border border-ash-gray bg-canvas-white px-4 py-2 hover:bg-hint-of-sky transition-colors">Logout</button>
            </form>
          </nav>
        </div>
      </header>
      {children}
    </main>
  );
}

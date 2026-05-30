import { Eye, FileText, Plus, Settings } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

const portfolios = [
  {
    id: "demo",
    title: "Masood's Portfolio",
    slug: "masood",
    template: "Minimalist #1",
    status: "Draft"
  }
];

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <AppShell userEmail={user.email}>
      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-smoke-gray">Dashboard</p>
            <h1 className="mt-2 text-4xl leading-none font-plus-jakarta-sans font-bold tracking-[-1.6px] text-deep-space-charcoal">Your portfolios</h1>
          </div>
          <Link className="inline-flex items-center gap-2 rounded-lg bg-dark-onyx text-canvas-white px-5 py-3 font-medium shadow-sm hover:opacity-90 transition-opacity" href="/dashboard/new">
            <Plus size={18} />
            Create portfolio
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {portfolios.map((portfolio) => (
            <article key={portfolio.id} className="rounded-xl border border-ash-gray bg-canvas-white p-5 shadow-subtle">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-deep-violet">{portfolio.status}</p>
                  <h2 className="mt-2 text-2xl font-plus-jakarta-sans font-bold tracking-[-0.91px] text-deep-space-charcoal">{portfolio.title}</h2>
                  <p className="mt-1 text-sm text-smoke-gray">/{portfolio.slug} · {portfolio.template}</p>
                </div>
                <FileText className="text-deep-violet" size={24} />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2">
                <Link className="inline-flex items-center justify-center gap-2 rounded-lg border border-ash-gray bg-canvas-white px-3 py-2 text-sm font-medium hover:bg-hint-of-sky transition-colors" href="/dashboard/demo/edit">
                  <Settings size={16} />
                  Edit
                </Link>
                <Link className="inline-flex items-center justify-center gap-2 rounded-lg bg-dark-onyx text-canvas-white px-3 py-2 text-sm font-medium hover:opacity-90 transition-opacity" href="/masood">
                  <Eye size={16} />
                  View
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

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
    template: "Aura",
    status: "Draft"
  }
];

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <AppShell userEmail={user.email}>
      <section className="mx-auto max-w-7xl px-5 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Dashboard</p>
            <h1 className="mt-2 text-4xl font-semibold text-ink">Your portfolios</h1>
          </div>
          <Link className="inline-flex items-center gap-2 rounded bg-ink px-4 py-3 font-semibold text-white" href="/dashboard/new">
            <Plus size={18} />
            Create portfolio
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {portfolios.map((portfolio) => (
            <article key={portfolio.id} className="rounded bg-white p-5 shadow-soft">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-clay">{portfolio.status}</p>
                  <h2 className="mt-2 text-xl font-semibold text-ink">{portfolio.title}</h2>
                  <p className="mt-1 text-sm text-ink/55">/{portfolio.slug} · {portfolio.template}</p>
                </div>
                <FileText className="text-cobalt" size={24} />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2">
                <Link className="inline-flex items-center justify-center gap-2 rounded border border-ink/15 px-3 py-2 text-sm font-semibold" href="/dashboard/demo/edit">
                  <Settings size={16} />
                  Edit
                </Link>
                <Link className="inline-flex items-center justify-center gap-2 rounded bg-ink px-3 py-2 text-sm font-semibold text-white" href="/masood">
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

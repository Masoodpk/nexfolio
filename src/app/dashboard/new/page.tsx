import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { requireUser } from "@/lib/auth";
import { templates } from "@/templates/template-registry";

export const dynamic = "force-dynamic";

export default async function NewPortfolioPage() {
  const user = await requireUser();

  return (
    <AppShell userEmail={user.email}>
      <section className="mx-auto max-w-7xl px-5 py-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#777]">Create</p>
          <h1 className="mt-2 text-5xl leading-none font-mono font-bold tracking-[0.02em] text-[#222]">Choose a starting template</h1>
          <p className="mt-3 max-w-2xl leading-7 text-[#777]">
            The content stays reusable. Users can switch templates later without losing their portfolio data.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {templates.map((template) => (
            <Link
              key={template.id}
              href={`/dashboard/demo/edit?template=${template.id}`}
              className="group rounded-xl border border-[#dedede] bg-white p-5 transition"
            >
              <div className="flex h-56 flex-col justify-between rounded-xl border border-[#dedede] bg-[#f6f6f6] p-4">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#3797ff]">{template.name}</span>
                <div>
                  <div className="h-3 w-2/3 rounded bg-[#222]" />
                  <div className="mt-3 h-2 w-full rounded bg-[#777]" />
                  <div className="mt-2 h-2 w-4/5 rounded bg-[#777]" />
                  <div className="mt-6 grid grid-cols-2 gap-2">
                    <div className="h-14 rounded-xl bg-[#ededed]" />
                    <div className="h-14 rounded-xl bg-[#ededed]" />
                  </div>
                </div>
              </div>
              <h2 className="mt-5 text-2xl font-mono font-bold tracking-[0.02em] text-[#222]">{template.name}</h2>
              <p className="mt-2 min-h-12 leading-6 text-[#777]">{template.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[#222]">
                Use template
                <ArrowRight className="transition group-hover:translate-x-1" size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

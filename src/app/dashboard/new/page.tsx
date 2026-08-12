import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { requireUser } from "@/lib/auth";
import { templates } from "@/templates/template-registry";
import type { TemplateId } from "@/types/portfolio";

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
              <TemplatePreview id={template.id} name={template.name} />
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

function TemplatePreview({ id, name }: { id: TemplateId; name: string }) {
  if (id === "bento") {
    return (
      <div className="grid h-56 grid-cols-6 grid-rows-5 gap-2 rounded-xl border border-[#dedede] bg-[#e4edf7] p-4">
        <span className="col-span-6 text-sm font-semibold uppercase tracking-[0.16em] text-[#17151c]">{name}</span>
        <div className="col-span-3 row-span-2 rounded-2xl bg-white p-3">
          <div className="h-5 w-16 rounded-full bg-lime-400" />
        </div>
        <div className="col-span-3 row-span-2 rounded-2xl bg-white p-3">
          <div className="mt-8 h-3 w-full rounded bg-[#17151c]" />
          <div className="mt-2 h-2 w-3/4 rounded bg-[#777]" />
        </div>
        <div className="col-span-2 row-span-2 rounded-2xl bg-white" />
        <div className="col-span-2 row-span-2 rounded-2xl bg-white" />
        <div className="col-span-2 row-span-2 rounded-2xl bg-white" />
      </div>
    );
  }

  if (id === "simple-profile") {
    return (
      <div className="flex h-56 flex-col gap-2 rounded-xl border border-[#dedede] bg-[#dedede] p-4">
        <div className="flex h-10 items-center gap-2 rounded-full bg-white px-3">
          <span className="h-4 w-4 rounded bg-[#111]" />
          <span className="ml-auto h-7 w-16 rounded-full bg-[#f04bd7]" />
          <span className="h-7 w-16 rounded-full bg-white shadow-sm" />
        </div>
        <div className="flex-1 rounded-[20px] bg-white p-3">
          <div className="size-16 rounded-lg bg-[#dedede]" />
          <div className="mt-10 h-3 w-full rounded bg-[#111]" />
          <div className="mt-2 h-3 w-5/6 rounded bg-[#111]" />
        </div>
        <div className="h-10 rounded-full bg-white" />
      </div>
    );
  }

  return (
    <div className="flex h-56 flex-col justify-between rounded-xl border border-[#dedede] bg-[#f6f6f6] p-4">
      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#3797ff]">{name}</span>
      <div>
        <div className="size-16 rounded-full bg-[#ededed]" />
        <div className="mt-5 h-3 w-2/3 rounded bg-[#222]" />
        <div className="mt-3 h-2 w-full rounded bg-[#777]" />
        <div className="mt-2 h-2 w-4/5 rounded bg-[#777]" />
      </div>
    </div>
  );
}

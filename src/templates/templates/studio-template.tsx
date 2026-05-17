import type { PortfolioData } from "@/types/portfolio";

export function StudioTemplate({ data }: { data: PortfolioData }) {
  return (
    <article className="min-h-full bg-[#fffdf8] p-8 text-ink">
      <header className="grid gap-6 border-b border-ink/15 pb-8 md:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.18em] text-ink/55">{data.location}</p>
          <h1 className="text-5xl font-semibold leading-tight">{data.name}</h1>
          <p className="mt-4 max-w-2xl text-xl leading-8 text-ink/70">{data.headline}</p>
        </div>
        <div className="flex flex-col justify-between gap-4 rounded border border-ink/15 p-5">
          <p className="text-sm text-ink/60">Available for selected projects</p>
          <a className="text-lg font-semibold" href={`mailto:${data.email}`}>
            {data.email}
          </a>
        </div>
      </header>

      <section className="grid gap-8 py-8 md:grid-cols-[0.8fr_1.2fr]">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-clay">About</h2>
        <p className="text-lg leading-8 text-ink/75">{data.about}</p>
      </section>

      <section className="grid gap-5 border-t border-ink/15 py-8">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-clay">Projects</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {data.projects.map((project) => (
            <div key={project.title} className="rounded border border-ink/15 p-5">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-3 leading-7 text-ink/70">{project.description}</p>
              <p className="mt-4 text-sm text-ink/50">{project.tags.join(" / ")}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="grid gap-6 border-t border-ink/15 pt-8 md:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-clay">Skills</h2>
          <p className="mt-3 leading-7 text-ink/70">{data.skills.join(", ")}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-clay">Education</h2>
          <p className="mt-3 leading-7 text-ink/70">{data.education}</p>
        </div>
      </footer>
    </article>
  );
}

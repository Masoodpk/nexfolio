import type { PortfolioData } from "@/types/portfolio";

export function CanvasTemplate({ data }: { data: PortfolioData }) {
  return (
    <article className="min-h-full bg-[#fbfaf7] p-8 text-ink">
      <header className="rounded-[22px] border border-ink/10 bg-white/78 p-7 shadow-soft">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-cobalt">{data.location}</p>
        <h1 className="text-5xl leading-tight">{data.name}</h1>
        <p className="mt-4 max-w-3xl text-xl leading-8 text-ink/70">{data.headline}</p>
      </header>

      <section className="grid gap-5 py-6 md:grid-cols-[1fr_0.7fr]">
        <div className="rounded-[22px] border border-ink/10 bg-white/78 p-6 shadow-soft">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-cobalt">Story</h2>
          <p className="mt-4 leading-8 text-ink/75">{data.about}</p>
        </div>
        <div className="rounded-[22px] bg-ink p-6 text-white shadow-soft">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">Contact</h2>
          <a className="mt-4 block text-lg font-semibold" href={`mailto:${data.email}`}>
            {data.email}
          </a>
          <div className="mt-5 flex flex-wrap gap-2">
            {data.socials.map((social) => (
              <a key={social.label} className="rounded bg-white/10 px-3 py-2 text-sm" href={social.url}>
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5">
        {data.projects.map((project) => (
          <div key={project.title} className="rounded-[22px] border border-ink/10 bg-white/78 p-6 shadow-soft">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <h3 className="text-2xl">{project.title}</h3>
              <p className="text-sm text-cobalt">{project.tags.join(", ")}</p>
            </div>
            <p className="mt-3 leading-7 text-ink/70">{project.description}</p>
          </div>
        ))}
      </section>
    </article>
  );
}

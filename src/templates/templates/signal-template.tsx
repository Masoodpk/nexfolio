import type { PortfolioData } from "@/types/portfolio";

export function SignalTemplate({ data }: { data: PortfolioData }) {
  return (
    <article className="min-h-full bg-[#111417] p-8 text-white">
      <header className="flex flex-col gap-6 border-b border-white/15 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="rounded-full bg-mint px-4 py-2 text-sm font-semibold text-ink">{data.location}</p>
          <a className="text-sm text-white/70 hover:text-white" href={`mailto:${data.email}`}>
            {data.email}
          </a>
        </div>
        <div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight">{data.name}</h1>
          <p className="mt-5 max-w-3xl text-2xl leading-9 text-white/72">{data.headline}</p>
        </div>
      </header>

      <section className="grid gap-5 py-8 md:grid-cols-3">
        {data.skills.map((skill) => (
          <div key={skill} className="border border-white/15 px-4 py-3 text-sm font-semibold">
            {skill}
          </div>
        ))}
      </section>

      <section className="grid gap-4 border-y border-white/15 py-8">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">Selected work</h2>
        {data.projects.map((project) => (
          <div key={project.title} className="grid gap-4 border border-white/15 p-5 md:grid-cols-[0.45fr_1fr]">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <div>
              <p className="leading-7 text-white/70">{project.description}</p>
              <p className="mt-3 text-sm text-mint">{project.tags.join(" + ")}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 py-8 md:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">Profile</h2>
          <p className="mt-4 leading-7 text-white/70">{data.about}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">Experience</h2>
          {data.experience.map((item) => (
            <div key={`${item.role}-${item.company}`} className="mt-4">
              <p className="font-semibold">{item.role} · {item.company}</p>
              <p className="text-sm text-white/45">{item.period}</p>
              <p className="mt-2 leading-7 text-white/70">{item.summary}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

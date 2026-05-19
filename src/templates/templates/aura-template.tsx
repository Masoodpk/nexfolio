import { ArrowUpRight, Code2, Gem, Layers, Mail, MapPin, Palette, Sparkles } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";

const skillIcons = [Code2, Layers, Gem, Palette, Sparkles, Code2];

export function AuraTemplate({ data }: { data: PortfolioData }) {
  const accent = data.theme.accent || "#8b5cf6";
  const showAvatar = data.showAvatar !== false;

  return (
    <article className="min-h-full bg-[#050407] text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0d0614]">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(circle at 72% 18%, rgba(139, 92, 246, 0.36), transparent 28%), radial-gradient(circle at 18% 6%, rgba(168, 85, 247, 0.18), transparent 30%)"
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 py-8">
          <nav className="flex items-center justify-between gap-5 text-sm">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-full border border-white/20 bg-white/5 font-bold">N</div>
              <span className="text-white/70">{data.email}</span>
            </div>
            <div className="hidden items-center gap-6 text-white/60 md:flex">
              <a href="#services">Services</a>
              <a href="#works">Works</a>
              <a href="#experience">Experience</a>
              <a href="#skills">Skills</a>
              <a href="#contact">Contact</a>
            </div>
          </nav>

          <div className={showAvatar ? "grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr]" : "grid items-center gap-10 py-16"}>
            <div>
              <p className="text-lg font-semibold text-white/85">I am {data.name.split(" ")[0]}</p>
              <h1 className="mt-3 max-w-3xl text-5xl font-bold leading-tight md:text-7xl" style={{ color: accent }}>
                {data.headline}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/62">{data.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold"
                  href={`mailto:${data.email}`}
                  style={{ borderColor: accent, color: accent }}
                >
                  Hire me
                  <ArrowUpRight size={16} />
                </a>
                {data.socials.map((social) => (
                  <a
                    key={social.label}
                    className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-white/70"
                    href={social.url}
                  >
                    {social.label.slice(0, 2)}
                  </a>
                ))}
              </div>
            </div>

            {showAvatar ? (
              <div className="justify-self-center lg:justify-self-end">
                <div className="relative size-72 rotate-3 overflow-hidden rounded-[28px] border border-white/10 bg-[#15101d] shadow-[0_0_80px_rgba(139,92,246,0.32)] md:size-80">
                  {data.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="h-full w-full object-cover" src={data.avatarUrl} alt={data.name} />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center bg-[linear-gradient(135deg,#1d1128,#0c0712)] p-8 text-center">
                      <div className="grid size-28 place-items-center rounded-full" style={{ backgroundColor: accent }}>
                        <span className="text-5xl font-bold text-white">{data.name.charAt(0)}</span>
                      </div>
                      <p className="mt-5 text-sm leading-6 text-white/58">Upload a profile picture in the editor to replace this block.</p>
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>

          <div className="grid gap-5 pb-14 sm:grid-cols-2 lg:grid-cols-4">
            {data.stats.map((stat) => (
              <div key={stat.label} className="flex items-end gap-3">
                <strong className="text-4xl font-bold">{stat.value}</strong>
                <span className="pb-1 text-sm leading-5 text-white/48">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="border-b border-white/10 bg-[#07080a] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading title="My Quality Services" subtitle="What this portfolio owner can offer to clients, teams, and collaborators." />
          <div className="mt-10 overflow-hidden rounded border border-white/10">
            {data.services.map((service, index) => (
              <div
                key={service.title}
                className="grid gap-4 border-b border-white/10 p-5 last:border-b-0 md:grid-cols-[48px_0.55fr_1fr_40px]"
                style={index === 0 ? { background: `linear-gradient(90deg, ${accent}, rgba(139, 92, 246, 0.48))` } : undefined}
              >
                <span className="text-sm font-bold text-white/70">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="leading-7 text-white/58">{service.description}</p>
                <ArrowUpRight className="text-white/70" size={20} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="works" className="border-b border-white/10 bg-[#100616] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="My Recent Works" subtitle="A visual project gallery for case studies, apps, websites, and product concepts." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {data.projects.map((project, index) => (
              <a key={project.title} href={project.url || "#"} className="group overflow-hidden rounded border border-white/10 bg-[#0a0b0d] p-4">
                <div className="relative aspect-[1.35] overflow-hidden rounded bg-[#15101d]">
                  {project.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={project.imageUrl} alt={project.title} />
                  ) : (
                    <ProjectArtwork index={index} accent={accent} />
                  )}
                </div>
                <div className="flex items-start justify-between gap-4 p-2 pt-5">
                  <div>
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <p className="mt-2 leading-7 text-white/58">{project.description}</p>
                    <p className="mt-4 text-sm" style={{ color: accent }}>
                      {project.tags.join(" / ")}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 shrink-0 text-white/50 transition group-hover:text-white" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="border-b border-white/10 bg-[#050407] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title="My Experience" align="left" />
            <div className="mt-8 grid gap-4">
              {data.experience.map((item) => (
                <div key={`${item.role}-${item.company}`} className="rounded border border-white/10 bg-[#12091a] p-5">
                  <p className="text-sm font-semibold" style={{ color: accent }}>{item.period}</p>
                  <h3 className="mt-2 text-xl font-bold">{item.role}</h3>
                  <p className="mt-1 text-white/45">{item.company}</p>
                  <p className="mt-3 leading-7 text-white/58">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading title="My Education" align="left" />
            <div className="mt-8 rounded border border-white/10 bg-[#12091a] p-6">
              <p className="leading-8 text-white/62">{data.education}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="border-b border-white/10 bg-[#100616] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="My Skills" subtitle="A quick scan of the tools and strengths behind the work." />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {data.skills.map((skill, index) => {
              const Icon = skillIcons[index % skillIcons.length];
              return (
                <div key={skill} className="rounded border border-white/10 bg-[#140b1d] p-5 text-center">
                  <Icon className="mx-auto text-white/62" size={30} />
                  <p className="mt-4 text-2xl font-bold">{90 - index * 3}%</p>
                  <p className="mt-2 text-sm" style={{ color: accent }}>{skill}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#050407] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 rounded border border-white/10 bg-[#100616] p-6 md:grid-cols-[1fr_0.8fr] md:p-8">
          <div>
            <h2 className="text-3xl font-bold">Let&apos;s work together</h2>
            <p className="mt-4 max-w-xl leading-7 text-white/58">{data.about}</p>
            <a className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white" href={`mailto:${data.email}`} style={{ backgroundColor: accent }}>
              Send message
              <Mail size={16} />
            </a>
          </div>
          <div className="grid content-center gap-4">
            <p className="flex items-center gap-3 text-white/70">
              <Mail size={18} style={{ color: accent }} />
              {data.email}
            </p>
            <p className="flex items-center gap-3 text-white/70">
              <MapPin size={18} style={{ color: accent }} />
              {data.location}
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}

function SectionHeading({ title, subtitle, align = "center" }: { title: string; subtitle?: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className="text-3xl font-bold text-[#a78bfa] md:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 leading-7 text-white/50">{subtitle}</p> : null}
    </div>
  );
}

function ProjectArtwork({ index, accent }: { index: number; accent: string }) {
  const variants = [
    "grid grid-cols-[0.8fr_1fr] gap-3",
    "grid grid-rows-[0.7fr_1fr] gap-3",
    "grid grid-cols-3 gap-3",
    "grid grid-cols-[1.2fr_0.8fr] gap-3"
  ];

  return (
    <div className="h-full p-5" style={{ background: `radial-gradient(circle at 70% 24%, ${accent}66, transparent 34%), #090a0c` }}>
      <div className={variants[index % variants.length] + " h-full"}>
        <div className="rounded bg-white/[0.08] p-4">
          <div className="h-3 w-16 rounded-full bg-white/70" />
          <div className="mt-5 h-2 w-full rounded bg-white/20" />
          <div className="mt-2 h-2 w-2/3 rounded bg-white/20" />
        </div>
        <div className="rounded bg-white/10 p-4">
          <div className="h-full rounded border border-white/10 bg-black/30" />
        </div>
        <div className="rounded bg-white/[0.06]" />
        <div className="rounded bg-white/[0.12]" />
      </div>
    </div>
  );
}

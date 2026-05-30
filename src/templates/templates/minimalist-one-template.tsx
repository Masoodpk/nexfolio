import {
  Award,
  Calendar,
  Check,
  Code2,
  Folder,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
  UserRound,
  Youtube
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { PortfolioData, SectionId } from "@/types/portfolio";

const defaultSectionOrder: SectionId[] = ["profile", "skills", "about", "projects", "experience", "education", "services", "contact"];
const toolColors = ["bg-black", "bg-[#f24e1e]", "bg-[#ff5a6a]", "bg-[#111827]", "bg-[#635bff]", "bg-[#1ed760]"];
const timelineColors = ["#b60808", "#21d463", "#635bff", "#ffe45c", "#ffad7b", "#55dfe8"];

function sectionStyle(data: PortfolioData, id: SectionId): CSSProperties {
  const sections = data.sections?.length
    ? data.sections
    : defaultSectionOrder.map((sectionId) => ({ id: sectionId, label: sectionId, visible: true }));
  const section = sections.find((item) => item.id === id);
  const order = sections.findIndex((item) => item.id === id);

  return {
    order: order >= 0 ? order : defaultSectionOrder.indexOf(id),
    display: section?.visible === false ? "none" : undefined
  };
}

export function MinimalistOneTemplate({ data }: { data: PortfolioData }) {
  const showAvatar = data.showAvatar !== false;
  const firstName = data.name.split(" ")[0] || data.name;

  return (
    <article className="min-h-full bg-white px-5 py-14 font-mono text-[13px] leading-relaxed text-[#222] md:py-20">
      <div className="mx-auto w-full max-w-[560px]">
        <header>
          {showAvatar ? (
            <div className="size-20 overflow-hidden rounded-full bg-[#ededed]">
              {data.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="h-full w-full object-cover" src={data.avatarUrl} alt={data.name} />
              ) : (
                <div className="grid h-full w-full place-items-center text-3xl font-bold text-[#777]">{data.name.charAt(0)}</div>
              )}
            </div>
          ) : null}

          <div className="mt-6 flex items-center gap-2">
            <h1 className="!font-mono text-3xl font-bold tracking-[0.02em] text-[#222]">{data.name}</h1>
            <span className="grid size-6 place-items-center rounded-full bg-[#3797ff] text-white">
              <Check size={14} strokeWidth={4} />
            </span>
          </div>
          <p className="mt-1 text-base text-[#777]">{data.location}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-[#dedede] bg-white px-3 py-1 text-sm text-[#222]">
                {skill}
              </span>
            ))}
          </div>

          <SmallTitle className="mt-10">Intro</SmallTitle>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {data.skills.slice(0, 6).map((skill, index) => (
              <span
                key={`${skill}-mark`}
                className={`grid size-9 place-items-center rounded-full text-xs font-bold text-white ${toolColors[index % toolColors.length]}`}
                title={skill}
              >
                {skill.slice(0, 1)}
              </span>
            ))}
            {data.socials.map((social) => (
              <a key={social.label} className="grid size-9 place-items-center rounded-full bg-[#111] text-white" href={social.url} aria-label={social.label}>
                {social.label.toLowerCase().includes("github") ? <Github size={20} /> : social.label.slice(0, 1)}
              </a>
            ))}
          </div>
        </header>

        <div className="mt-10 flex flex-col">
          <ResumeSection id="about" title="Intro" style={sectionStyle(data, "about")}>
            <p className="text-[15px] leading-7 text-[#222]">{data.about || data.intro}</p>
          </ResumeSection>

          <ResumeSection id="skills" title="Stats" style={sectionStyle(data, "skills")}>
            <div className="grid gap-2 sm:grid-cols-2">
              {data.stats.map((stat) => (
                <div key={stat.label} className="rounded-xl bg-[#f6f6f6] px-4 py-3">
                  <p className="text-lg font-bold text-[#222]">{stat.value}</p>
                  <p className="text-xs text-[#777]">{stat.label}</p>
                </div>
              ))}
            </div>
          </ResumeSection>

          <ResumeSection id="works" title="Projects" style={sectionStyle(data, "projects")}>
            <div className="grid gap-8">
              {data.projects.map((project, index) => (
                <a key={`${project.title}-${index}`} href={project.url || "#"} className="block">
                  <div className="aspect-[1.72] overflow-hidden rounded-xl bg-[#e7e7e7] shadow-[0_18px_44px_rgba(0,0,0,0.04)]">
                    {project.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className="h-full w-full object-cover" src={project.imageUrl} alt={project.title} />
                    ) : (
                      <ProjectPlaceholder />
                    )}
                  </div>
                  <h3 className="mt-3 !font-mono text-base font-bold text-[#222]">{project.title}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#777]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={14} />
                      Jan 24, 2024
                    </span>
                    {project.tags.slice(0, 2).map((tag, tagIndex) => (
                      <span key={tag} className="inline-flex items-center gap-1">
                        {tagIndex === 0 ? <UserRound size={14} /> : <Folder size={14} />}
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#666]">{project.description}</p>
                </a>
              ))}
            </div>
          </ResumeSection>

          <ResumeSection id="experience" title="Experience" style={sectionStyle(data, "experience")}>
            <Timeline>
              {data.experience.map((item, index) => (
                <TimelineItem
                  key={`${item.role}-${item.company}`}
                  color={timelineColors[index % timelineColors.length]}
                  icon={<Code2 size={18} />}
                  title={item.role}
                  meta={`${item.period}  ${item.company}`}
                  description={item.summary}
                />
              ))}
            </Timeline>
          </ResumeSection>

          <ResumeSection id="education" title="Education" style={sectionStyle(data, "education")}>
            <Timeline>
              <TimelineItem
                color={timelineColors[3]}
                icon={<Award size={18} />}
                title={data.education.split(",")[0] || "Education"}
                meta={data.education.includes(",") ? data.education.split(",").slice(1).join(",").trim() : data.location}
                description={data.intro}
              />
            </Timeline>
          </ResumeSection>

          <ResumeSection id="services" title="License & Certification" style={sectionStyle(data, "services")}>
            <Timeline>
              {data.services.map((service, index) => (
                <TimelineItem
                  key={service.title}
                  color={timelineColors[(index + 4) % timelineColors.length]}
                  icon={<Award size={18} />}
                  title={service.title}
                  meta={`Issued ${2021 + index}`}
                  description={service.description}
                />
              ))}
            </Timeline>
          </ResumeSection>

          <ResumeSection id="contact" title="Contact" style={sectionStyle(data, "contact")}>
            <form className="grid gap-3" action={`mailto:${data.email}`}>
              <div className="grid gap-3 sm:grid-cols-2">
                <input className="rounded-xl border-0 bg-[#f7f7f7] px-4 py-3 outline-none placeholder:text-[#999]" name="name" placeholder="Name" />
                <input className="rounded-xl border-0 bg-[#f7f7f7] px-4 py-3 outline-none placeholder:text-[#999]" name="email" placeholder="Email" type="email" />
              </div>
              <textarea className="min-h-44 rounded-xl border-0 bg-[#f7f7f7] px-4 py-3 outline-none placeholder:text-[#999]" name="message" placeholder="Message" />
              <button className="w-fit rounded-full bg-[#f7f7f7] px-4 py-2 font-bold text-[#222]" type="submit">
                Send message
              </button>
            </form>
          </ResumeSection>
        </div>

        <footer className="mt-14 pb-8">
          <p className="max-w-[34rem] text-[15px] leading-7 text-[#222]">{data.about}</p>
          <p className="mx-auto mt-10 w-fit -rotate-6 text-6xl font-normal italic leading-none text-black" style={{ fontFamily: "cursive" }}>
            {firstName}
          </p>
          <div className="mt-12 flex justify-center gap-7 text-[#888]">
            {data.socials.map((social) => (
              <a key={social.label} href={social.url} aria-label={social.label}>
                {social.label.toLowerCase().includes("github") ? <Github size={22} /> : social.label.toLowerCase().includes("linkedin") ? <Linkedin size={22} /> : <span className="text-lg font-bold">{social.label.slice(0, 1)}</span>}
              </a>
            ))}
            <a href={`mailto:${data.email}`} aria-label="Email">
              <Mail size={22} />
            </a>
            <Instagram size={22} />
            <Youtube size={22} />
          </div>
        </footer>
      </div>
    </article>
  );
}

function SmallTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-sm font-medium uppercase tracking-wide text-[#888] ${className}`}>{children}</p>;
}

function ResumeSection({ id, title, style, children }: { id: string; title: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <section id={id} className="mb-11" style={style}>
      <SmallTitle>{title}</SmallTitle>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Timeline({ children }: { children: ReactNode }) {
  return <div className="grid gap-8">{children}</div>;
}

function TimelineItem({
  color,
  icon,
  title,
  meta,
  description
}: {
  color: string;
  icon: ReactNode;
  title: string;
  meta: string;
  description: string;
}) {
  return (
    <article className="grid grid-cols-[3.2rem_1fr] gap-4">
      <div className="grid size-10 place-items-center rounded-full text-white" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div>
        <h3 className="!font-mono text-base font-bold text-[#222]">{title}</h3>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#777]">
          <Calendar size={14} />
          {meta}
          <MapPin size={14} />
        </p>
        <p className="mt-3 text-[15px] leading-7 text-[#777]">{description}</p>
      </div>
    </article>
  );
}

function ProjectPlaceholder() {
  return (
    <div
      className="h-full w-full"
      style={{
        background:
          "repeating-linear-gradient(150deg, #e5e5e5 0 54px, #ffffff 56px 62px, #e5e5e5 64px 124px)"
      }}
    />
  );
}

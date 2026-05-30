import {
  Github,
  Linkedin,
  Mail,
  ExternalLink
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { PortfolioData, SectionId } from "@/types/portfolio";

const defaultSectionOrder: SectionId[] = ["profile", "about", "skills", "projects", "experience", "education", "services", "contact"];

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

export function BentoTemplate({ data }: { data: PortfolioData }) {
  return (
    <article className="min-h-full bg-[#e4edf7] px-4 py-6 font-sans text-[#17151c] md:px-8 md:py-10">
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-[#17151c] md:text-3xl">{data.name}</h1>
        </header>

        <div className="grid gap-4 grid-cols-1 md:grid-cols-12">
          <BentoSection id="profile" style={sectionStyle(data, "profile")} colSpan="md:col-span-5 col-span-1" height="h-80">
            <div className="flex h-full flex-col justify-between p-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-sm font-semibold text-[#17151c]">
                Profile
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold text-[#17151c]">{data.name}</h2>
                <p className="text-lg text-[#17151c]">{data.headline}</p>
              </div>
            </div>
          </BentoSection>
          <BentoSection id="about" style={sectionStyle(data, "about")} colSpan="md:col-span-5 col-span-1" height="h-80">
            <div className="flex h-full flex-col justify-between p-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-sm font-semibold text-[#17151c]">
                About
              </div>
              <p className="text-lg leading-relaxed text-[#17151c] md:text-xl">{data.about || data.intro}</p>
            </div>
          </BentoSection>

          <BentoSection id="skills" style={sectionStyle(data, "skills")} colSpan="md:col-span-4 col-span-1" height="h-80">
            <div className="flex h-full flex-col items-center justify-center p-6">
              {data.showAvatar && data.avatarUrl ? (
                <div className="relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-32 md:size-40 rounded-full border border-[#d9d9d9] opacity-50">
                      <span className="sr-only">Available for work</span>
                    </div>
                  </div>
                  <img className="relative z-10 size-24 md:size-28 rounded-full object-cover" src={data.avatarUrl} alt={data.name} />
                </div>
              ) : (
                <div className="size-24 md:size-28 rounded-full bg-[#d9d9d9]" />
              )}
            </div>
          </BentoSection>

          <BentoSection id="projects" style={sectionStyle(data, "projects")} colSpan="md:col-span-3 col-span-1" height="h-80 md:h-[336px]">
            <div className="flex h-full flex-col justify-between p-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-sm font-semibold text-[#17151c]">
                Case Study
              </div>
              {data.projects[0] && (
                <div className="mt-4 flex-1 flex flex-col justify-end">
                  {data.projects[0].imageUrl ? (
                    <img className="w-full rounded-2xl object-cover flex-1" src={data.projects[0].imageUrl} alt={data.projects[0].title} />
                  ) : (
                    <div className="w-full rounded-2xl bg-[#d9d9d9] aspect-[3/4] flex-1" />
                  )}
                  <h3 className="mt-4 text-lg font-semibold text-[#17151c] md:text-xl">{data.projects[0].title}</h3>
                </div>
              )}
            </div>
          </BentoSection>

          <BentoSection id="education" style={sectionStyle(data, "education")} colSpan="md:col-span-3 col-span-1" height="h-64">
            <div className="flex h-full flex-col justify-between p-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-sm font-semibold text-[#17151c]">
                Education
              </div>
              <p className="text-lg leading-relaxed text-[#17151c] md:text-xl mt-4">{data.education}</p>
            </div>
          </BentoSection>

          <BentoSection id="experience" style={sectionStyle(data, "experience")} colSpan="md:col-span-5 col-span-1" height="h-64">
            <div className="flex h-full flex-col justify-between p-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-sm font-semibold text-[#17151c]">
                Experience
              </div>
              <div className="mt-4 space-y-4 overflow-y-auto max-h-40">
                {data.experience.slice(0, 4).map((item, index) => (
                  <div key={`${item.role}-${index}`} className={index < 3 ? "border-b border-[#d9d9d9] pb-3" : ""}>
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-[#17151c]">{item.role}</h3>
                      <span className="text-sm text-[#666]">{item.period}</span>
                    </div>
                    <p className="text-sm text-[#666]">{item.company}</p>
                  </div>
                ))}
              </div>
            </div>
          </BentoSection>

          <BentoSection id="projects2" style={sectionStyle(data, "projects")} colSpan="md:col-span-4 col-span-1" height="h-64">
            <div className="flex h-full flex-col justify-between p-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-sm font-semibold text-[#17151c]">
                Case Study
              </div>
              {data.projects[1] && (
                <div className="mt-4 flex-1 flex flex-col justify-end">
                  {data.projects[1].imageUrl ? (
                    <img className="w-full rounded-2xl object-cover flex-1" src={data.projects[1].imageUrl} alt={data.projects[1].title} />
                  ) : (
                    <div className="w-full rounded-2xl bg-[#d9d9d9] aspect-video flex-1" />
                  )}
                  <h3 className="mt-4 text-lg font-semibold text-[#17151c] md:text-xl">{data.projects[1].title}</h3>
                </div>
              )}
            </div>
          </BentoSection>

          <BentoSection id="services" style={sectionStyle(data, "services")} colSpan="md:col-span-4 col-span-1" height="h-64">
            <div className="flex h-full flex-col justify-between p-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-sm font-semibold text-[#17151c]">
                Services
              </div>
              <div className="mt-4 grid gap-3">
                {data.services.slice(0, 3).map((service, index) => (
                  <div key={`${service.title}-${index}`} className="rounded-xl bg-white p-3 shadow-sm">
                    <h3 className="font-semibold text-[#17151c]">{service.title}</h3>
                  </div>
                ))}
              </div>
            </div>
          </BentoSection>

          <BentoSection id="contact" style={sectionStyle(data, "contact")} colSpan="md:col-span-8 col-span-1" height="h-64">
            <div className="flex h-full items-center justify-between p-6">
              <div className="flex gap-3 flex-wrap">
                {data.socials.map((social, index) => (
                  <a key={`${social.label}-${index}`} href={social.url} className="size-12 md:size-16 rounded-full bg-white flex items-center justify-center shadow-sm">
                    {social.label.toLowerCase().includes("github") ? (
                      <Github size={20} className="md:size-24" />
                    ) : social.label.toLowerCase().includes("linkedin") ? (
                      <Linkedin size={20} className="md:size-24" />
                    ) : (
                      <span className="font-semibold">{social.label.charAt(0)}</span>
                    )}
                  </a>
                ))}
                <a href={`mailto:${data.email}`} className="size-12 md:size-16 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <Mail size={20} className="md:size-24" />
                </a>
              </div>
              <div className="flex items-center gap-3 rounded-full bg-white p-2 shadow-sm">
                <button className="size-8 md:size-10 rounded-full bg-[#f0f0f0] flex items-center justify-center">
                  <div className="size-4 md:size-5" />
                </button>
                <button className="size-8 md:size-10 rounded-full bg-[#17151c] flex items-center justify-center">
                  <div className="size-4 md:size-5" />
                </button>
              </div>
            </div>
          </BentoSection>
        </div>
      </div>
    </article>
  );
}

function BentoSection({
  id,
  children,
  style,
  colSpan,
  height
}: {
  id?: string;
  children: ReactNode;
  style?: CSSProperties;
  colSpan: string;
  height: string;
}) {
  return (
    <section
      id={id}
      className={`${colSpan} ${height} overflow-hidden rounded-3xl bg-white shadow-sm`}
      style={style}
    >
      {children}
    </section>
  );
}

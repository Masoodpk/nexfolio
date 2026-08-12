"use client";

import { CircleMinus, CirclePlus, Menu } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import type { PortfolioData, SectionId } from "@/types/portfolio";

type TopicId = "info" | "work" | "contact";

const topics: { id: TopicId; label: string; href: string }[] = [
  { id: "info", label: "Info", href: "#profile" },
  { id: "work", label: "Work", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" }
];

const fallbackSectionOrder: SectionId[] = ["profile", "projects", "services", "skills", "about", "experience", "education", "contact"];

const sectionLabels: Record<SectionId, string> = {
  profile: "Info",
  projects: "Work",
  services: "Services",
  skills: "Skills",
  about: "About",
  experience: "Experience",
  education: "Education",
  contact: "Contact"
};

export function SimpleProfileTemplate({ data }: { data: PortfolioData }) {
  const [activeTopic, setActiveTopic] = useState<TopicId>("info");
  const visibleSections = data.sections?.length
    ? data.sections.filter((section) => section.visible !== false).map((section) => section.id)
    : fallbackSectionOrder;

  return (
    <article className="min-h-full bg-[#dedede] px-3 py-5 font-sans text-[#111] sm:px-6">
      <div className="mx-auto w-full max-w-[680px]">
        <nav className="sticky top-3 z-10 flex min-h-16 items-center gap-3 overflow-x-auto rounded-full bg-white px-4 py-2 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
          <span className="grid size-10 shrink-0 place-items-center text-[#111]" aria-label={data.name}>
            <Menu size={28} strokeWidth={3.2} />
          </span>
          <div className="ml-auto flex min-w-max items-center gap-2">
            {topics.map((topic) => {
              const isActive = topic.id === activeTopic;

              return (
                <a
                  key={topic.id}
                  className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-[18px] font-medium leading-none tracking-[0] transition sm:text-[24px] ${
                    isActive ? "bg-[#f04bd7] text-[#111]" : "bg-white text-[#151515] shadow-[0_2px_14px_rgba(0,0,0,0.12)]"
                  }`}
                  href={topic.href}
                  onClick={() => setActiveTopic(topic.id)}
                >
                  {topic.label}
                  {isActive ? <CircleMinus size={24} strokeWidth={1.75} /> : <CirclePlus size={24} strokeWidth={1.75} />}
                </a>
              );
            })}
          </div>
        </nav>

        {visibleSections.map((sectionId) => renderSection(sectionId, data))}
      </div>
    </article>
  );
}

function renderSection(sectionId: SectionId, data: PortfolioData) {
  switch (sectionId) {
    case "profile":
      return (
        <div key={sectionId}>
          <section id="profile" className="mt-3 scroll-mt-24 rounded-[28px] bg-white p-5 sm:p-6">
            <div className="grid grid-cols-[minmax(112px,208px)_1fr_auto] gap-5">
              <Avatar data={data} />
              <div className="flex min-w-0 gap-2 pt-1 text-[17px] leading-none">
                <span className="underline decoration-1 underline-offset-4">EN</span>
                <span className="text-[#9a9a9a]">CY</span>
              </div>
              <Clock />
            </div>
            <p className="mt-28 max-w-[610px] text-[26px] font-medium leading-[1.08] tracking-[0] text-[#161616] sm:text-[31px]">
              {data.about || data.intro}
            </p>
          </section>
          <LogoStrip data={data} />
        </div>
      );
    case "projects":
      return <ProjectsSection key={sectionId} data={data} />;
    case "services":
      return (
        <StackSection key={sectionId} id="services" title={sectionLabels.services}>
          {data.services.map((service) => (
            <article key={service.title} className="rounded-[20px] bg-[#eeeeee] p-5">
              <h2 className="text-[20px] font-semibold leading-tight tracking-[0]">{service.title}</h2>
              <p className="mt-4 text-[17px] leading-[1.22] tracking-[0] text-[#8a8a8a]">{service.description}</p>
            </article>
          ))}
        </StackSection>
      );
    case "skills":
      return (
        <StackSection key={sectionId} id="skills" title={sectionLabels.skills}>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span key={skill} className="rounded-full bg-[#eeeeee] px-4 py-2 text-[18px] font-semibold leading-none">
                {skill}
              </span>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.stats.map((stat) => (
              <article key={stat.label} className="rounded-[20px] bg-[#eeeeee] p-5">
                <p className="text-[30px] font-semibold leading-none">{stat.value}</p>
                <p className="mt-3 text-[16px] leading-tight text-[#8a8a8a]">{stat.label}</p>
              </article>
            ))}
          </div>
        </StackSection>
      );
    case "about":
      return (
        <TextSection key={sectionId} id="about" title={sectionLabels.about}>
          {data.intro || data.about}
        </TextSection>
      );
    case "experience":
      return (
        <StackSection key={sectionId} id="experience" title={sectionLabels.experience}>
          {data.experience.map((item) => (
            <article key={`${item.role}-${item.company}`} className="rounded-[20px] bg-[#eeeeee] p-5">
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <h2 className="text-[20px] font-semibold leading-tight tracking-[0]">{item.role}</h2>
                  <p className="mt-1 text-[16px] text-[#8a8a8a]">{item.company}</p>
                </div>
                <span className="h-fit rounded-full bg-white px-3 py-1 text-[14px] font-medium text-[#777]">{item.period}</span>
              </div>
              <p className="mt-4 text-[17px] leading-[1.22] tracking-[0] text-[#8a8a8a]">{item.summary}</p>
            </article>
          ))}
        </StackSection>
      );
    case "education":
      return (
        <TextSection key={sectionId} id="education" title={sectionLabels.education}>
          {data.education}
        </TextSection>
      );
    case "contact":
      return <ContactSection key={sectionId} data={data} />;
    default:
      return null;
  }
}

function ProjectsSection({ data }: { data: PortfolioData }) {
  return (
    <section id="projects" className="mt-3 scroll-mt-24 rounded-[28px] border-[7px] border-white bg-white">
      <div className="grid gap-3">
        {data.projects.map((project, index) => (
          <a
            key={`${project.title}-${index}`}
            className="grid min-h-[170px] grid-cols-[minmax(118px,172px)_1fr] gap-5 rounded-[20px] bg-[#eeeeee] p-4 text-[#111] transition hover:bg-[#e9e9e9]"
            href={project.url || "#"}
          >
            <ProjectImage title={project.title} url={project.imageUrl} />
            <div className="min-w-0 py-1">
              <h2 className="text-[18px] font-semibold leading-tight tracking-[0] sm:text-[20px]">{project.title}</h2>
              <p className="mt-8 text-[15px] leading-[1.18] tracking-[0] text-[#8a8a8a] sm:text-[18px]">{project.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function ContactSection({ data }: { data: PortfolioData }) {
  return (
    <section id="contact" className="mt-3 min-h-40 scroll-mt-24 rounded-[28px] bg-white p-6 text-[20px] leading-tight text-[#a4a4a4]">
      <div className="mt-16">
        <p>@{data.name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "portfolio"}</p>
        <a className="hover:text-[#111]" href={`mailto:${data.email}`}>
          {data.email}
        </a>
        <div className="mt-6 flex flex-wrap gap-2">
          {data.socials.map((social) => (
            <a key={social.label} className="rounded-full bg-[#eeeeee] px-4 py-2 text-[16px] font-semibold text-[#111]" href={social.url}>
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function StackSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-3 scroll-mt-24 rounded-[28px] bg-white p-5 sm:p-6">
      <h1 className="text-[22px] font-semibold leading-none tracking-[0]">{title}</h1>
      <div className="mt-5 grid gap-3">{children}</div>
    </section>
  );
}

function TextSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-3 scroll-mt-24 rounded-[28px] bg-white p-6">
      <h1 className="text-[22px] font-semibold leading-none tracking-[0]">{title}</h1>
      <p className="mt-14 text-[25px] font-medium leading-[1.1] tracking-[0] text-[#161616]">{children}</p>
    </section>
  );
}

function Avatar({ data }: { data: PortfolioData }) {
  if (data.showAvatar && data.avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="aspect-square w-full rounded-[12px] bg-[#dedede] object-cover grayscale" src={data.avatarUrl} alt={data.name} />
    );
  }

  return (
    <div className="grid aspect-square w-full place-items-center rounded-[12px] bg-[#dedede] text-6xl font-semibold text-[#888]">
      {data.name.charAt(0)}
    </div>
  );
}

function ProjectImage({ title, url }: { title: string; url?: string }) {
  if (url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="aspect-square w-full rounded-[14px] object-cover" src={url} alt={title} />
    );
  }

  return (
    <div className="grid aspect-square w-full place-items-center rounded-[14px] bg-white text-5xl font-semibold text-[#c8c8c8]">
      {title.charAt(0)}
    </div>
  );
}

function LogoStrip({ data }: { data: PortfolioData }) {
  const labels = [...data.socials.map((social) => social.label), ...data.skills].slice(0, 6);

  return (
    <div className="mt-3 flex min-h-20 items-center gap-8 overflow-hidden rounded-full bg-white px-6 py-3 text-[20px] font-extrabold leading-none tracking-[0] text-[#111] sm:text-[24px]">
      {labels.map((label) => (
        <span key={label} className="shrink-0">
          {label}
        </span>
      ))}
    </div>
  );
}

function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    const updateTime = () => setTime(formatter.format(new Date()));

    updateTime();
    const timer = window.setInterval(updateTime, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return <span className="hidden shrink-0 text-[18px] font-medium leading-none tabular-nums sm:block">{time}</span>;
}

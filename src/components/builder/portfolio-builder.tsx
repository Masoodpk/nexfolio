"use client";

import {
  ArrowLeft,
  Briefcase,
  ChartNoAxesCombined,
  Eye,
  GraduationCap,
  LayoutTemplate,
  Link as LinkIcon,
  Plus,
  Rocket,
  Save,
  Sparkles,
  Trash2,
  Upload,
  User
} from "lucide-react";
import Link from "next/link";
import type { ChangeEvent, ElementType, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { DRAFT_STORAGE_KEY, PREVIEW_STORAGE_KEY } from "@/lib/preview-storage";
import { samplePortfolio } from "@/lib/sample-portfolio";
import { cn } from "@/lib/utils";
import { getTemplate, templates } from "@/templates/template-registry";
import type { ExperienceItem, PortfolioData, ProjectItem, ServiceItem, SocialLink, TemplateId } from "@/types/portfolio";

type EditorTab = "profile" | "services" | "projects" | "experience" | "education" | "contact" | "design";

const editorTabs: { id: EditorTab; label: string; icon: ElementType }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "services", label: "Services", icon: ChartNoAxesCombined },
  { id: "projects", label: "Projects", icon: Briefcase },
  { id: "experience", label: "Experience", icon: Sparkles },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: LinkIcon },
  { id: "design", label: "Design", icon: LayoutTemplate }
];

const MAX_PROFILE_IMAGE_SIZE = 2 * 1024 * 1024;
const PROFILE_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const PROFILE_IMAGE_ACCEPT = PROFILE_IMAGE_TYPES.join(",");
const PROFILE_IMAGE_HELP = "PNG, JPG, or WebP. Max 2 MB.";
const MAX_PROJECT_IMAGE_SIZE = 3 * 1024 * 1024;
const PROJECT_IMAGE_HELP = "PNG, JPG, or WebP. Max 3 MB.";

type StoredPortfolioState = {
  templateId: TemplateId;
  data: PortfolioData;
  savedAt?: string;
};

function normalizeDraftData(data: PortfolioData): PortfolioData {
  return {
    ...samplePortfolio,
    ...data,
    socials: data.socials.map((social) => {
      if (social.label === "GitHub" && social.url === "https://github.com") {
        return { ...social, url: "https://github.com/your-username" };
      }

      if (social.label === "LinkedIn" && social.url === "https://linkedin.com") {
        return { ...social, url: "https://linkedin.com/in/your-username" };
      }

      return social;
    })
  };
}

export function PortfolioBuilder({ initialTemplate = "aura" }: { initialTemplate?: TemplateId }) {
  const [activeTab, setActiveTab] = useState<EditorTab>("profile");
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateId>(initialTemplate);
  const [portfolio, setPortfolio] = useState<PortfolioData>(samplePortfolio);
  const [profileImageError, setProfileImageError] = useState("");
  const [projectImageErrors, setProjectImageErrors] = useState<Record<number, string>>({});
  const [newSkill, setNewSkill] = useState("");
  const [draftStatus, setDraftStatus] = useState("");
  const Template = useMemo(() => getTemplate(selectedTemplate).component, [selectedTemplate]);

  useEffect(() => {
    const storedDraft = window.localStorage.getItem(DRAFT_STORAGE_KEY);

    if (!storedDraft) {
      return;
    }

    try {
      const draft = JSON.parse(storedDraft) as StoredPortfolioState;
      setSelectedTemplate(draft.templateId);
      setPortfolio(normalizeDraftData(draft.data));
      setDraftStatus("Draft loaded");
    } catch {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      setDraftStatus("Saved draft could not be loaded");
    }
  }, []);

  function updateField<K extends keyof PortfolioData>(key: K, value: PortfolioData[K]) {
    setDraftStatus("Unsaved changes");
    setPortfolio((current) => ({ ...current, [key]: value }));
  }

  function updateProject(index: number, value: ProjectItem) {
    updateField(
      "projects",
      portfolio.projects.map((project, projectIndex) => (projectIndex === index ? value : project))
    );
  }

  function updateService(index: number, value: ServiceItem) {
    updateField(
      "services",
      portfolio.services.map((service, serviceIndex) => (serviceIndex === index ? value : service))
    );
  }

  function updateExperience(index: number, value: ExperienceItem) {
    updateField(
      "experience",
      portfolio.experience.map((item, itemIndex) => (itemIndex === index ? value : item))
    );
  }

  function updateSocial(index: number, value: SocialLink) {
    updateField(
      "socials",
      portfolio.socials.map((social, socialIndex) => (socialIndex === index ? value : social))
    );
  }

  function updateStat(index: number, value: { label: string; value: string }) {
    updateField(
      "stats",
      portfolio.stats.map((stat, statIndex) => (statIndex === index ? value : stat))
    );
  }

  function addSkill() {
    const skill = newSkill.trim();

    if (!skill) {
      return;
    }

    updateField("skills", [...portfolio.skills, skill]);
    setNewSkill("");
  }

  function removeSkill(index: number) {
    updateField(
      "skills",
      portfolio.skills.filter((_, skillIndex) => skillIndex !== index)
    );
  }

  function handleProjectImageUpload(index: number, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!PROFILE_IMAGE_TYPES.includes(file.type)) {
      setProjectImageErrors((current) => ({ ...current, [index]: "Unsupported file type. Upload a PNG, JPG, or WebP image." }));
      event.target.value = "";
      return;
    }

    if (file.size > MAX_PROJECT_IMAGE_SIZE) {
      setProjectImageErrors((current) => ({ ...current, [index]: "Image is too large. Maximum project image size is 3 MB." }));
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const imageUrl = reader.result;
        setProjectImageErrors((current) => ({ ...current, [index]: "" }));
        updateProject(index, { ...portfolio.projects[index], imageUrl });
      }
    };
    reader.onerror = () => {
      setProjectImageErrors((current) => ({ ...current, [index]: "Could not read this image. Please try another file." }));
    };
    reader.readAsDataURL(file);
  }

  function removeProjectImage(index: number) {
    setProjectImageErrors((current) => ({ ...current, [index]: "" }));
    updateProject(index, { ...portfolio.projects[index], imageUrl: "" });
  }

  function handleProfileImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!PROFILE_IMAGE_TYPES.includes(file.type)) {
      setProfileImageError("Unsupported file type. Upload a PNG, JPG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_PROFILE_IMAGE_SIZE) {
      setProfileImageError("Image is too large. Maximum profile image size is 2 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const avatarUrl = reader.result;
        setProfileImageError("");
        setDraftStatus("Unsaved changes");
        setPortfolio((current) => ({ ...current, avatarUrl, showAvatar: true }));
      }
    };
    reader.onerror = () => {
      setProfileImageError("Could not read this image. Please try another file.");
    };
    reader.readAsDataURL(file);
  }

  function removeProfileImage() {
    setProfileImageError("");
    updateField("avatarUrl", "");
  }

  function createStoredState(): StoredPortfolioState {
    return {
      templateId: selectedTemplate,
      data: portfolio,
      savedAt: new Date().toISOString()
    };
  }

  function saveDraft() {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(createStoredState()));
      setDraftStatus("Draft saved");
    } catch {
      setDraftStatus("Draft could not be saved. Try a smaller profile image.");
    }
  }

  function savePreviewData() {
    window.localStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(createStoredState()));
  }

  const slug = portfolio.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "portfolio";

  return (
    <main className="min-h-screen">
      <header className="border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Link className="rounded border border-ink/15 bg-white p-2 text-ink" href="/dashboard">
              <ArrowLeft size={18} />
            </Link>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Editor</p>
              <h1 className="mt-1 text-2xl font-semibold text-ink">Build portfolio content</h1>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className="inline-flex items-center gap-2 rounded border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm"
              onClick={saveDraft}
              type="button"
            >
              <Save size={16} />
              Save draft
            </button>
            <Link
              className="inline-flex items-center gap-2 rounded border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm"
              href="/preview"
              onClick={savePreviewData}
            >
              <Eye size={16} />
              Preview page
            </Link>
            <button className="inline-flex items-center gap-2 rounded bg-ink px-4 py-2 text-sm font-semibold text-white shadow-sm">
              <Rocket size={16} />
              Publish
            </button>
            {draftStatus ? (
              <span className="inline-flex items-center rounded bg-white/70 px-3 py-2 text-sm font-semibold text-ink/60">
                {draftStatus}
              </span>
            ) : null}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-5 lg:grid-cols-[470px_1fr]">
        <aside className="min-w-0 space-y-5">
          <section className="rounded bg-white p-3 shadow-soft">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {editorTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded px-3 py-2 text-sm font-semibold transition",
                      activeTab === tab.id ? "bg-ink text-white" : "text-ink/65 hover:bg-paper"
                    )}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded bg-white p-5 shadow-soft">
            {activeTab === "profile" && (
              <div className="grid gap-4">
                <SectionTitle title="Profile content" />
                <TextInput label="Full name" value={portfolio.name} onChange={(value) => updateField("name", value)} />
                <TextArea label="Headline" value={portfolio.headline} onChange={(value) => updateField("headline", value)} rows={3} />
                <TextArea label="About" value={portfolio.about} onChange={(value) => updateField("about", value)} rows={5} />
                <TextArea label="Short intro for hero" value={portfolio.intro} onChange={(value) => updateField("intro", value)} rows={4} />
                <div className="grid gap-2">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-ink/70">Profile picture</span>
                    <label className="inline-flex items-center gap-2 text-sm font-semibold text-ink/65">
                      <input
                        checked={portfolio.showAvatar}
                        className="size-4 accent-ink"
                        type="checkbox"
                        onChange={(event) => updateField("showAvatar", event.target.checked)}
                      />
                      Show photo card
                    </label>
                  </div>
                  {portfolio.showAvatar ? (
                    <label className="flex cursor-pointer items-center justify-between gap-4 rounded border border-dashed border-ink/20 bg-paper/50 px-4 py-4 transition hover:border-clay">
                      <span>
                        <span className="block font-semibold text-ink">Upload image</span>
                        <span className="mt-1 block text-sm leading-6 text-ink/55">{PROFILE_IMAGE_HELP}</span>
                      </span>
                      <span className="grid size-11 shrink-0 place-items-center rounded bg-white text-ink shadow-sm">
                        <Upload size={18} />
                      </span>
                      <input className="sr-only" type="file" accept={PROFILE_IMAGE_ACCEPT} onChange={handleProfileImageUpload} />
                    </label>
                  ) : (
                    <p className="rounded bg-paper px-3 py-2 text-sm leading-6 text-ink/60">
                      The portfolio preview will hide the full profile photo card.
                    </p>
                  )}
                  {profileImageError ? <p className="rounded bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{profileImageError}</p> : null}
                  {portfolio.showAvatar && portfolio.avatarUrl ? (
                    <div className="flex items-center gap-3 rounded border border-ink/10 bg-white p-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="size-14 rounded object-cover" src={portfolio.avatarUrl} alt="Profile preview" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-ink">Profile preview ready</p>
                        <p className="text-xs leading-5 text-ink/50">This image is shown in the live portfolio preview.</p>
                      </div>
                      <button
                        className="grid size-9 shrink-0 place-items-center rounded border border-ink/15 text-ink/60 transition hover:border-clay hover:text-clay"
                        onClick={removeProfileImage}
                        type="button"
                        aria-label="Remove profile image"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ) : null}
                  <TextInput label="Profile image URL" value={portfolio.avatarUrl ?? ""} onChange={(value) => updateField("avatarUrl", value)} />
                </div>
                <TextInput label="Location" value={portfolio.location} onChange={(value) => updateField("location", value)} />
                <div className="grid gap-2">
                  <span className="text-sm font-semibold text-ink/70">Skills</span>
                  <div className="flex gap-2">
                    <input
                      className="min-w-0 flex-1 rounded border border-ink/15 bg-white px-3 py-3 outline-none focus:border-clay"
                      value={newSkill}
                      onChange={(event) => setNewSkill(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addSkill();
                        }
                      }}
                      placeholder="Add a skill, e.g. React"
                    />
                    <button className="rounded bg-ink px-4 py-3 text-sm font-semibold text-white" onClick={addSkill} type="button">
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {portfolio.skills.map((skill, index) => (
                      <span key={`${skill}-${index}`} className="inline-flex items-center gap-2 rounded bg-paper px-3 py-2 text-sm font-semibold text-ink">
                        {skill}
                        <button className="text-ink/45 hover:text-clay" onClick={() => removeSkill(index)} type="button" aria-label={`Remove ${skill}`}>
                          <Trash2 size={14} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 rounded border border-ink/10 bg-paper/50 p-4">
                  <SectionTitle title="Hero stats" />
                  {portfolio.stats.map((stat, index) => (
                    <div key={`${stat.label}-${index}`} className="grid gap-3 rounded bg-white p-3 md:grid-cols-[0.55fr_1fr]">
                      <TextInput label="Number" value={stat.value} onChange={(value) => updateStat(index, { ...stat, value })} />
                      <TextInput label="Text" value={stat.label} onChange={(value) => updateStat(index, { ...stat, label: value })} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "services" && (
              <div className="grid gap-4">
                <SectionTitle
                  title="Services"
                  action={
                    <button
                      className="inline-flex items-center gap-2 rounded bg-ink px-3 py-2 text-sm font-semibold text-white"
                      onClick={() =>
                        updateField("services", [
                          ...portfolio.services,
                          { title: "New service", description: "Describe the service, result, and value." }
                        ])
                      }
                    >
                      <Plus size={16} />
                      Add
                    </button>
                  }
                />
                {portfolio.services.map((service, index) => (
                  <EditableBlock
                    key={`${service.title}-${index}`}
                    title={`Service ${index + 1}`}
                    onDelete={() => updateField("services", portfolio.services.filter((_, serviceIndex) => serviceIndex !== index))}
                  >
                    <TextInput label="Title" value={service.title} onChange={(value) => updateService(index, { ...service, title: value })} />
                    <TextArea label="Description" value={service.description} onChange={(value) => updateService(index, { ...service, description: value })} rows={4} />
                  </EditableBlock>
                ))}
              </div>
            )}

            {activeTab === "projects" && (
              <div className="grid gap-4">
                <SectionTitle
                  title="Projects"
                  action={
                    <button
                      className="inline-flex items-center gap-2 rounded bg-ink px-3 py-2 text-sm font-semibold text-white"
                      onClick={() =>
                        updateField("projects", [
                          ...portfolio.projects,
                          { title: "New project", description: "Describe the problem, your role, and the result.", tags: ["Next.js"], imageUrl: "" }
                        ])
                      }
                    >
                      <Plus size={16} />
                      Add
                    </button>
                  }
                />
                {portfolio.projects.map((project, index) => (
                  <EditableBlock
                    key={`${project.title}-${index}`}
                    title={`Project ${index + 1}`}
                    onDelete={() => updateField("projects", portfolio.projects.filter((_, projectIndex) => projectIndex !== index))}
                  >
                    <TextInput label="Title" value={project.title} onChange={(value) => updateProject(index, { ...project, title: value })} />
                    <TextArea label="Description" value={project.description} onChange={(value) => updateProject(index, { ...project, description: value })} rows={4} />
                    <TextInput
                      label="Tags"
                      value={project.tags.join(", ")}
                      onChange={(value) =>
                        updateProject(index, {
                          ...project,
                          tags: value
                            .split(",")
                            .map((tag) => tag.trim())
                            .filter(Boolean)
                        })
                      }
                    />
                    <TextInput label="Project URL" value={project.url ?? ""} onChange={(value) => updateProject(index, { ...project, url: value })} />
                    <div className="grid gap-2">
                      <span className="text-sm font-semibold text-ink/70">Project image</span>
                      <label className="flex cursor-pointer items-center justify-between gap-4 rounded border border-dashed border-ink/20 bg-white px-4 py-4 transition hover:border-clay">
                        <span>
                          <span className="block font-semibold text-ink">Upload project image</span>
                          <span className="mt-1 block text-sm leading-6 text-ink/55">{PROJECT_IMAGE_HELP}</span>
                        </span>
                        <span className="grid size-11 shrink-0 place-items-center rounded bg-paper text-ink shadow-sm">
                          <Upload size={18} />
                        </span>
                        <input className="sr-only" type="file" accept={PROFILE_IMAGE_ACCEPT} onChange={(event) => handleProjectImageUpload(index, event)} />
                      </label>
                      {projectImageErrors[index] ? <p className="rounded bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{projectImageErrors[index]}</p> : null}
                      {project.imageUrl ? (
                        <div className="flex items-center gap-3 rounded border border-ink/10 bg-white p-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img className="size-16 rounded object-cover" src={project.imageUrl} alt={`${project.title} preview`} />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-ink">Project image ready</p>
                            <p className="text-xs leading-5 text-ink/50">This image appears in the recent works section.</p>
                          </div>
                          <button
                            className="grid size-9 shrink-0 place-items-center rounded border border-ink/15 text-ink/60 transition hover:border-clay hover:text-clay"
                            onClick={() => removeProjectImage(index)}
                            type="button"
                            aria-label="Remove project image"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ) : null}
                    </div>
                    <TextInput label="Project image URL" value={project.imageUrl ?? ""} onChange={(value) => updateProject(index, { ...project, imageUrl: value })} />
                  </EditableBlock>
                ))}
              </div>
            )}

            {activeTab === "experience" && (
              <div className="grid gap-4">
                <SectionTitle
                  title="Experience"
                  action={
                    <button
                      className="inline-flex items-center gap-2 rounded bg-ink px-3 py-2 text-sm font-semibold text-white"
                      onClick={() =>
                        updateField("experience", [
                          ...portfolio.experience,
                          { role: "Role title", company: "Company", period: "2026 - Present", summary: "Summarize your work and impact." }
                        ])
                      }
                    >
                      <Plus size={16} />
                      Add
                    </button>
                  }
                />
                {portfolio.experience.map((item, index) => (
                  <EditableBlock
                    key={`${item.role}-${index}`}
                    title={`Experience ${index + 1}`}
                    onDelete={() => updateField("experience", portfolio.experience.filter((_, itemIndex) => itemIndex !== index))}
                  >
                    <div className="grid gap-4 md:grid-cols-2">
                      <TextInput label="Role" value={item.role} onChange={(value) => updateExperience(index, { ...item, role: value })} />
                      <TextInput label="Company" value={item.company} onChange={(value) => updateExperience(index, { ...item, company: value })} />
                    </div>
                    <TextInput label="Period" value={item.period} onChange={(value) => updateExperience(index, { ...item, period: value })} />
                    <TextArea label="Summary" value={item.summary} onChange={(value) => updateExperience(index, { ...item, summary: value })} rows={4} />
                  </EditableBlock>
                ))}
              </div>
            )}

            {activeTab === "education" && (
              <div className="grid gap-4">
                <SectionTitle title="Education" />
                <TextArea label="Education details" value={portfolio.education} onChange={(value) => updateField("education", value)} rows={5} />
              </div>
            )}

            {activeTab === "contact" && (
              <div className="grid gap-4">
                <SectionTitle
                  title="Contact and socials"
                  action={
                    <button
                      className="inline-flex items-center gap-2 rounded bg-ink px-3 py-2 text-sm font-semibold text-white"
                      onClick={() => updateField("socials", [...portfolio.socials, { label: "Website", url: "https://" }])}
                    >
                      <Plus size={16} />
                      Add
                    </button>
                  }
                />
                <TextInput label="Email" value={portfolio.email} onChange={(value) => updateField("email", value)} />
                {portfolio.socials.map((social, index) => (
                  <EditableBlock
                    key={`${social.label}-${index}`}
                    title={`Social ${index + 1}`}
                    onDelete={() => updateField("socials", portfolio.socials.filter((_, socialIndex) => socialIndex !== index))}
                  >
                    <div className="grid gap-4 md:grid-cols-2">
                      <TextInput label="Label" value={social.label} onChange={(value) => updateSocial(index, { ...social, label: value })} />
                      <TextInput label="URL" value={social.url} onChange={(value) => updateSocial(index, { ...social, url: value })} />
                    </div>
                  </EditableBlock>
                ))}
              </div>
            )}

            {activeTab === "design" && (
              <div className="grid gap-4">
                <SectionTitle title="Template and theme" />
                <div className="grid gap-3">
                  {templates.map((template) => (
                    <button
                      key={template.id}
                      className={cn(
                        "rounded border p-4 text-left transition",
                        selectedTemplate === template.id ? "border-clay bg-clay/10" : "border-ink/10 bg-white hover:border-ink/25"
                      )}
                      onClick={() => {
                        setDraftStatus("Unsaved changes");
                        setSelectedTemplate(template.id);
                      }}
                    >
                      <span className="block font-semibold">{template.name}</span>
                      <span className="mt-1 block text-sm leading-6 text-ink/60">{template.description}</span>
                    </button>
                  ))}
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-ink/70">Accent color</span>
                    <input
                      className="h-11 rounded border border-ink/15 px-2"
                      type="color"
                      value={portfolio.theme.accent}
                      onChange={(event) => updateField("theme", { ...portfolio.theme, accent: event.target.value })}
                    />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-ink/70">Font style</span>
                    <select
                      className="rounded border border-ink/15 px-3 py-3 outline-none focus:border-clay"
                      value={portfolio.theme.font}
                      onChange={(event) => updateField("theme", { ...portfolio.theme, font: event.target.value as "sans" | "serif" })}
                    >
                      <option value="sans">Sans</option>
                      <option value="serif">Serif</option>
                    </select>
                  </label>
                </div>
              </div>
            )}
          </section>
        </aside>

        <section className="min-w-0">
          <div className="sticky top-4 overflow-hidden rounded bg-white shadow-soft">
            <div className="flex items-center justify-between border-b border-ink/10 px-4 py-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-ink/70">
                <Eye size={16} />
                Live preview
              </div>
              <span className="text-sm text-ink/45">/{slug}</span>
            </div>
            <div className="max-h-[calc(100vh-140px)] overflow-auto bg-white">
              <Template data={portfolio} />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function SectionTitle({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      {action}
    </div>
  );
}

function EditableBlock({ title, children, onDelete }: { title: string; children: ReactNode; onDelete: () => void }) {
  return (
    <div className="grid gap-4 rounded border border-ink/10 bg-paper/50 p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold text-ink">{title}</h3>
        <button className="rounded border border-ink/15 bg-white p-2 text-ink/60 hover:text-clay" onClick={onDelete}>
          <Trash2 size={16} />
        </button>
      </div>
      {children}
    </div>
  );
}

function TextInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-ink/70">{label}</span>
      <input
        className="rounded border border-ink/15 bg-white px-3 py-3 outline-none focus:border-clay"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows = 4
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-ink/70">{label}</span>
      <textarea
        className="rounded border border-ink/15 bg-white px-3 py-3 outline-none focus:border-clay"
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

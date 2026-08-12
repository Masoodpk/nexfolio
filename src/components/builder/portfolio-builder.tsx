"use client";

import {
  ArrowLeft,
  Eye,
  GripVertical,
  Plus,
  Rocket,
  Save,
  Trash2,
  Upload,
  User,
  Monitor,
  Smartphone,
  ChevronUp,
  ChevronDown
} from "lucide-react";
import Link from "next/link";
import type { ChangeEvent, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { DRAFT_STORAGE_KEY, PREVIEW_STORAGE_KEY } from "@/lib/preview-storage";
import { samplePortfolio } from "@/lib/sample-portfolio";
import { cn } from "@/lib/utils";
import { getTemplate, templates } from "@/templates/template-registry";
import type { PortfolioData, SectionId, TemplateId } from "@/types/portfolio";

const MAX_PROFILE_IMAGE_SIZE = 2 * 1024 * 1024;
const PROFILE_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const PROFILE_IMAGE_ACCEPT = PROFILE_IMAGE_TYPES.join(",");
const PROFILE_IMAGE_HELP = "PNG, JPG, or WebP. Max 2 MB.";
const MAX_PROJECT_IMAGE_SIZE = 3 * 1024 * 1024;
const PROJECT_IMAGE_HELP = "PNG, JPG, or WebP. Max 3 MB.";

type StoredPortfolioState = {
  templateId: TemplateId | "aura" | "tabbed-card";
  data: PortfolioData;
  savedAt?: string;
};

type SelectedItem = { type: "section"; id: SectionId; index: number };

// Map section IDs to their display names and icons
const SECTION_INFO: Record<SectionId, { name: string; icon: string }> = {
  "profile": { name: "Profile", icon: "Profile" },
  "about": { name: "About", icon: "About" },
  "skills": { name: "Skills", icon: "Skills" },
  "projects": { name: "Projects", icon: "Projects" },
  "experience": { name: "Experience", icon: "Experience" },
  "education": { name: "Education", icon: "Education" },
  "services": { name: "Services", icon: "Services" },
  "contact": { name: "Contact", icon: "Contact" }
};

function normalizeDraftData(data: PortfolioData): PortfolioData {
  return {
    ...samplePortfolio,
    ...data,
    sections: data.sections || samplePortfolio.sections,
    projects: data.projects || samplePortfolio.projects,
    experience: data.experience || samplePortfolio.experience,
    services: data.services || samplePortfolio.services,
    socials: data.socials || samplePortfolio.socials,
    stats: data.stats || samplePortfolio.stats,
    theme: data.theme || samplePortfolio.theme
  };
}

function normalizeTemplateId(templateId: StoredPortfolioState["templateId"]): TemplateId {
  if (templateId === "aura") {
    return "minimalist-1";
  }

  if (templateId === "tabbed-card") {
    return "simple-profile";
  }

  return templateId;
}

export function PortfolioBuilder({
  initialTemplate = "minimalist-1",
  preferInitialTemplate = false
}: {
  initialTemplate?: TemplateId;
  preferInitialTemplate?: boolean;
}) {
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateId>(initialTemplate);
  const [portfolio, setPortfolio] = useState<PortfolioData>(samplePortfolio);
  const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);
  const [profileImageError, setProfileImageError] = useState("");
  const [projectImageErrors, setProjectImageErrors] = useState<Record<number, string>>({});
  const [newSkill, setNewSkill] = useState("");
  const [draftStatus, setDraftStatus] = useState("");
  const [isMobilePreview, setIsMobilePreview] = useState(false);
  const Template = useMemo(() => getTemplate(selectedTemplate).component, [selectedTemplate]);

  useEffect(() => {
    const storedDraft = window.localStorage.getItem(DRAFT_STORAGE_KEY);

    if (!storedDraft) {
      return;
    }

    try {
      const draft = JSON.parse(storedDraft) as StoredPortfolioState;
      setSelectedTemplate(preferInitialTemplate ? initialTemplate : normalizeTemplateId(draft.templateId));
      setPortfolio(normalizeDraftData(draft.data));
      setDraftStatus(preferInitialTemplate ? "Draft content loaded" : "Draft loaded");
    } catch {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      setDraftStatus("Saved draft could not be loaded");
    }
  }, [initialTemplate, preferInitialTemplate]);

  function updateField<K extends keyof PortfolioData>(key: K, value: PortfolioData[K]) {
    setDraftStatus("Unsaved changes");
    setPortfolio((current) => ({ ...current, [key]: value }));
  }

  function moveSection(fromIndex: number, toIndex: number) {
    if (fromIndex === toIndex) {
      return;
    }

    const nextSections = [...portfolio.sections];
    const [moved] = nextSections.splice(fromIndex, 1);
    nextSections.splice(toIndex, 0, moved);
    updateField("sections", nextSections);
  }

  function moveSectionUp(index: number) {
    if (index > 0) {
      moveSection(index, index - 1);
    }
  }

  function moveSectionDown(index: number) {
    if (index < portfolio.sections.length - 1) {
      moveSection(index, index + 1);
    }
  }

  function toggleSection(id: SectionId) {
    updateField(
      "sections",
      portfolio.sections.map((section) =>
        section.id === id ? { ...section, visible: !section.visible } : section
      )
    );
  }

  function resetSections() {
    updateField("sections", samplePortfolio.sections);
  }

  function updateProject(index: number, value: any) {
    updateField(
      "projects",
      portfolio.projects.map((project, projectIndex) => projectIndex === index ? value : project)
    );
  }

  function updateService(index: number, value: any) {
    updateField(
      "services",
      portfolio.services.map((service, serviceIndex) => serviceIndex === index ? value : service)
    );
  }

  function updateExperience(index: number, value: any) {
    updateField(
      "experience",
      portfolio.experience.map((item, itemIndex) => itemIndex === index ? value : item)
    );
  }

  function updateSocial(index: number, value: any) {
    updateField(
      "socials",
      portfolio.socials.map((social, socialIndex) => (socialIndex === index ? value : social))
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
    const state = createStoredState();
    const serializedState = JSON.stringify(state);

    try {
      window.localStorage.setItem(PREVIEW_STORAGE_KEY, serializedState);
      window.localStorage.setItem(DRAFT_STORAGE_KEY, serializedState);
    } catch {
      setDraftStatus("Preview could not be saved. Try a smaller profile image.");
    }
  }

  const slug = portfolio.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "portfolio";

  // Render right panel based on selected item
  const renderRightPanel = () => {
    if (!selectedItem) {
      return (
        <div className="flex flex-col items-center justify-center h-auto text-center p-8 text-smoke-gray">
          <User size={48} className="mb-4 opacity-50" />
          <p className="font-medium">Select a section to edit</p>
          <p className="text-sm mt-2">Choose from the sections panel on the left</p>
        </div>
      );
    }

    const sectionId = selectedItem.id;
    const section = portfolio.sections.find((s) => s.id === sectionId);
    if (!section) return null;

    return (
      <div className="grid gap-6 p-6 overflow-auto h-auto">
        <SectionTitle
          title={SECTION_INFO[sectionId].name}
          action={
            <button
              className="inline-flex items-center gap-2 rounded-lg border border-ash-gray bg-canvas-white px-3 py-2 text-sm font-medium text-midnight-charcoal hover:bg-hint-of-sky transition-colors"
              onClick={() => toggleSection(sectionId)}
              type="button"
            >
              <Eye size={16} />
              {section.visible ? "Hide" : "Show"}
            </button>
          }
        />
        <div className="space-y-6">
          {sectionId === "profile" && (
            <div className="grid gap-4">
              <TextInput label="Full name" value={portfolio.name} onChange={(value) => updateField("name", value)} />
              <TextArea label="Headline" value={portfolio.headline} onChange={(value) => updateField("headline", value)} rows={3} />
              <TextArea label="About" value={portfolio.about} onChange={(value) => updateField("about", value)} rows={5} />
              <TextArea label="Short intro for hero" value={portfolio.intro} onChange={(value) => updateField("intro", value)} rows={4} />
              <div className="grid gap-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-semibold text-smoke-gray">Profile picture</span>
                  <label className="inline-flex items-center gap-2 text-sm font-medium text-smoke-gray">
                    <input
                      checked={portfolio.showAvatar}
                      className="size-4 accent-deep-violet"
                      type="checkbox"
                      onChange={(event) => updateField("showAvatar", event.target.checked)}
                    />
                    Show photo card
                  </label>
                </div>
                {portfolio.showAvatar ? (
                  <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-dashed border-ash-gray bg-canvas-white px-4 py-4 transition hover:border-deep-violet">
                    <span>
                      <span className="block font-semibold text-midnight-charcoal">Upload image</span>
                      <span className="mt-1 block text-sm leading-6 text-smoke-gray">{PROFILE_IMAGE_HELP}</span>
                    </span>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-canvas-white text-midnight-charcoal shadow-sm">
                      <Upload size={18} />
                    </span>
                    <input className="sr-only" type="file" accept={PROFILE_IMAGE_ACCEPT} onChange={handleProfileImageUpload} />
                  </label>
                ) : (
                  <p className="rounded-lg bg-hint-of-sky px-3 py-2 text-sm leading-6 text-smoke-gray">
                    The portfolio preview will hide the full profile photo card.
                  </p>
                )}
                {profileImageError ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{profileImageError}</p> : null}
                {portfolio.showAvatar && portfolio.avatarUrl ? (
                  <div className="flex items-center gap-3 rounded-xl border border-ash-gray bg-canvas-white p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="size-14 rounded-lg object-cover" src={portfolio.avatarUrl} alt="Profile preview" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-midnight-charcoal">Profile preview ready</p>
                      <p className="text-xs leading-5 text-smoke-gray">This image is shown in the live portfolio preview.</p>
                    </div>
                    <button
                      className="grid size-9 shrink-0 place-items-center rounded-lg border border-ash-gray text-smoke-gray transition hover:border-deep-violet hover:text-deep-violet"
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
                <span className="text-sm font-semibold text-smoke-gray">Skills</span>
                <div className="flex gap-2">
                  <input
                    className="min-w-0 flex-1 rounded-lg border border-ash-gray bg-canvas-white px-4 py-3 text-midnight-charcoal outline-none placeholder:text-smoke-gray focus:border-deep-violet transition-colors"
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
                  <button className="rounded-lg bg-dark-onyx text-canvas-white px-4 py-3 text-sm font-medium" onClick={addSkill} type="button">
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {portfolio.skills.map((skill, index) => (
                    <span key={`${skill}-${index}`} className="inline-flex items-center gap-2 rounded-full bg-hint-of-sky px-3 py-2 text-sm font-medium text-midnight-charcoal">
                      {skill}
                      <button className="text-smoke-gray hover:text-deep-violet" onClick={() => removeSkill(index)} type="button" aria-label={`Remove ${skill}`}>
                        <Trash2 size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
          {sectionId === "about" && (
            <div className="grid gap-4">
              <TextArea label="About" value={portfolio.about} onChange={(value) => updateField("about", value)} rows={5} />
              <TextArea label="Short intro" value={portfolio.intro} onChange={(value) => updateField("intro", value)} rows={4} />
            </div>
          )}
          {sectionId === "skills" && (
            <div className="grid gap-4">
              <div className="grid gap-2">
                <span className="text-sm font-semibold text-smoke-gray">Skills</span>
                <div className="flex gap-2">
                  <input
                    className="min-w-0 flex-1 rounded-lg border border-ash-gray bg-canvas-white px-4 py-3 text-midnight-charcoal outline-none placeholder:text-smoke-gray focus:border-deep-violet transition-colors"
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
                  <button className="rounded-lg bg-dark-onyx text-canvas-white px-4 py-3 text-sm font-medium" onClick={addSkill} type="button">
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {portfolio.skills.map((skill, index) => (
                    <span key={`${skill}-${index}`} className="inline-flex items-center gap-2 rounded-full bg-hint-of-sky px-3 py-2 text-sm font-medium text-midnight-charcoal">
                      {skill}
                      <button className="text-smoke-gray hover:text-deep-violet" onClick={() => removeSkill(index)} type="button" aria-label={`Remove ${skill}`}>
                        <Trash2 size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
          {sectionId === "projects" && (
            <div className="grid gap-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-smoke-gray">Projects</span>
                <button
                  className="inline-flex items-center gap-2 rounded-lg bg-dark-onyx text-canvas-white px-3 py-2 text-sm font-medium"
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
              </div>
              <div className="grid gap-3">
                {portfolio.projects.map((project, index) => (
                  <div key={index} className="rounded-xl bg-hint-of-sky p-4">
                    <div className="flex items-center justify-between mb-2">
                      <TextInput label="Title" value={project.title} onChange={(value) => updateProject(index, { ...project, title: value })} />
                      <button
                        className="grid size-9 shrink-0 place-items-center rounded-lg border border-ash-gray text-smoke-gray hover:text-deep-violet"
                        onClick={() => updateField("projects", portfolio.projects.filter((_, i) => i !== index))}
                        type="button"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <TextArea label="Description" value={project.description} onChange={(value) => updateProject(index, { ...project, description: value })} rows={3} />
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
                      <span className="text-sm font-semibold text-smoke-gray">Project image</span>
                      <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-dashed border-ash-gray bg-canvas-white px-4 py-4 transition hover:border-deep-violet">
                        <span>
                          <span className="block font-semibold text-midnight-charcoal">Upload project image</span>
                          <span className="mt-1 block text-sm leading-6 text-smoke-gray">{PROJECT_IMAGE_HELP}</span>
                        </span>
                        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-canvas-white text-midnight-charcoal shadow-sm">
                          <Upload size={18} />
                        </span>
                        <input className="sr-only" type="file" accept={PROFILE_IMAGE_ACCEPT} onChange={(event) => handleProjectImageUpload(index, event)} />
                      </label>
                      {projectImageErrors[index] ? (
                        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{projectImageErrors[index]}</p>
                      ) : null}
                      {project.imageUrl ? (
                        <div className="flex items-center gap-3 rounded-xl border border-ash-gray bg-canvas-white p-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img className="size-16 rounded-lg object-cover" src={project.imageUrl} alt={`${project.title} preview`} />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-midnight-charcoal">Project image ready</p>
                            <p className="text-xs leading-5 text-smoke-gray">This image appears in the recent works section.</p>
                          </div>
                          <button
                            className="grid size-9 shrink-0 place-items-center rounded-lg border border-ash-gray text-smoke-gray transition hover:border-deep-violet hover:text-deep-violet"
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
                  </div>
                ))}
              </div>
            </div>
          )}
          {sectionId === "experience" && (
            <div className="grid gap-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-smoke-gray">Experience</span>
                <button
                  className="inline-flex items-center gap-2 rounded-lg bg-dark-onyx text-canvas-white px-3 py-2 text-sm font-medium"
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
              </div>
              <div className="grid gap-3">
                {portfolio.experience.map((item, index) => (
                  <div key={index} className="rounded-xl bg-hint-of-sky p-4">
                    <div className="flex items-center justify-between mb-2">
                      <TextInput label="Role" value={item.role} onChange={(value) => updateExperience(index, { ...item, role: value })} />
                      <button
                        className="grid size-9 shrink-0 place-items-center rounded-lg border border-ash-gray text-smoke-gray hover:text-deep-violet"
                        onClick={() => updateField("experience", portfolio.experience.filter((_, i) => i !== index))}
                        type="button"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <TextInput label="Company" value={item.company} onChange={(value) => updateExperience(index, { ...item, company: value })} />
                    <TextInput label="Period" value={item.period} onChange={(value) => updateExperience(index, { ...item, period: value })} />
                    <TextArea label="Summary" value={item.summary} onChange={(value) => updateExperience(index, { ...item, summary: value })} rows={3} />
                  </div>
                ))}
              </div>
            </div>
          )}
          {sectionId === "education" && (
            <div className="grid gap-4">
              <TextArea label="Education details" value={portfolio.education} onChange={(value) => updateField("education", value)} rows={5} />
            </div>
          )}
          {sectionId === "services" && (
            <div className="grid gap-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-smoke-gray">Services</span>
                <button
                  className="inline-flex items-center gap-2 rounded-lg bg-dark-onyx text-canvas-white px-3 py-2 text-sm font-medium"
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
              </div>
              <div className="grid gap-3">
                {portfolio.services.map((service, index) => (
                  <div key={index} className="rounded-xl bg-hint-of-sky p-4">
                    <div className="flex items-center justify-between mb-2">
                      <TextInput label="Title" value={service.title} onChange={(value) => updateService(index, { ...service, title: value })} />
                      <button
                        className="grid size-9 shrink-0 place-items-center rounded-lg border border-ash-gray text-smoke-gray hover:text-deep-violet"
                        onClick={() => updateField("services", portfolio.services.filter((_, i) => i !== index))}
                        type="button"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <TextArea label="Description" value={service.description} onChange={(value) => updateService(index, { ...service, description: value })} rows={4} />
                  </div>
                ))}
              </div>
            </div>
          )}
          {sectionId === "contact" && (
            <div className="grid gap-4">
              <TextInput label="Email" value={portfolio.email} onChange={(value) => updateField("email", value)} />
              <div className="grid gap-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-smoke-gray">Social Links</span>
                  <button
                    className="inline-flex items-center gap-2 rounded-lg bg-dark-onyx text-canvas-white px-3 py-2 text-sm font-medium"
                    onClick={() => updateField("socials", [...portfolio.socials, { label: "Website", url: "https://" }])}
                  >
                    <Plus size={16} />
                    Add
                  </button>
                </div>
                <div className="grid gap-3">
                  {portfolio.socials.map((social, index) => (
                    <div key={index} className="rounded-xl bg-hint-of-sky p-4">
                      <div className="flex items-center justify-between mb-2">
                        <TextInput label="Label" value={social.label} onChange={(value) => updateSocial(index, { ...social, label: value })} />
                        <button
                          className="grid size-9 shrink-0 place-items-center rounded-lg border border-ash-gray text-smoke-gray hover:text-deep-violet"
                          onClick={() => updateField("socials", portfolio.socials.filter((_, i) => i !== index))}
                          type="button"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <TextInput label="URL" value={social.url} onChange={(value) => updateSocial(index, { ...social, url: value })} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <main className="h-screen bg-canvas-white text-midnight-charcoal font-inter flex flex-col overflow-hidden">
      <header className="z-20 border-b border-ash-gray bg-canvas-white flex-shrink-0">
        <div className="mx-auto flex max-w-full flex-col gap-4 px-5 py-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Link className="rounded-lg border border-ash-gray bg-canvas-white p-2 text-midnight-charcoal hover:bg-hint-of-sky transition-colors" href="/dashboard">
              <ArrowLeft size={18} />
            </Link>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-smoke-gray">Editor</p>
              <h1 className="mt-1 text-3xl leading-none font-plus-jakarta-sans font-bold tracking-[-0.91px] text-deep-space-charcoal">Build portfolio content</h1>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <button
              className="inline-flex items-center gap-2 rounded-lg border border-ash-gray bg-canvas-white px-4 py-2 text-sm font-medium text-midnight-charcoal hover:bg-hint-of-sky transition-colors"
              onClick={() => setIsMobilePreview(!isMobilePreview)}
              type="button"
            >
              {isMobilePreview ? <Monitor size={16} /> : <Smartphone size={16} />}
              {isMobilePreview ? "Web" : "Mobile"}
            </button>
            <button
              className="inline-flex items-center gap-2 rounded-lg border border-ash-gray bg-canvas-white px-4 py-2 text-sm font-medium text-midnight-charcoal hover:bg-hint-of-sky transition-colors"
              onClick={saveDraft}
              type="button"
            >
              <Save size={16} />
              Save draft
            </button>
            <Link
              className="inline-flex items-center gap-2 rounded-lg border border-ash-gray bg-canvas-white px-4 py-2 text-sm font-medium text-midnight-charcoal hover:bg-hint-of-sky transition-colors"
              href="/preview"
              onClick={savePreviewData}
            >
              <Eye size={16} />
              Preview page
            </Link>
            <button className="inline-flex items-center gap-2 rounded-lg bg-dark-onyx text-canvas-white px-4 py-2 text-sm font-medium shadow-sm hover:opacity-90 transition-opacity">
              <Rocket size={16} />
              Publish
            </button>
            {draftStatus ? (
              <span className="inline-flex items-center rounded-lg bg-hint-of-sky px-3 py-2 text-sm font-medium text-smoke-gray">
                {draftStatus}
              </span>
            ) : null}
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Sections */}
        <aside className="w-80 border-r border-ash-gray bg-canvas-white flex flex-col flex-shrink-0 overflow-y-auto overscroll-contain">
          <div className="flex-1 p-4 space-y-3">
            {/* Sections List */}
            <div className="grid gap-1">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-smoke-gray">
                  <GripVertical size={14} />
                  Sections
                </div>
                <button
                  onClick={resetSections}
                  className="text-xs text-smoke-gray hover:text-midnight-charcoal"
                >
                  Reset
                </button>
              </div>
              {portfolio.sections.map((section, index) => (
                <div
                  key={section.id}
                  draggable
                  onDragStart={(event) => {
                    event.dataTransfer.effectAllowed = "move";
                    event.dataTransfer.setData("text/plain", JSON.stringify({ fromIndex: index }));
                  }}
                  onDragOver={(event) => {
                    event.preventDefault();
                    event.dataTransfer.dropEffect = "move";
                  }}
                  onDrop={(event) => {
                    event.preventDefault();
                    const data = JSON.parse(event.dataTransfer.getData("text/plain"));
                    if (data.fromIndex !== undefined) {
                      moveSection(data.fromIndex, index);
                    }
                  }}
                  className="group"
                >
                  <button
                    onClick={() => setSelectedItem({ type: "section", id: section.id, index })}
                    className={cn(
                      "w-full text-left px-4 py-2 rounded-lg border transition-colors flex items-center justify-between text-sm",
                      selectedItem?.type === "section" && selectedItem.id === section.id
                        ? "border-deep-violet bg-deep-violet/10"
                        : "border-transparent hover:bg-hint-of-sky"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <GripVertical size={14} className="cursor-grab" />
                      {SECTION_INFO[section.id]?.name || section.label}
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          moveSectionUp(index);
                        }}
                        className="p-1 hover:text-deep-violet"
                      >
                        <ChevronUp size={14} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          moveSectionDown(index);
                        }}
                        className="p-1 hover:text-deep-violet"
                      >
                        <ChevronDown size={14} />
                      </button>
                    </div>
                    {!section.visible && <span className="text-xs text-smoke-gray opacity-60">Hidden</span>}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Center - Preview */}
        <section className="flex-1 bg-hint-of-sky p-6 overflow-y-auto flex items-start justify-center">
          <div className={cn(
            "bg-canvas-white rounded-xl border border-ash-gray shadow-subtle overflow-hidden transition-all",
            isMobilePreview ? "w-[375px]" : "w-full max-w-4xl"
          )}>
            <div className="flex items-center justify-between border-b border-ash-gray px-4 py-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-smoke-gray">
                <Eye size={16} />
                Live preview
              </div>
              <span className="text-sm text-smoke-gray">/{slug}</span>
            </div>
            <div>
              <Template data={portfolio} />
            </div>
          </div>
        </section>

        {/* Right Panel - Editor */}
        <aside className="w-96 border-l border-ash-gray bg-canvas-white flex flex-col flex-shrink-0 overflow-y-auto overscroll-contain">
          <div className="flex-1">{renderRightPanel()}</div>
        </aside>
      </div>
    </main>
  );
}

function SectionTitle({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-lg font-semibold text-deep-space-charcoal font-plus-jakarta-sans">{title}</h2>
      {action}
    </div>
  );
}

function TextInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-smoke-gray">{label}</span>
      <input
        className="rounded-lg border border-ash-gray bg-canvas-white px-4 py-3 text-midnight-charcoal outline-none placeholder:text-smoke-gray focus:border-deep-violet transition-colors"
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
      <span className="text-sm font-medium text-smoke-gray">{label}</span>
      <textarea
        className="rounded-lg border border-ash-gray bg-canvas-white px-4 py-3 text-midnight-charcoal outline-none placeholder:text-smoke-gray focus:border-deep-violet transition-colors"
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

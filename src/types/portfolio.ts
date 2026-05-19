export type TemplateId = "aura";

export type SocialLink = {
  label: string;
  url: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  url?: string;
};

export type ServiceItem = {
  title: string;
  description: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  summary: string;
};

export type PortfolioData = {
  name: string;
  headline: string;
  intro: string;
  location: string;
  email: string;
  avatarUrl?: string;
  showAvatar: boolean;
  about: string;
  stats: {
    label: string;
    value: string;
  }[];
  services: ServiceItem[];
  skills: string[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: string;
  socials: SocialLink[];
  theme: {
    accent: string;
    font: "sans" | "serif";
  };
};

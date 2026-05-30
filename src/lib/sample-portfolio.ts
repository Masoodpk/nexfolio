import type { PortfolioData } from "@/types/portfolio";

export const samplePortfolio: PortfolioData = {
  name: "Masood P K",
  headline: "Web Developer + UI Designer",
  intro:
    "I turn product ideas into fast, polished websites with clear interfaces, responsive layouts, and a strong visual identity.",
  location: "Kerala, India",
  email: "hello@nexfolio.app",
  avatarUrl: "",
  showAvatar: true,
  about:
    "I build portfolio sites, dashboards, landing pages, and web apps using React, Next.js, TypeScript, Tailwind, and Supabase.",
  stats: [
    { value: "14+", label: "Projects completed" },
    { value: "50+", label: "Reusable components" },
    { value: "1.5K", label: "Hours shipped" },
    { value: "3+", label: "Years learning" }
  ],
  services: [
    {
      title: "Portfolio Design",
      description: "Modern portfolio pages with strong hero sections, project storytelling, and clean contact flows."
    },
    {
      title: "Frontend Development",
      description: "Responsive interfaces built with Next.js, React, TypeScript, Tailwind, and reusable components."
    },
    {
      title: "Web App UI",
      description: "Dashboards, editors, auth screens, and product flows that feel smooth and easy to use."
    },
    {
      title: "Landing Pages",
      description: "Conversion-focused pages for products, creators, services, and early-stage startup ideas."
    }
  ],
  skills: ["React", "Next.js", "TypeScript", "Tailwind", "Supabase", "UI Design"],
  projects: [
    {
      title: "Nexfolio Builder",
      description:
        "A no-code portfolio editor with live preview, reusable sections, template selection, and publishing flow.",
      tags: ["Next.js", "Supabase", "Product"],
      imageUrl: ""
    },
    {
      title: "Creator Landing System",
      description:
        "A responsive page builder for creators to publish work, links, case studies, and contact flows.",
      tags: ["UX", "Templates", "SEO"],
      imageUrl: ""
    },
    {
      title: "Design System Starter",
      description:
        "Reusable UI patterns for forms, cards, buttons, navigation, and dashboard screens.",
      tags: ["UI", "Components", "Design"],
      imageUrl: ""
    },
    {
      title: "SaaS Dashboard Concept",
      description:
        "A clean dashboard concept for tracking users, subscriptions, analytics, and product activity.",
      tags: ["Dashboard", "Charts", "SaaS"],
      imageUrl: ""
    }
  ],
  experience: [
    {
      role: "Frontend Developer",
      company: "Independent",
      period: "2024 - 2026",
      summary:
        "Designed and shipped web apps, dashboards, and polished marketing surfaces for early-stage products."
    },
    {
      role: "UI Developer",
      company: "Freelance Projects",
      period: "2023 - 2024",
      summary:
        "Built responsive landing pages, portfolio websites, and frontend components for client-style projects."
    }
  ],
  education: "BCA / Web development, UI design, and product engineering practice",
  socials: [
    { label: "GitHub", url: "https://github.com/your-username" },
    { label: "LinkedIn", url: "https://linkedin.com/in/your-username" }
  ],
  sections: [
    { id: "profile", label: "Profile", visible: true },
    { id: "projects", label: "Projects", visible: true },
    { id: "services", label: "Services", visible: true },
    { id: "skills", label: "Toolbox", visible: true },
    { id: "about", label: "About me", visible: true },
    { id: "experience", label: "Works/Experience", visible: true },
    { id: "education", label: "Education", visible: true },
    { id: "contact", label: "Contact", visible: true }
  ],
  theme: {
    accent: "#d77b57",
    font: "sans"
  }
};

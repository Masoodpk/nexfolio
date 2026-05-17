import type { PortfolioData, TemplateId } from "@/types/portfolio";
import { AuraTemplate } from "./templates/aura-template";

export type PortfolioTemplate = {
  id: TemplateId;
  name: string;
  description: string;
  component: (props: { data: PortfolioData }) => React.ReactNode;
};

export const templates: PortfolioTemplate[] = [
  {
    id: "aura",
    name: "Aura",
    description: "Dark modern developer portfolio with hero, services, project gallery, skills, and contact sections.",
    component: AuraTemplate
  }
];

export function getTemplate(id: TemplateId) {
  return templates.find((template) => template.id === id) ?? templates[0];
}

import type { PortfolioData, TemplateId } from "@/types/portfolio";
import { MinimalistOneTemplate } from "./templates/minimalist-one-template";
import { BentoTemplate } from "./templates/bento-template";
import { SimpleProfileTemplate } from "./templates/simple-profile-template";

export type PortfolioTemplate = {
  id: TemplateId;
  name: string;
  description: string;
  component: (props: { data: PortfolioData }) => React.ReactNode;
};

export const templates: PortfolioTemplate[] = [
  {
    id: "minimalist-1",
    name: "Minimalist #1",
    description: "Soft minimalist portfolio with editorial typography, pastel work cards, section ordering, and clean responsive content blocks.",
    component: MinimalistOneTemplate
  },
  {
    id: "bento",
    name: "Bento",
    description: "Bento grid layout portfolio with clean cards, rounded corners, and a fresh, modern design.",
    component: BentoTemplate
  },
  {
    id: "simple-profile",
    name: "Simple Profile",
    description: "Simple mobile profile with Info, Work, and Contact pills, a large intro card, logo strip, project rows, and a soft contact footer.",
    component: SimpleProfileTemplate
  }
];

export function getTemplate(id: TemplateId) {
  return templates.find((template) => template.id === id) ?? templates[0];
}

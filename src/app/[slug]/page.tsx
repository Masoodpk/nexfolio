import { notFound } from "next/navigation";
import { samplePortfolio } from "@/lib/sample-portfolio";
import { getTemplate } from "@/templates/template-registry";
import type { TemplateId } from "@/types/portfolio";

const publishedDemo = {
  slug: "masood",
  templateId: "minimalist-1" as TemplateId,
  data: samplePortfolio
};

export default async function PublishedPortfolioPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug !== publishedDemo.slug) {
    notFound();
  }

  const Template = getTemplate(publishedDemo.templateId).component;

  return <Template data={publishedDemo.data} />;
}

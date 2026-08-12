import { PortfolioBuilder } from "@/components/builder/portfolio-builder";
import { requireUser } from "@/lib/auth";
import type { TemplateId } from "@/types/portfolio";

export const dynamic = "force-dynamic";

const validTemplates: TemplateId[] = ["minimalist-1", "bento", "simple-profile"];

export default async function EditPortfolioPage({
  searchParams
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  await requireUser();

  const { template } = await searchParams;
  const hasTemplateSelection = validTemplates.includes(template as TemplateId);
  const initialTemplate = hasTemplateSelection ? (template as TemplateId) : "minimalist-1";

  return <PortfolioBuilder initialTemplate={initialTemplate} preferInitialTemplate={hasTemplateSelection} />;
}

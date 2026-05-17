import { PortfolioBuilder } from "@/components/builder/portfolio-builder";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function EditPortfolioPage({
  searchParams
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  await requireUser();

  const { template } = await searchParams;
  const initialTemplate = template === "aura" ? template : "aura";

  return <PortfolioBuilder initialTemplate={initialTemplate} />;
}

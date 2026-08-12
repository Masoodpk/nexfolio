"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PREVIEW_STORAGE_KEY } from "@/lib/preview-storage";
import { samplePortfolio } from "@/lib/sample-portfolio";
import { getTemplate } from "@/templates/template-registry";
import type { PortfolioData, TemplateId } from "@/types/portfolio";

type PreviewPayload = {
  templateId: TemplateId;
  data: PortfolioData;
};

type StoredPreviewPayload = {
  templateId: TemplateId | "aura" | "tabbed-card";
  data: PortfolioData;
};

function normalizeTemplateId(templateId: StoredPreviewPayload["templateId"]): TemplateId {
  if (templateId === "aura") {
    return "minimalist-1";
  }

  if (templateId === "tabbed-card") {
    return "simple-profile";
  }

  return templateId;
}

export function LocalPreview() {
  const [payload, setPayload] = useState<PreviewPayload>({
    templateId: "minimalist-1",
    data: samplePortfolio
  });

  useEffect(() => {
    const storedPreview = window.localStorage.getItem(PREVIEW_STORAGE_KEY);

    if (!storedPreview) {
      return;
    }

    try {
      const parsed = JSON.parse(storedPreview) as StoredPreviewPayload;
      setPayload({ ...parsed, templateId: normalizeTemplateId(parsed.templateId) });
    } catch {
      window.localStorage.removeItem(PREVIEW_STORAGE_KEY);
    }
  }, []);

  const Template = getTemplate(payload.templateId).component;

  return (
    <main className="min-h-screen bg-paper">
      <div className="sticky top-0 z-10 border-b border-ink/10 bg-paper/85 px-4 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <p className="text-sm font-semibold text-ink/55">Preview mode</p>
          <Link className="rounded-full bg-mint px-4 py-2 text-sm font-semibold text-ink shadow-lift" href={`/dashboard/demo/edit?template=${payload.templateId}`}>
            Back to editor
          </Link>
        </div>
      </div>
      <Template data={payload.data} />
    </main>
  );
}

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

export function LocalPreview() {
  const [payload, setPayload] = useState<PreviewPayload>({
    templateId: "aura",
    data: samplePortfolio
  });

  useEffect(() => {
    const storedPreview = window.localStorage.getItem(PREVIEW_STORAGE_KEY);

    if (!storedPreview) {
      return;
    }

    try {
      setPayload(JSON.parse(storedPreview) as PreviewPayload);
    } catch {
      window.localStorage.removeItem(PREVIEW_STORAGE_KEY);
    }
  }, []);

  const Template = getTemplate(payload.templateId).component;

  return (
    <main className="min-h-screen bg-[#050407]">
      <div className="sticky top-0 z-10 border-b border-white/10 bg-[#050407]/90 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <p className="text-sm font-semibold text-white/65">Preview mode</p>
          <Link className="rounded bg-white px-4 py-2 text-sm font-semibold text-ink" href="/dashboard/demo/edit">
            Back to editor
          </Link>
        </div>
      </div>
      <Template data={payload.data} />
    </main>
  );
}

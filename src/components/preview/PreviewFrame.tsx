"use client";

import type { MouseEvent } from "react";
import { Storefront } from "./Storefront";

function keepPreviewOpen(event: MouseEvent<HTMLElement>) {
  const link = (event.target as HTMLElement).closest("a");
  if (link && !link.getAttribute("href")?.startsWith("#")) {
    event.preventDefault();
  }
}

export function PreviewFrame() {
  return (
    <main
      aria-label="Store preview"
      onClick={keepPreviewOpen}
      className="min-h-0 min-w-0 flex-1 bg-canvas p-3 lg:p-6"
    >
      <div className="@container h-full overflow-y-auto scroll-smooth rounded-2xl border border-line bg-white shadow-sm">
        <Storefront />
      </div>
    </main>
  );
}

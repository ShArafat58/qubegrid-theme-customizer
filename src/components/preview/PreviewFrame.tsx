import type { MouseEvent } from "react";
import { previewModes, type PreviewMode } from "@/config/preview-modes";
import { Storefront, type StorefrontProps } from "./Storefront";

function keepPreviewOpen(event: MouseEvent<HTMLElement>) {
  const link = (event.target as HTMLElement).closest("a");
  if (link && !link.getAttribute("href")?.startsWith("#")) {
    event.preventDefault();
  }
}

interface PreviewFrameProps extends StorefrontProps {
  mode: PreviewMode;
}

export function PreviewFrame({ mode, ...storefrontProps }: PreviewFrameProps) {
  return (
    <main
      aria-label="Store preview"
      onClick={keepPreviewOpen}
      className="min-h-0 min-w-0 flex-1 bg-canvas p-3 lg:p-6"
    >
      <div
        style={{ maxWidth: previewModes[mode].width }}
        className="@container mx-auto h-full overflow-y-auto scroll-smooth rounded-2xl border border-line bg-white shadow-sm transition-[max-width] duration-500 ease-in-out"
      >
        <Storefront {...storefrontProps} />
      </div>
    </main>
  );
}

import type { MouseEvent } from "react";
import { replayReveals } from "@/components/animation/Reveal";
import { previewModes, type PreviewMode } from "@/config/preview-modes";
import { Storefront, type StorefrontProps } from "./Storefront";

function handleLinkClick(event: MouseEvent<HTMLElement>) {
  const url = (event.target as HTMLElement).closest("a")?.getAttribute("href");
  if (url == null) return;

  const section = url.startsWith("#") && document.getElementById(url.slice(1));
  if (section) replayReveals(section);
  else event.preventDefault();
}

interface PreviewFrameProps extends StorefrontProps {
  mode: PreviewMode;
}

export function PreviewFrame({ mode, ...storefrontProps }: PreviewFrameProps) {
  return (
    <main
      aria-label="Store preview"
      onClick={handleLinkClick}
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

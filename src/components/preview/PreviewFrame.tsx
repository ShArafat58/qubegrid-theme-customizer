import { useCallback, useState, type MouseEvent } from "react";
import { replayReveals } from "@/components/animation/Reveal";
import { previewModes, type PreviewMode } from "@/config/preview-modes";
import { Storefront, type StorefrontProps } from "./Storefront";

export const PREVIEW_ID = "store-preview";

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
  const { maxWidth, layoutWidth } = previewModes[mode];
  const [frameWidth, setFrameWidth] = useState(0);
  const scale = Math.min(1, (frameWidth || layoutWidth) / layoutWidth);

  const measureFrame = useCallback((frame: HTMLElement | null) => {
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) =>
      setFrameWidth(entry.contentRect.width),
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <main
      aria-label="Store preview"
      onClick={handleLinkClick}
      className="min-h-0 min-w-0 flex-1 bg-canvas md:p-3 lg:p-6"
    >
      <div
        ref={measureFrame}
        style={{ maxWidth }}
        className="mx-auto h-full overflow-clip border-line max-md:max-w-none! md:rounded-2xl md:border bg-white shadow-sm transition-[max-width] duration-500 ease-in-out"
      >
        <div
          id={PREVIEW_ID}
          style={{ scale, width: `${100 / scale}%`, height: `${100 / scale}%` }}
          className="@container [container-type:size] origin-top-left overflow-y-auto scroll-smooth"
        >
          {frameWidth > 0 && <Storefront {...storefrontProps} />}
        </div>
      </div>
    </main>
  );
}

import Image from "next/image";
import appIcon from "@/app/icon.svg";
import type { PreviewMode } from "@/config/preview-modes";
import { PreviewModeSwitch } from "./PreviewModeSwitch";

interface EditorToolbarProps {
  previewMode: PreviewMode;
  onPreviewModeChange: (mode: PreviewMode) => void;
}

export function EditorToolbar({
  previewMode,
  onPreviewModeChange,
}: EditorToolbarProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line bg-surface px-4">
      <Image src={appIcon} alt="" width={32} height={32} />
      <h1 className="mr-auto text-sm font-semibold">Theme customizer</h1>
      <PreviewModeSwitch mode={previewMode} onChange={onPreviewModeChange} />
    </header>
  );
}

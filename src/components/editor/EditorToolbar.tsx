import Image from "next/image";
import appIcon from "@/app/icon.svg";
import type { PreviewMode } from "@/config/preview-modes";
import { PreviewModeSwitch } from "./PreviewModeSwitch";
import { SaveIndicator } from "./SaveIndicator";
import { ThemeMenu } from "./ThemeMenu";
import { UndoRedoButtons } from "./UndoRedoButtons";

interface EditorToolbarProps {
  previewMode: PreviewMode;
  onPreviewModeChange: (mode: PreviewMode) => void;
}

export function EditorToolbar({
  previewMode,
  onPreviewModeChange,
}: EditorToolbarProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-1 border-b border-line bg-surface px-3 sm:gap-3 sm:px-4">
      <Image src={appIcon} alt="" width={32} height={32} />
      <h1 className="text-sm font-semibold max-sm:sr-only">Theme customizer</h1>
      <SaveIndicator />
      <div className="ml-auto">
        <PreviewModeSwitch mode={previewMode} onChange={onPreviewModeChange} />
      </div>
      <UndoRedoButtons />
      <ThemeMenu />
    </header>
  );
}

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
  onHomeClick: () => void;
}

export function EditorToolbar({
  previewMode,
  onPreviewModeChange,
  onHomeClick,
}: EditorToolbarProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-1 border-b border-line bg-surface px-3 sm:gap-3 sm:px-4">
      <h1 className="text-sm font-semibold">
        <button
          type="button"
          title="Back to start"
          onClick={onHomeClick}
          className="flex cursor-pointer items-center gap-3 rounded-lg transition-opacity hover:opacity-75"
        >
          <Image src={appIcon} alt="" width={32} height={32} />
          <span className="max-sm:sr-only">Theme customizer</span>
        </button>
      </h1>
      <SaveIndicator />
      <div className="ml-auto">
        <PreviewModeSwitch mode={previewMode} onChange={onPreviewModeChange} />
      </div>
      <UndoRedoButtons />
      <ThemeMenu />
    </header>
  );
}

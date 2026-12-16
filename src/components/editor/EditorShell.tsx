"use client";

import { useState } from "react";
import { PreviewFrame } from "@/components/preview/PreviewFrame";
import type { PreviewMode } from "@/config/preview-modes";
import { EditorToolbar } from "./EditorToolbar";
import { SettingsPanel } from "./SettingsPanel";

export function EditorShell() {
  const [previewMode, setPreviewMode] = useState<PreviewMode>("desktop");

  return (
    <div className="flex h-dvh flex-col">
      <EditorToolbar
        previewMode={previewMode}
        onPreviewModeChange={setPreviewMode}
      />
      <div className="flex min-h-0 flex-1 flex-col-reverse lg:flex-row">
        <SettingsPanel />
        <PreviewFrame mode={previewMode} />
      </div>
    </div>
  );
}

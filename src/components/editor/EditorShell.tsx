import { EditorToolbar } from "./EditorToolbar";
import { SettingsPanel } from "./SettingsPanel";
import { PreviewFrame } from "@/components/preview/PreviewFrame";

export function EditorShell() {
  return (
    <div className="flex h-dvh flex-col">
      <EditorToolbar />
      <div className="flex min-h-0 flex-1 flex-col-reverse lg:flex-row">
        <SettingsPanel />
        <PreviewFrame />
      </div>
    </div>
  );
}

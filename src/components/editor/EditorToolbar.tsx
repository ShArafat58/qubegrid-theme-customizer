import { LayoutTemplate } from "lucide-react";

export function EditorToolbar() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line bg-surface px-4">
      <span className="grid size-8 place-items-center rounded-lg bg-accent text-cream">
        <LayoutTemplate size={18} aria-hidden />
      </span>
      <h1 className="text-sm font-semibold">Theme customizer</h1>
    </header>
  );
}

import { useEffect } from "react";
import { useThemeActions } from "@/store/theme-context";

export function useUndoShortcuts() {
  const { undo, redo } = useThemeActions();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      const key = event.key.toLowerCase();
      if (key !== "z" && key !== "y") return;

      event.preventDefault();
      if (key === "y" || event.shiftKey) redo();
      else undo();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo]);
}

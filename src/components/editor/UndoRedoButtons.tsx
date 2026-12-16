import { Redo2, Undo2 } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { useUndoShortcuts } from "@/hooks/useUndoShortcuts";
import { useThemeActions, useThemeHistory } from "@/store/theme-context";

export function UndoRedoButtons() {
  const { past, future } = useThemeHistory();
  const { undo, redo } = useThemeActions();
  useUndoShortcuts();

  return (
    <div className="flex">
      <IconButton
        icon={Undo2}
        label="Undo (Ctrl+Z)"
        onClick={undo}
        disabled={past.length === 0}
      />
      <IconButton
        icon={Redo2}
        label="Redo (Ctrl+Shift+Z)"
        onClick={redo}
        disabled={future.length === 0}
      />
    </div>
  );
}

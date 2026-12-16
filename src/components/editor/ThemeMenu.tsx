import { Download, EllipsisVertical, RotateCcw, Upload } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import { useRef, useState, type ChangeEvent } from "react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { IconButton } from "@/components/ui/IconButton";
import { useSnackbar } from "@/components/ui/Snackbar";
import { defaultTheme } from "@/data/default-theme";
import { downloadTheme } from "@/lib/theme-storage";
import { parseTheme } from "@/lib/theme-validation";
import { useTheme, useThemeActions } from "@/store/theme-context";
import type { Theme } from "@/types/theme";

interface Replacement {
  theme: Theme;
  title: string;
  confirmLabel: string;
  message: string;
}

const itemStyles =
  "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none data-highlighted:bg-accent-soft data-highlighted:text-accent";

export function ThemeMenu() {
  const theme = useTheme();
  const { edit, undo } = useThemeActions();
  const showSnackbar = useSnackbar();
  const fileInput = useRef<HTMLInputElement>(null);
  const [replacement, setReplacement] = useState<Replacement | null>(null);

  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const importedTheme = parseTheme(await file.text());
    if (!importedTheme) {
      showSnackbar({ message: "That file isn't a valid theme." });
      return;
    }
    setReplacement({
      theme: importedTheme,
      title: "Import this theme?",
      confirmLabel: "Import theme",
      message: "Theme imported",
    });
  };

  const confirmReplacement = () => {
    if (!replacement) return;
    edit({ type: "replaceTheme", theme: replacement.theme });
    setReplacement(null);
    showSnackbar({
      message: replacement.message,
      action: { label: "Undo", onClick: undo },
    });
  };

  return (
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <IconButton icon={EllipsisVertical} label="Theme options" />
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="end"
            sideOffset={8}
            className="z-30 w-48 rounded-xl border border-line bg-surface p-1 shadow-lg"
          >
            <DropdownMenu.Item
              className={itemStyles}
              onSelect={() => {
                downloadTheme(theme);
                showSnackbar({ message: "Theme exported" });
              }}
            >
              <Download size={16} aria-hidden />
              Export theme
            </DropdownMenu.Item>
            <DropdownMenu.Item
              className={itemStyles}
              onSelect={() => fileInput.current?.click()}
            >
              <Upload size={16} aria-hidden />
              Import theme
            </DropdownMenu.Item>
            <DropdownMenu.Item
              className={itemStyles}
              onSelect={() =>
                setReplacement({
                  theme: defaultTheme,
                  title: "Reset the theme?",
                  confirmLabel: "Reset theme",
                  message: "Theme reset",
                })
              }
            >
              <RotateCcw size={16} aria-hidden />
              Reset theme
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
      <input
        ref={fileInput}
        type="file"
        accept="application/json"
        aria-label="Import theme file"
        onChange={handleImport}
        className="hidden"
      />
      <ConfirmDialog
        open={replacement !== null}
        title={replacement?.title ?? ""}
        description="This discards the changes you made to your current theme."
        confirmLabel={replacement?.confirmLabel ?? ""}
        onConfirm={confirmReplacement}
        onCancel={() => setReplacement(null)}
      />
    </>
  );
}

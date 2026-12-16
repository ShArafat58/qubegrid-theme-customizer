import { SnackbarProvider } from "@/components/ui/Snackbar";
import { ThemeProvider } from "@/store/theme-context";
import { EditorShell } from "./EditorShell";

export function ThemeEditor() {
  return (
    <ThemeProvider>
      <SnackbarProvider>
        <EditorShell />
      </SnackbarProvider>
    </ThemeProvider>
  );
}

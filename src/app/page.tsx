import { EditorShell } from "@/components/editor/EditorShell";
import { ThemeProvider } from "@/store/theme-context";

export default function Home() {
  return (
    <ThemeProvider>
      <EditorShell />
    </ThemeProvider>
  );
}

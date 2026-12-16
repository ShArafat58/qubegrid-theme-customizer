import { useSnackbar } from "@/components/ui/Snackbar";
import { storeFonts } from "@/config/store-fonts";
import { themePresets } from "@/data/theme-presets";
import { useTheme, useThemeActions } from "@/store/theme-context";

export function ThemePresets() {
  const { general } = useTheme();
  const { edit, undo } = useThemeActions();
  const showSnackbar = useSnackbar();

  return (
    <section aria-labelledby="presets-title">
      <h3 id="presets-title" className="field-label">
        Presets
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {themePresets.map(({ name, values }) => (
          <button
            key={name}
            type="button"
            aria-pressed={
              general.primaryColor === values.primaryColor &&
              general.secondaryColor === values.secondaryColor &&
              general.font === values.font
            }
            onClick={() => {
              edit({ type: "updateSection", section: "general", values });
              showSnackbar({
                message: `${name} preset applied`,
                action: { label: "Undo", onClick: undo },
              });
            }}
            className="cursor-pointer overflow-hidden rounded-xl border border-line text-left text-sm font-medium transition-shadow hover:shadow-md aria-pressed:border-accent aria-pressed:ring-1 aria-pressed:ring-accent"
          >
            <span className="flex h-10" aria-hidden>
              <span
                className="flex-2"
                style={{ background: values.primaryColor }}
              />
              <span
                className="flex-1"
                style={{ background: values.secondaryColor }}
              />
            </span>
            <span
              className="block px-3 py-2"
              style={{ fontFamily: storeFonts[values.font].family }}
            >
              {name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

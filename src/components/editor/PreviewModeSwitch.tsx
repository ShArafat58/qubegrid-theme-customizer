import { RadioGroup } from "radix-ui";
import { previewModes, type PreviewMode } from "@/config/preview-modes";

interface PreviewModeSwitchProps {
  mode: PreviewMode;
  onChange: (mode: PreviewMode) => void;
}

export function PreviewModeSwitch({ mode, onChange }: PreviewModeSwitchProps) {
  return (
    <RadioGroup.Root
      aria-label="Preview size"
      orientation="horizontal"
      value={mode}
      onValueChange={(value) => onChange(value as PreviewMode)}
      className="flex gap-1 rounded-full border border-line bg-cream p-1"
    >
      {Object.entries(previewModes).map(([id, { label, icon: Icon }]) => (
        <RadioGroup.Item
          key={id}
          value={id}
          aria-label={label}
          className="flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:text-ink data-[state=checked]:bg-accent data-[state=checked]:text-cream"
        >
          <Icon size={16} aria-hidden />
          <span className="max-md:hidden">{label}</span>
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}

import { TriangleAlert } from "lucide-react";
import { getContrastRatio } from "@/lib/contrast";
import { useTheme } from "@/store/theme-context";

const MIN_TEXT_CONTRAST = 4.5;

export function ContrastWarning() {
  const { primaryColor, secondaryColor } = useTheme().general;

  const weakPairs = [
    { background: "white", ratio: getContrastRatio(primaryColor, "#ffffff") },
    {
      background: "the secondary color",
      ratio: getContrastRatio(primaryColor, secondaryColor),
    },
  ].filter(({ ratio }) => ratio < MIN_TEXT_CONTRAST);

  if (weakPairs.length === 0) return null;

  return (
    <div
      role="status"
      className="rise-in flex gap-3 rounded-xl bg-warning-soft p-4 text-sm text-warning"
    >
      <TriangleAlert size={18} aria-hidden className="mt-0.5 shrink-0" />
      <div>
        <p className="font-semibold">Some store text is hard to read</p>
        {weakPairs.map(({ background, ratio }) => (
          <p key={background} className="mt-1">
            Primary color on {background} has {ratio.toFixed(1)}:1 contrast.
          </p>
        ))}
        <p className="mt-1">Aim for at least {MIN_TEXT_CONTRAST}:1.</p>
      </div>
    </div>
  );
}

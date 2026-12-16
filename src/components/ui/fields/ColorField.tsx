import { useState } from "react";
import { HEX_COLOR } from "@/lib/theme-validation";

interface ColorFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function ColorField({ id, label, value, onChange }: ColorFieldProps) {
  const [invalidDraft, setInvalidDraft] = useState<string | null>(null);

  const handleHexChange = (hex: string) => {
    const isValid = HEX_COLOR.test(hex);
    setInvalidDraft(isValid ? null : hex);
    if (isValid) onChange(hex.toLowerCase());
  };

  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="flex gap-2">
        <input
          type="color"
          aria-label={`${label} picker`}
          value={value}
          onChange={(event) => handleHexChange(event.target.value)}
          className="color-swatch"
        />
        <input
          id={id}
          value={invalidDraft ?? value}
          maxLength={7}
          spellCheck={false}
          aria-invalid={invalidDraft !== null}
          onChange={(event) => handleHexChange(event.target.value)}
          onBlur={() => setInvalidDraft(null)}
          className="field-input"
        />
      </div>
    </div>
  );
}

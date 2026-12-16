import { Upload, X } from "lucide-react";
import { useRef, type ChangeEvent } from "react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { useSnackbar } from "@/components/ui/Snackbar";
import { resizeImage } from "@/lib/resize-image";

interface ImageFieldProps {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

export function ImageField({
  id,
  label,
  value,
  placeholder,
  onChange,
}: ImageFieldProps) {
  const fileInput = useRef<HTMLInputElement>(null);
  const showSnackbar = useSnackbar();
  const isUploaded = value.startsWith("data:");

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    try {
      onChange(await resizeImage(file));
    } catch {
      showSnackbar({
        message: "Couldn't open that image. Try a PNG, JPG, or WebP file.",
      });
    }
  };

  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="flex gap-1">
        <input
          id={id}
          value={isUploaded ? "Uploaded image" : value}
          readOnly={isUploaded}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className="field-input read-only:text-muted"
        />
        {value && (
          <IconButton
            icon={X}
            label="Remove image"
            onClick={() => onChange("")}
          />
        )}
      </div>
      <input
        ref={fileInput}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        aria-label={`Upload ${label}`}
        onChange={handleUpload}
        className="hidden"
      />
      <Button
        variant="outline"
        onClick={() => fileInput.current?.click()}
        className="mt-2 w-full"
      >
        <Upload size={16} aria-hidden />
        Upload image
      </Button>
    </div>
  );
}

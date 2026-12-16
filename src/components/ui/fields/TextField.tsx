interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
}

export function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  multiline = false,
}: TextFieldProps) {
  const Input = multiline ? "textarea" : "input";

  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <Input
        id={id}
        value={value}
        placeholder={placeholder}
        rows={multiline ? 3 : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="field-input resize-none"
      />
    </div>
  );
}

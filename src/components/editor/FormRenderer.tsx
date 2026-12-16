import { useId } from "react";
import { ColorField } from "@/components/ui/fields/ColorField";
import { ImageField } from "@/components/ui/fields/ImageField";
import { LinkListField } from "@/components/ui/fields/LinkListField";
import { ProductPickerField } from "@/components/ui/fields/ProductPickerField";
import { RangeField } from "@/components/ui/fields/RangeField";
import { SelectField } from "@/components/ui/fields/SelectField";
import { TextField } from "@/components/ui/fields/TextField";
import { ToggleField } from "@/components/ui/fields/ToggleField";
import type { FieldConfig } from "@/config/editor-fields";
import type { LinkItem } from "@/types/theme";

interface FormRendererProps<Values> {
  fields: FieldConfig<Values>[];
  values: Values;
  onChange: (values: Partial<Values>) => void;
}

export function FormRenderer<Values>({
  fields,
  values,
  onChange,
}: FormRendererProps<Values>) {
  const formId = useId();

  const renderField = (field: FieldConfig<Values>) => {
    const { label, name } = field;
    const id = `${formId}-${String(name)}`;
    const value: unknown = values[name];
    const handleChange = (nextValue: unknown) =>
      onChange({ [name]: nextValue } as Partial<Values>);

    switch (field.type) {
      case "text":
      case "textarea":
        return (
          <TextField
            id={id}
            label={label}
            value={value as string}
            placeholder={field.placeholder}
            multiline={field.type === "textarea"}
            onChange={handleChange}
          />
        );
      case "image":
        return (
          <ImageField
            id={id}
            label={label}
            value={value as string}
            placeholder={field.placeholder}
            onChange={handleChange}
          />
        );
      case "color":
        return (
          <ColorField
            id={id}
            label={label}
            value={value as string}
            onChange={handleChange}
          />
        );
      case "select":
        return (
          <SelectField
            id={id}
            label={label}
            value={value as string}
            options={field.options}
            onChange={handleChange}
          />
        );
      case "toggle":
        return (
          <ToggleField
            id={id}
            label={label}
            checked={value as boolean}
            onChange={handleChange}
          />
        );
      case "range":
        return (
          <RangeField
            id={id}
            label={label}
            value={value as number}
            min={field.min}
            max={field.max}
            onChange={handleChange}
          />
        );
      case "links":
        return (
          <LinkListField
            label={label}
            links={value as LinkItem[]}
            addLabel={field.addLabel}
            onChange={handleChange}
          />
        );
      case "products":
        return (
          <ProductPickerField
            label={label}
            selectedIds={value as string[]}
            visibleCount={values[field.countName] as number}
            onChange={(productIds, productCount) =>
              onChange({
                [name]: productIds,
                [field.countName]: productCount,
              } as Partial<Values>)
            }
          />
        );
    }
  };

  return (
    <div className="space-y-5">
      {fields.map((field) => (
        <div key={String(field.name)}>{renderField(field)}</div>
      ))}
    </div>
  );
}

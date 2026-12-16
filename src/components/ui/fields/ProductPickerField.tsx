import Image from "next/image";
import { products } from "@/data/products";

interface ProductPickerFieldProps {
  label: string;
  selectedIds: string[];
  onChange: (selectedIds: string[]) => void;
}

export function ProductPickerField({
  label,
  selectedIds,
  onChange,
}: ProductPickerFieldProps) {
  const toggleProduct = (id: string) =>
    onChange(
      selectedIds.includes(id)
        ? selectedIds.filter((selectedId) => selectedId !== id)
        : [...selectedIds, id],
    );

  return (
    <fieldset>
      <legend className="field-label">
        {label} ({selectedIds.length} selected)
      </legend>
      <ul className="space-y-1">
        {products.map(({ id, name, price, image }) => (
          <li key={id}>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-transparent p-2 text-sm transition-colors hover:bg-cream has-checked:border-accent/30 has-checked:bg-accent-soft">
              <Image
                src={image}
                alt=""
                width={40}
                height={50}
                className="h-12.5 w-10 rounded-md object-cover"
              />
              <span className="flex-1">
                <span className="block font-medium">{name}</span>
                <span className="text-muted">
                  ৳{price.toLocaleString("en-US")}
                </span>
              </span>
              <input
                type="checkbox"
                checked={selectedIds.includes(id)}
                onChange={() => toggleProduct(id)}
                className="size-4 cursor-pointer accent-accent"
              />
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

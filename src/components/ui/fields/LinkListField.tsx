import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { LinkItem } from "@/types/theme";

interface LinkListFieldProps {
  label: string;
  links: LinkItem[];
  addLabel: string;
  onChange: (links: LinkItem[]) => void;
}

export function LinkListField({
  label,
  links,
  addLabel,
  onChange,
}: LinkListFieldProps) {
  const updateLink = (id: string, values: Partial<LinkItem>) =>
    onChange(
      links.map((link) => (link.id === id ? { ...link, ...values } : link)),
    );

  const addLink = () =>
    onChange([
      ...links,
      { id: crypto.randomUUID(), label: "New link", url: "#" },
    ]);

  return (
    <fieldset>
      <legend className="field-label">{label}</legend>
      <ul className="space-y-2">
        {links.map((link, index) => (
          <li
            key={link.id}
            className="rise-in flex items-center gap-2 rounded-xl border border-line bg-cream p-2"
          >
            <div className="min-w-0 flex-1 space-y-1.5">
              <input
                aria-label={`Link ${index + 1} name`}
                value={link.label}
                onChange={(event) =>
                  updateLink(link.id, { label: event.target.value })
                }
                className="field-input"
              />
              <input
                aria-label={`Link ${index + 1} URL`}
                value={link.url}
                onChange={(event) =>
                  updateLink(link.id, { url: event.target.value })
                }
                className="field-input"
              />
            </div>
            <button
              type="button"
              aria-label={`Remove ${link.label || `link ${index + 1}`}`}
              onClick={() => onChange(links.filter(({ id }) => id !== link.id))}
              className="cursor-pointer rounded-lg p-2 text-muted transition-colors hover:bg-danger-soft hover:text-danger"
            >
              <Trash2 size={16} aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <Button variant="outline" onClick={addLink} className="mt-2 w-full">
        <Plus size={16} aria-hidden />
        {addLabel}
      </Button>
    </fieldset>
  );
}

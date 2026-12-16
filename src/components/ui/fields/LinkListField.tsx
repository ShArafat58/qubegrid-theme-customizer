import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { SortableList } from "@/components/ui/SortableList";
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
    <fieldset className="min-w-0">
      <legend className="field-label">{label}</legend>
      <SortableList
        items={links}
        onReorder={onChange}
        renderItem={(link, index) => (
          <>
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
            <IconButton
              variant="danger"
              icon={Trash2}
              label={`Remove ${link.label || `link ${index + 1}`}`}
              onClick={() => onChange(links.filter(({ id }) => id !== link.id))}
            />
          </>
        )}
      />
      <Button variant="outline" onClick={addLink} className="mt-2 w-full">
        <Plus size={16} aria-hidden />
        {addLabel}
      </Button>
    </fieldset>
  );
}

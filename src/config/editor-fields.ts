import type { LinkItem, ThemeSection, ThemeSettings } from "@/types/theme";
import { products } from "@/data/products";
import { storeFonts } from "./store-fonts";

type KeysOfType<Values, Value> = {
  [Key in keyof Values]: Values[Key] extends Value ? Key : never;
}[keyof Values];

interface FieldBase<Name> {
  name: Name;
  label: string;
}

export type FieldConfig<Values> =
  | (FieldBase<KeysOfType<Values, string>> & {
      type: "text" | "textarea" | "image";
      placeholder?: string;
    })
  | (FieldBase<KeysOfType<Values, string>> & { type: "color" })
  | (FieldBase<KeysOfType<Values, string>> & {
      type: "select";
      options: { value: string; label: string }[];
    })
  | (FieldBase<KeysOfType<Values, boolean>> & { type: "toggle" })
  | (FieldBase<KeysOfType<Values, number>> & {
      type: "range";
      min: number;
      max: number;
    })
  | (FieldBase<KeysOfType<Values, LinkItem[]>> & {
      type: "links";
      addLabel: string;
    })
  | (FieldBase<KeysOfType<Values, string[]>> & {
      type: "products";
      countName: KeysOfType<Values, number>;
    });

export const editorFields: {
  [Section in ThemeSection]: FieldConfig<ThemeSettings[Section]>[];
} = {
  general: [
    { type: "text", name: "storeName", label: "Store name" },
    { type: "color", name: "primaryColor", label: "Primary color" },
    { type: "color", name: "secondaryColor", label: "Secondary color" },
    {
      type: "select",
      name: "font",
      label: "Font",
      options: Object.entries(storeFonts).map(([value, { label }]) => ({
        value,
        label,
      })),
    },
  ],
  header: [
    {
      type: "image",
      name: "logoUrl",
      label: "Logo URL",
      placeholder: "https://example.com/logo.png",
    },
    { type: "toggle", name: "showAnnouncement", label: "Announcement bar" },
    { type: "text", name: "announcementText", label: "Announcement text" },
    {
      type: "links",
      name: "navItems",
      label: "Menu items",
      addLabel: "Add menu item",
    },
  ],
  hero: [
    { type: "toggle", name: "enabled", label: "Show section" },
    { type: "text", name: "heading", label: "Heading" },
    { type: "textarea", name: "subheading", label: "Subheading" },
    {
      type: "image",
      name: "backgroundImageUrl",
      label: "Background image URL",
      placeholder: "https://example.com/hero.jpg",
    },
    { type: "text", name: "buttonText", label: "Button text" },
    { type: "text", name: "buttonUrl", label: "Button URL" },
  ],
  featuredProducts: [
    { type: "toggle", name: "enabled", label: "Show section" },
    { type: "text", name: "heading", label: "Section heading" },
    {
      type: "range",
      name: "productCount",
      label: "Products to display",
      min: 1,
      max: products.length,
    },
    {
      type: "products",
      name: "productIds",
      countName: "productCount",
      label: "Products",
    },
  ],
  footer: [
    { type: "textarea", name: "description", label: "Description" },
    { type: "text", name: "address", label: "Address" },
    { type: "text", name: "phone", label: "Phone" },
    { type: "text", name: "email", label: "Email" },
    {
      type: "links",
      name: "socialLinks",
      label: "Social links",
      addLabel: "Add social link",
    },
    { type: "text", name: "copyright", label: "Copyright text" },
  ],
};

import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";

const variantStyles = {
  default: "cursor-pointer hover:bg-accent-soft hover:text-accent",
  danger: "cursor-pointer hover:bg-danger-soft hover:text-danger",
  drag: "cursor-grab touch-none hover:text-ink active:cursor-grabbing",
};

interface IconButtonProps extends Omit<ComponentProps<"button">, "className"> {
  icon: LucideIcon;
  label: string;
  variant?: keyof typeof variantStyles;
}

export function IconButton({
  icon: Icon,
  label,
  variant = "default",
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...props}
      className={`grid size-9 shrink-0 place-items-center rounded-lg text-muted transition-colors disabled:pointer-events-none disabled:opacity-40 ${variantStyles[variant]}`}
    >
      <Icon size={17} aria-hidden />
    </button>
  );
}

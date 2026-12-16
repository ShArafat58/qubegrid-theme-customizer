import type { ComponentProps } from "react";

const variantStyles = {
  sheen:
    "sheen rounded-full text-ink border border-white px-6 py-3 shadow-md ring-1 ring-ink/10 hover:shadow-lg",
  outline:
    "rounded-lg border border-line bg-surface px-3 py-2 text-ink transition-colors hover:bg-accent-soft hover:text-accent",
  danger:
    "rounded-lg bg-danger px-3 py-2 text-white transition-opacity hover:opacity-90",
};

type ButtonProps = { variant?: keyof typeof variantStyles } & (
  | (ComponentProps<"a"> & { href: string })
  | (ComponentProps<"button"> & { href?: undefined })
);

export function Button({
  variant = "sheen",
  className = "",
  ...props
}: ButtonProps) {
  const styles = `inline-flex cursor-pointer items-center justify-center gap-2 text-sm font-medium ${variantStyles[variant]} ${className}`;

  return props.href === undefined ? (
    <button type="button" {...props} className={styles} />
  ) : (
    <a {...props} className={styles} />
  );
}

import type { ComponentProps } from "react";

type ButtonProps =
  | (ComponentProps<"a"> & { href: string })
  | (ComponentProps<"button"> & { href?: undefined });

const baseStyles =
  "sheen inline-flex items-center justify-center gap-2 rounded-full border border-white px-6 py-3 text-sm font-medium text-ink shadow-md ring-1 ring-ink/10 hover:shadow-lg";

export function Button({ className = "", ...props }: ButtonProps) {
  const styles = `${baseStyles} ${className}`;

  return props.href === undefined ? (
    <button type="button" {...props} className={styles} />
  ) : (
    <a {...props} className={styles} />
  );
}

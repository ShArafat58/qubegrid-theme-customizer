import { X } from "lucide-react";
import { useTheme } from "@/store/theme-context";

interface StoreMobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StoreMobileMenu({ isOpen, onClose }: StoreMobileMenuProps) {
  const { general, header } = useTheme();

  return (
    <div
      inert={!isOpen}
      className={`absolute inset-x-0 top-0 z-40 h-[100cqh] overflow-hidden transition-[visibility] duration-300 @2xl:hidden ${isOpen ? "visible" : "invisible"}`}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/45 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        aria-label="Store mobile menu"
        className={`absolute inset-y-0 right-0 flex w-4/5 max-w-xs flex-col overflow-y-auto bg-white px-6 py-5 shadow-2xl transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between gap-4">
          <span className="truncate text-xl font-semibold tracking-tight">
            {general.storeName}
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="cursor-pointer p-1"
          >
            <X size={20} aria-hidden />
          </button>
        </div>
        <nav className="mt-6">
          {header.navItems.map(({ id, label, url }) => (
            <a
              key={id}
              href={url}
              onClick={onClose}
              className="block border-b border-black/10 py-4 text-lg hover:text-store-primary"
            >
              {label}
            </a>
          ))}
        </nav>
      </aside>
    </div>
  );
}

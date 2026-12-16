import { Storefront } from "./Storefront";

export function PreviewFrame() {
  return (
    <main
      aria-label="Store preview"
      className="min-h-0 min-w-0 flex-1 bg-canvas p-3 lg:p-6"
    >
      <div className="@container h-full overflow-y-auto scroll-smooth rounded-2xl border border-line bg-cream shadow-sm">
        <Storefront />
      </div>
    </main>
  );
}

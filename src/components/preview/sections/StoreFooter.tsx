import { useTheme } from "@/store/theme-context";

export function StoreFooter() {
  const { general, footer } = useTheme();

  return (
    <footer className="bg-store-secondary px-5 py-12 text-store-on-secondary @2xl:px-10">
      <div className="flex flex-col justify-between gap-8 @2xl:flex-row">
        <div className="max-w-sm">
          <h2 className="text-lg font-semibold text-store-primary">
            {general.storeName}
          </h2>
          <p className="mt-2 text-sm text-pretty">{footer.description}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-store-primary">
          {footer.socialLinks.map(({ id, label, url }) => (
            <li key={id}>
              <a href={url} className="underline-offset-4 hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-10 border-t border-current/15 pt-6 text-xs">
        {footer.copyright}
      </p>
    </footer>
  );
}

import { Toast } from "radix-ui";
import {
  createContext,
  use,
  useCallback,
  useState,
  type ReactNode,
} from "react";

interface SnackbarOptions {
  message: string;
  action?: { label: string; onClick: () => void };
}

const SnackbarContext = createContext<
  ((options: SnackbarOptions) => void) | null
>(null);

export function SnackbarProvider({ children }: { children: ReactNode }) {
  const [snackbar, setSnackbar] = useState<
    (SnackbarOptions & { id: number; open: boolean }) | null
  >(null);

  const showSnackbar = useCallback(
    (options: SnackbarOptions) =>
      setSnackbar((current) => ({
        ...options,
        id: (current?.id ?? 0) + 1,
        open: true,
      })),
    [],
  );

  return (
    <SnackbarContext value={showSnackbar}>
      <Toast.Provider duration={5000} swipeDirection="down">
        {children}
        {snackbar && (
          <Toast.Root
            key={snackbar.id}
            open={snackbar.open}
            onOpenChange={(open) => setSnackbar({ ...snackbar, open })}
            className="rise-in flex items-center gap-4 rounded-xl bg-ink px-5 py-3 text-sm text-cream shadow-lg"
          >
            <Toast.Description className="py-1">
              {snackbar.message}
            </Toast.Description>
            {snackbar.action && (
              <Toast.Action
                altText={snackbar.action.label}
                onClick={snackbar.action.onClick}
                className="-mr-2 cursor-pointer rounded-lg px-3 py-1 font-semibold text-accent-light transition-colors hover:bg-cream/10"
              >
                {snackbar.action.label}
              </Toast.Action>
            )}
          </Toast.Root>
        )}
        <Toast.Viewport className="fixed bottom-24 md:bottom-6 left-1/2 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2" />
      </Toast.Provider>
    </SnackbarContext>
  );
}

export function useSnackbar() {
  const showSnackbar = use(SnackbarContext);
  if (!showSnackbar)
    throw new Error("useSnackbar must be used inside SnackbarProvider");
  return showSnackbar;
}

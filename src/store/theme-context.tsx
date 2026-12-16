"use client";

import { createContext, use, useMemo, useReducer, type ReactNode } from "react";
import { defaultTheme } from "@/data/default-theme";
import { loadTheme } from "@/lib/theme-storage";
import {
  createThemeHistory,
  themeHistoryReducer,
  type ThemeHistory,
} from "./theme-history";
import type { ThemeAction } from "./theme-reducer";

interface ThemeActions {
  edit: (action: ThemeAction) => void;
  undo: () => void;
  redo: () => void;
}

const ThemeHistoryContext = createContext<ThemeHistory | null>(null);
const ThemeActionsContext = createContext<ThemeActions | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [history, dispatch] = useReducer(themeHistoryReducer, null, () =>
    createThemeHistory(loadTheme() ?? defaultTheme),
  );

  const actions = useMemo<ThemeActions>(
    () => ({
      edit: (action) =>
        dispatch({ type: "edit", action, timestamp: Date.now() }),
      undo: () => dispatch({ type: "undo" }),
      redo: () => dispatch({ type: "redo" }),
    }),
    [],
  );

  return (
    <ThemeActionsContext value={actions}>
      <ThemeHistoryContext value={history}>{children}</ThemeHistoryContext>
    </ThemeActionsContext>
  );
}

export function useThemeHistory() {
  const history = use(ThemeHistoryContext);
  if (!history)
    throw new Error("useThemeHistory must be used inside ThemeProvider");
  return history;
}

export function useTheme() {
  return useThemeHistory().present;
}

export function useThemeActions() {
  const actions = use(ThemeActionsContext);
  if (!actions)
    throw new Error("useThemeActions must be used inside ThemeProvider");
  return actions;
}

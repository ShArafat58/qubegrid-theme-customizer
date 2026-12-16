"use client";

import {
  createContext,
  use,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import { defaultTheme } from "@/data/default-theme";
import type { Theme } from "@/types/theme";
import { themeReducer, type ThemeAction } from "./theme-reducer";

const ThemeContext = createContext<Theme | null>(null);
const ThemeDispatchContext = createContext<Dispatch<ThemeAction> | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, dispatch] = useReducer(themeReducer, defaultTheme);

  return (
    <ThemeDispatchContext value={dispatch}>
      <ThemeContext value={theme}>{children}</ThemeContext>
    </ThemeDispatchContext>
  );
}

export function useTheme() {
  const theme = use(ThemeContext);
  if (!theme) throw new Error("useTheme must be used inside ThemeProvider");
  return theme;
}

export function useThemeDispatch() {
  const dispatch = use(ThemeDispatchContext);
  if (!dispatch)
    throw new Error("useThemeDispatch must be used inside ThemeProvider");
  return dispatch;
}

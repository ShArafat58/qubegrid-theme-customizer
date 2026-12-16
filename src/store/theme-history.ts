import type { Theme } from "@/types/theme";
import { themeReducer, type ThemeAction } from "./theme-reducer";

const HISTORY_LIMIT = 50;
const MERGE_WINDOW_MS = 800;

export interface ThemeHistory {
  past: Theme[];
  present: Theme;
  future: Theme[];
  lastEdit: { target: string; timestamp: number } | null;
}

export type ThemeHistoryAction =
  | { type: "edit"; action: ThemeAction; timestamp: number }
  | { type: "undo" }
  | { type: "redo" };

export function createThemeHistory(theme: Theme): ThemeHistory {
  return { past: [], present: theme, future: [], lastEdit: null };
}

function getEditTarget(action: ThemeAction) {
  return action.type === "updateSection"
    ? `${action.section}.${Object.keys(action.values).join()}`
    : action.type;
}

export function themeHistoryReducer(
  history: ThemeHistory,
  historyAction: ThemeHistoryAction,
): ThemeHistory {
  const { past, present, future, lastEdit } = history;

  switch (historyAction.type) {
    case "edit": {
      const { action, timestamp } = historyAction;
      const target = getEditTarget(action);
      const continuesLastEdit =
        action.type === "updateSection" &&
        lastEdit?.target === target &&
        timestamp - lastEdit.timestamp < MERGE_WINDOW_MS;

      return {
        past: continuesLastEdit
          ? past
          : [...past, present].slice(-HISTORY_LIMIT),
        present: themeReducer(present, action),
        future: [],
        lastEdit: { target, timestamp },
      };
    }
    case "undo": {
      const previous = past.at(-1);
      if (!previous) return history;
      return {
        past: past.slice(0, -1),
        present: previous,
        future: [present, ...future],
        lastEdit: null,
      };
    }
    case "redo": {
      const [next, ...remaining] = future;
      if (!next) return history;
      return {
        past: [...past, present],
        present: next,
        future: remaining,
        lastEdit: null,
      };
    }
  }
}

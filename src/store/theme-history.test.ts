import { describe, expect, it } from "vitest";
import { defaultTheme } from "@/data/default-theme";
import {
  createThemeHistory,
  themeHistoryReducer,
  type ThemeHistory,
} from "./theme-history";

const renameStore = (
  history: ThemeHistory,
  storeName: string,
  timestamp: number,
) =>
  themeHistoryReducer(history, {
    type: "edit",
    action: {
      type: "updateSection",
      section: "general",
      values: { storeName },
    },
    timestamp,
  });

describe("themeHistoryReducer", () => {
  const initial = createThemeHistory(defaultTheme);

  it("updates one section and keeps the others", () => {
    const { present } = renameStore(initial, "Noor", 0);

    expect(present.general.storeName).toBe("Noor");
    expect(present.general.font).toBe(defaultTheme.general.font);
    expect(present.hero).toBe(defaultTheme.hero);
  });

  it("undoes and redoes an edit", () => {
    const edited = renameStore(initial, "Noor", 0);
    const undone = themeHistoryReducer(edited, { type: "undo" });
    const redone = themeHistoryReducer(undone, { type: "redo" });

    expect(undone.present).toBe(defaultTheme);
    expect(redone.present.general.storeName).toBe("Noor");
  });

  it("merges quick edits to the same field into one step", () => {
    const typed = renameStore(renameStore(initial, "N", 0), "No", 200);
    const paused = renameStore(typed, "Noor", 5000);

    expect(typed.past).toHaveLength(1);
    expect(paused.past).toHaveLength(2);
  });

  it("clears the redo steps after a new edit", () => {
    const undone = themeHistoryReducer(renameStore(initial, "Noor", 0), {
      type: "undo",
    });

    expect(renameStore(undone, "Aloy", 5000).future).toEqual([]);
  });

  it("keeps the last 50 steps", () => {
    let history = initial;
    for (let step = 1; step <= 60; step++) {
      history = renameStore(history, `Store ${step}`, step * 1000);
    }

    expect(history.past).toHaveLength(50);
  });

  it("ignores undo and redo when there is nothing to restore", () => {
    expect(themeHistoryReducer(initial, { type: "undo" })).toBe(initial);
    expect(themeHistoryReducer(initial, { type: "redo" })).toBe(initial);
  });
});

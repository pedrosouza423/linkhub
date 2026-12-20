"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Alternar entre tema escuro e claro"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="group relative h-5 w-10 cursor-pointer rounded-full bg-surface outline-none ring-stroke transition-colors focus-visible:ring-1"
    >
      <span
        className={`absolute top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-full bg-foreground text-background shadow transition-all duration-200 group-hover:ring-4 group-hover:ring-highlight group-active:ring-4 group-active:ring-highlight ${
          isDark ? "left-0" : "left-5"
        }`}
      >
        {isDark ? <Moon size={12} weight="bold" /> : <Sun size={12} weight="bold" />}
      </span>
    </button>
  );
}

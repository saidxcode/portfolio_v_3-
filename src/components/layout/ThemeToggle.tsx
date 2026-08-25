"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

const emptySubscribe = () => () => {};

export function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useMounted();

  const cycle = useCallback(() => {
    if (!mounted) return;
    if (theme === "system") setTheme(resolvedTheme === "dark" ? "light" : "dark");
    else if (theme === "dark") setTheme("light");
    else setTheme("dark");
  }, [mounted, theme, resolvedTheme, setTheme]);

  const label = mounted ? `Toggle theme (current: ${theme})` : "Toggle theme";

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-base text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
    >
      {!mounted || theme === "system" ? (
        <Monitor className="h-4 w-4" aria-hidden />
      ) : resolvedTheme === "dark" ? (
        <Moon className="h-4 w-4" aria-hidden />
      ) : (
        <Sun className="h-4 w-4" aria-hidden />
      )}
    </button>
  );
}

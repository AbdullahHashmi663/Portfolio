"use client";

import { useCallback, useEffect, useState } from "react";

export type ViewMode = "3d" | "classic";

const STORAGE_KEY = "portfolio-view-mode";

function getReducedMotionDefault(): ViewMode {
  if (typeof window === "undefined") return "classic";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "classic"
    : "3d";
}

export function useViewMode() {
  const [mode, setModeState] = useState<ViewMode>("classic");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as ViewMode | null;
    const initial = stored === "3d" || stored === "classic" ? stored : getReducedMotionDefault();
    setModeState(initial);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.body.classList.remove("view-3d", "view-classic");
    document.body.classList.add(mode === "3d" ? "view-3d" : "view-classic");
    localStorage.setItem(STORAGE_KEY, mode);
  }, [mode, ready]);

  const setMode = useCallback((next: ViewMode) => {
    setModeState(next);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((current) => (current === "3d" ? "classic" : "3d"));
  }, []);

  return { mode, setMode, toggleMode, ready };
}

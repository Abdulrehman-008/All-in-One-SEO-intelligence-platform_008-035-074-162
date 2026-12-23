"use client";
import { useEffect, useRef, useState } from "react";
// Like useState, but keeps the value in sessionStorage so it survives going back/forward.
export function useSavedState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const ready = useRef(false);
  useEffect(() => {
    if (!ready.current) return;
    try { sessionStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value]);
  useEffect(() => {
    try { const s = sessionStorage.getItem(key); if (s !== null) setValue(JSON.parse(s)); } catch {}
    ready.current = true;
  }, [key]);
  return [value, setValue] as const;
}

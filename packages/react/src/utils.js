import { useCallback, useEffect, useRef, useState } from "react";

export function cx(...parts) {
  return parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
}

/** Controlled / uncontrolled value hook. */
export function useControllable(controlled, defaultValue, onChange) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const isControlled = controlled !== undefined;
  const value = isControlled ? controlled : uncontrolled;
  const setValue = useCallback((next) => {
    const v = typeof next === "function" ? next(isControlled ? controlled : uncontrolled) : next;
    if (!isControlled) setUncontrolled(v);
    onChange?.(v);
  }, [isControlled, controlled, uncontrolled, onChange]);
  return [value, setValue];
}

/**
 * Mount a core script once per element. Strict Mode safe:
 * cleanup runs destroy, then effect remounts cleanly.
 */
export function useDsMount(ref, mountFn, deps = []) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof mountFn !== "function") return undefined;
    const api = mountFn(el);
    return () => {
      api?.destroy?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function omit(obj, keys) {
  const out = { ...obj };
  for (const k of keys) delete out[k];
  return out;
}

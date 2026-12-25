import { createElement as h, useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import { icon as makeIcon, ICON_SWAP } from "../../../src/components/icons.js";
import { playIconMotion, swapIcon, toggleIconSwap, mountIconMotion } from "../../../src/components/icon-motion.js";
import { cx } from "./utils.js";

const VALID_SIZES = new Set([16, 18, 20]);

/**
 * Icon. Sizes 16 | 18 | 20. Hover / keyboard focus plays motion via document-level listeners
 * from mountIconMotion (call once near root) or per-icon play on focus.
 * For bell/folder state: pass swapTarget or call ref.toggleSwap().
 */
export const Icon = forwardRef(function Icon(props, ref) {
  const {
    name,
    size = 18,
    className,
    title,
    swapTarget,
    playOnFocus = true,
    ...rest
  } = props;
  const hostRef = useRef(null);
  const s = VALID_SIZES.has(Number(size)) ? Number(size) : 18;

  useImperativeHandle(ref, () => ({
    el: () => hostRef.current?.querySelector("svg.ds-icon"),
    play: () => {
      const svg = hostRef.current?.querySelector("svg.ds-icon");
      if (svg) playIconMotion(svg);
    },
    swap: (target, opts) => {
      const svg = hostRef.current?.querySelector("svg.ds-icon");
      if (svg) swapIcon(svg, target, opts);
    },
    toggleSwap: () => {
      const svg = hostRef.current?.querySelector("svg.ds-icon");
      if (svg) toggleIconSwap(svg);
    },
  }));

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !name) return undefined;
    host.replaceChildren();
    const svg = makeIcon(name, s);
    if (!svg) return undefined;
    if (className) svg.classList.add(...className.split(/\s+/).filter(Boolean));
    if (title) svg.setAttribute("aria-label", title);
    if (swapTarget) svg.dataset.swapTarget = swapTarget;
    else if (ICON_SWAP[name]) svg.dataset.swapTarget = ICON_SWAP[name];
    host.appendChild(svg);

    const onFocus = () => {
      if (playOnFocus) playIconMotion(svg);
    };
    if (playOnFocus) svg.addEventListener("focus", onFocus);
    return () => {
      if (playOnFocus) svg.removeEventListener("focus", onFocus);
      host.replaceChildren();
    };
  }, [name, s, className, title, swapTarget, playOnFocus]);

  return h("span", {
    ...rest,
    ref: hostRef,
    className: cx("ds-icon-host", rest.className),
    "data-icon": name,
    "data-size": String(s),
    style: { display: "inline-flex", lineHeight: 0, ...(rest.style || {}) },
  });
});

/**
 * Ensure icon hover/focus motion is mounted.
 * icons.js already mounts listeners on document.documentElement at import time.
 * Never destroy that page-level binding — doing so would break examples and other icons.
 * Only scoped roots (non-document elements) get a destroy on unmount.
 */
export function useIconMotion(rootRef) {
  useEffect(() => {
    const root = rootRef?.current;
    if (!root || root === document || root === document.documentElement) {
      mountIconMotion(); // idempotent; keep page-level listeners
      return undefined;
    }
    const api = mountIconMotion(root);
    return () => api?.destroy?.();
  }, [rootRef]);
}

export { playIconMotion, swapIcon, toggleIconSwap, ICON_SWAP };

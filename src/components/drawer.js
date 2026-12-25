/** Drawer overlays content; host uses overflow:hidden so left content does not jump. */
import { bindOnce } from "./bind.js";

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function mountDrawer(host) {
  return bindOnce(host, "drawer", ({ on }) => {
  const panel = host.querySelector("[data-drawer]");
  const backdrop = host.querySelector("[data-drawer-backdrop]");
  let open = false;
  let triggerEl = null;

  function setOpen(v, { restoreFocus = false } = {}) {
    open = v;
    if (!panel) return;
    panel.dataset.open = v ? "true" : "false";
    panel.setAttribute("aria-hidden", v ? "false" : "true");
    if (backdrop) backdrop.style.opacity = v ? "1" : "0";
    if (backdrop) backdrop.style.pointerEvents = v ? "auto" : "none";
    if (v) {
      const target = panel.querySelector("[data-drawer-close]") || panel.querySelector(FOCUSABLE);
      target?.focus({ preventScroll: true });
    } else if (restoreFocus && triggerEl) {
      const el = triggerEl;
      triggerEl = null;
      el.focus({ preventScroll: true });
    }
  }

  setOpen(false);

  host.querySelectorAll("[data-drawer-open]").forEach((btn) => {
    on(btn, "click", () => {
      triggerEl = btn;
      const side = btn.getAttribute("data-drawer-open") || "right";
      panel.classList.remove("ds-drawer-right", "ds-drawer-bottom");
      panel.classList.add(side === "bottom" ? "ds-drawer-bottom" : "ds-drawer-right");
      setOpen(true);
    });
  });

  host.querySelectorAll("[data-drawer-close]").forEach((btn) =>
    on(btn, "click", () => setOpen(false, { restoreFocus: true }))
  );
  if (backdrop) on(backdrop, "click", () => setOpen(false, { restoreFocus: true }));

  on(document, "keydown", (e) => {
    if (!open) return;
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false, { restoreFocus: true });
      return;
    }
    if (e.key === "Tab") {
      const focusables = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => !el.hidden);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus({ preventScroll: true });
      }
    }
  });

  return {
    open: () => setOpen(true),
    close: () => setOpen(false, { restoreFocus: true }),
  };
  });
}

/** Drawer overlays content; host uses overflow:hidden so left content does not jump. */
export function mountDrawer(host) {
  const panel = host.querySelector("[data-drawer]");
  const backdrop = host.querySelector("[data-drawer-backdrop]");
  let open = false;
  function setOpen(v) {
    open = v;
    panel.dataset.open = v ? "true" : "false";
    if (backdrop) backdrop.style.opacity = v ? "1" : "0";
    if (backdrop) backdrop.style.pointerEvents = v ? "auto" : "none";
  }
  setOpen(false);
  host.querySelectorAll("[data-drawer-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const side = btn.getAttribute("data-drawer-open") || "right";
      panel.classList.remove("ds-drawer-right", "ds-drawer-bottom");
      panel.classList.add(side === "bottom" ? "ds-drawer-bottom" : "ds-drawer-right");
      setOpen(true);
    });
  });
  host.querySelectorAll("[data-drawer-close]").forEach((btn) => btn.addEventListener("click", () => setOpen(false)));
  backdrop?.addEventListener("click", () => setOpen(false));
  return { open: () => setOpen(true), close: () => setOpen(false) };
}

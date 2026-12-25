/** Keep notification and popconfirm panels inside the viewport safe margin. */
const SEL = ".ds-notif-panel, .ds-popconfirm-panel";

export function fitOverlay(panel) {
  if (!panel) return;
  if (panel.hidden) {
    panel.style.translate = "";
    panel.style.maxWidth = "";
    return;
  }
  panel.style.translate = "0px 0px";
  panel.style.maxWidth = "";
  const margin = window.innerWidth < 640 ? 16 : 24;
  const limit = Math.max(0, window.innerWidth - margin * 2);
  let rect = panel.getBoundingClientRect();
  if (limit > 0 && rect.width > limit) {
    panel.style.maxWidth = `${limit}px`;
    rect = panel.getBoundingClientRect();
  }
  let dx = 0;
  if (rect.left < margin) dx = margin - rect.left;
  else if (rect.right > window.innerWidth - margin) dx = window.innerWidth - margin - rect.right;
  panel.style.translate = dx ? `${Math.round(dx)}px 0px` : "";
}

function fitAll() {
  document.querySelectorAll(SEL).forEach(fitOverlay);
}

let started = false;
export function startOverlayFit() {
  if (started || typeof document === "undefined") return;
  started = true;
  const observer = new MutationObserver(fitAll);
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["hidden"],
  });
  window.addEventListener("resize", fitAll);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fitAll);
  else fitAll();
}

startOverlayFit();

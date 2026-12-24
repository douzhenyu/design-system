import { mountSlider } from "../src/components/slider.js";
import { mountDrawer } from "../src/components/drawer.js";
import { mountToolbar } from "../src/components/toolbar.js";
import { icon } from "../src/components/icons.js";
import {
  mountPillGroup, mountSwitch, mountCheckbox, mountRadioGroup, mountSelect, mountTabs,
  mountAccordion, mountTree, mountNumberInput, mountTagInput, mountOtp, mountDatePicker,
  mountTimePicker, mountCommandPalette, mountNotification, mountPopconfirm, mountHoverCard,
  mountUpload, mountComposer, mountApproval, mountDialog, mountSteps,
  mountCodeBlock, mountChart, mountStreamingText,
} from "../src/components/interactions.js";

// Theme + reduced motion
const rootHtml = document.documentElement;
const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const reducedToggle = document.getElementById("reducedToggle");
themeToggle?.addEventListener("change", () => {
  rootHtml.setAttribute("data-theme", themeToggle.checked ? "light" : "dark");
});
function applyReduced(on) {
  body.classList.toggle("ds-reduced", on);
}
reducedToggle?.addEventListener("change", () => applyReduced(reducedToggle.checked));
if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
  if (reducedToggle) reducedToggle.checked = true;
  applyReduced(true);
}

// Hydrate icon placeholders
document.querySelectorAll("[data-icon]").forEach((el) => {
  if (el.tagName === "BUTTON" || el.tagName === "SPAN") {
    const name = el.getAttribute("data-icon");
    const size = Number(el.getAttribute("data-size") || 18);
    const svg = icon(name, size);
    const rot = el.getAttribute("data-rotate");
    if (rot) svg.style.transform = "rotate(" + rot + "deg)";
    if (el.tagName === "SPAN" && el.childNodes.length === 0 && !el.className) el.replaceWith(svg);
    else el.appendChild(svg);
  }
});

// Card toggle
document.querySelectorAll("[data-card-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const on = btn.getAttribute("aria-pressed") === "true";
    btn.setAttribute("aria-pressed", on ? "false" : "true");
  });
});

// List selection
document.querySelectorAll("[data-list]").forEach((list) => {
  list.querySelectorAll(".ds-list-row").forEach((row) => {
    row.addEventListener("click", () => {
      list.querySelectorAll(".ds-list-row").forEach((r) => {
        const sel = r === row;
        r.setAttribute("aria-selected", sel ? "true" : "false");
        const led = r.querySelector(".ds-led");
        if (led) led.className = "ds-led ds-led-" + (sel ? "on" : "off");
      });
    });
  });
});

document.querySelectorAll("[data-nav]").forEach((nav) => {
  mountPillGroup(nav, { itemSel: ".ds-nav-item", selectedAttr: "aria-selected", pillClass: "ds-nav-pill" });
});
document.querySelectorAll("[data-seg-group]").forEach((g) => {
  mountPillGroup(g, { itemSel: ".ds-seg", selectedAttr: "aria-checked", pillClass: "ds-seg-pill" });
});
document.querySelectorAll("[data-switch]").forEach(mountSwitch);
document.querySelectorAll("[data-check]").forEach(mountCheckbox);
document.querySelectorAll("[data-radios]").forEach(mountRadioGroup);
document.querySelectorAll("[data-select]").forEach(mountSelect);
document.querySelectorAll("[data-tabs]").forEach(mountTabs);
document.querySelectorAll("[data-accordion]").forEach(mountAccordion);
document.querySelectorAll("[data-tree]").forEach(mountTree);
document.querySelectorAll("[data-numfield]").forEach(mountNumberInput);
document.querySelectorAll("[data-tagbox]").forEach(mountTagInput);
document.querySelectorAll("[data-otp]").forEach(mountOtp);
document.querySelectorAll("[data-datepicker]").forEach(mountDatePicker);
document.querySelectorAll("[data-timepicker]").forEach(mountTimePicker);
document.querySelectorAll("[data-command]").forEach(mountCommandPalette);
document.querySelectorAll("[data-notification]").forEach(mountNotification);
document.querySelectorAll("[data-popconfirm]").forEach(mountPopconfirm);
document.querySelectorAll("[data-hovercard]").forEach(mountHoverCard);
document.querySelectorAll("[data-upload]").forEach(mountUpload);
document.querySelectorAll("[data-composer]").forEach(mountComposer);
document.querySelectorAll("[data-approval]").forEach(mountApproval);
document.querySelectorAll("[data-dialog-stage]").forEach(mountDialog);
document.querySelectorAll("[data-steps]").forEach(mountSteps);
document.querySelectorAll("[data-slider-root]").forEach((el) => mountSlider(el, { value: 40 }));
document.querySelectorAll("[data-drawer-host]").forEach((el) => mountDrawer(el));
document.querySelectorAll("[data-toolbar]").forEach((el) => mountToolbar(el));

// Popover
document.querySelectorAll("[data-popover]").forEach((root) => {
  const btn = root.querySelector("[data-popover-open]");
  const menu = root.querySelector(".ds-menu");
  btn?.addEventListener("click", () => { menu.hidden = !menu.hidden; });
  document.addEventListener("click", (e) => { if (!root.contains(e.target)) menu.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu && !menu.hidden) {
      menu.hidden = true;
      btn?.focus({ preventScroll: true });
    }
  });
});

// Trace toggle
document.querySelectorAll("[data-trace]").forEach((root) => {
  const btn = root.querySelector("[data-trace-toggle]");
  const body = root.querySelector(".ds-trace-body");
  btn?.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", open ? "false" : "true");
    if (body) body.hidden = open;
  });
});

// Toast dismiss
document.querySelectorAll(".ds-toast-x").forEach((btn) => {
  btn.addEventListener("click", () => btn.closest(".ds-toast")?.remove());
});

console.info("[design-system] examples ready");

document.querySelectorAll("[data-code-block]").forEach(mountCodeBlock);
document.querySelectorAll("[data-chart]").forEach(mountChart);

// Streaming text demo
document.querySelectorAll("[data-stream-demo]").forEach((demo) => {
  const stream = demo.querySelector("[data-stream]");
  const ctl = mountStreamingText(stream, ["正在把", "组件样式", "收进", "各自的 CSS 文件", "，再逐个", "对照规范。"]);
  demo.querySelector("[data-stream-replay]")?.addEventListener("click", () => ctl.play());
});

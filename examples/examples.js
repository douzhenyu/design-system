import { mountSlider } from "../src/components/slider.js";
import { mountDrawer } from "../src/components/drawer.js";
import { mountToolbar } from "../src/components/toolbar.js";
import { icon, toggleIconSwap } from "../src/components/icons.js";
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

// Icon showcase: bell and folder switch state on click or Enter/Space
const SWAP_LABEL = { bell: "通知，点击切换关闭状态", "bell-off": "通知已关闭，点击恢复", folder: "文件夹，点击切换打开状态", "folder-open": "文件夹已打开，点击收起" };
document.querySelectorAll(".ex-icon-swap").forEach((cell) => {
  const toggle = () => {
    const svg = cell.querySelector("svg[data-icon]");
    if (!svg) return;
    const next = toggleIconSwap(svg);
    const name = next.getAttribute("data-icon");
    const text = [...cell.children].find((el) => el.tagName === "SPAN" && !el.className && !el.hasAttribute("data-icon-swap"));
    if (text) text.textContent = name;
    const label = cell.querySelector(".ex-icon-label");
    if (label) label.textContent = { bell: "通知", "bell-off": "通知关闭", folder: "文件夹", "folder-open": "打开的文件夹" }[name] || label.textContent;
    cell.setAttribute("aria-pressed", name.endsWith("-off") || name.endsWith("-open") ? "true" : "false");
    cell.setAttribute("aria-label", SWAP_LABEL[name] || name);
  };
  cell.addEventListener("click", toggle);
  cell.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
  });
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

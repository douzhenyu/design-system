import { mountKuro } from "../src/components/kuro.js";
import { mountTerminal } from "../src/components/terminal.js";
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
function syncSwitchState(el, on) {
  if (!el) return;
  if (el.getAttribute("role") === "switch") el.setAttribute("aria-checked", on ? "true" : "false");
  else if ("checked" in el) el.checked = on;
}
function isSwitchOn(el) {
  if (!el) return false;
  return el.getAttribute("role") === "switch" ? el.getAttribute("aria-checked") === "true" : Boolean(el.checked);
}
themeToggle?.addEventListener("click", () => {
  requestAnimationFrame(() => {
    rootHtml.setAttribute("data-theme", isSwitchOn(themeToggle) ? "light" : "dark");
  });
});
function applyReduced(on) {
  body.classList.toggle("ds-reduced", on);
}
reducedToggle?.addEventListener("click", () => {
  requestAnimationFrame(() => applyReduced(isSwitchOn(reducedToggle)));
});
if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
  syncSwitchState(reducedToggle, true);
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

// Layout preview: skeleton kind, simulated width, sidebar collapse, overlay drawers
document.querySelectorAll("[data-layout-demo]").forEach((demo) => {
  const shellEl = demo.querySelector("[data-layout-shell]");
  const stage = demo.querySelector("[data-layout-stage]");
  const status = demo.querySelector("[data-layout-status]");
  const collapseBtn = demo.querySelector("[data-layout-collapse]");
  const sideToggle = shellEl.querySelector("[data-layout-sidebar-toggle]");
  const inspToggle = shellEl.querySelector("[data-layout-inspector-toggle]");
  const checked = (sel) => demo.querySelector(sel + ' [aria-checked="true"]')?.getAttribute("data-value");
  function update() {
    const kind = checked("[data-layout-kind]") || "three";
    const width = checked("[data-layout-width]") || "auto";
    shellEl.classList.toggle("ds-shell-single", kind === "single");
    shellEl.classList.toggle("ds-shell-no-inspector", kind === "two");
    stage.style.width = width === "auto" ? "100%" : width + "px";
    requestAnimationFrame(() => {
      const w = Math.round(shellEl.getBoundingClientRect().width);
      const band = w >= 1600 ? "xl" : w >= 1280 ? "lg" : w >= 960 ? "md" : w >= 640 ? "sm" : "紧凑";
      const side = kind === "single" ? "无侧栏" : w < 640 ? "侧栏为左侧抽屉" : (w < 960 || shellEl.classList.contains("ds-shell-sidebar-collapsed")) ? "侧栏折叠 56" : "侧栏 240";
      const insp = kind !== "three" ? "无检查器" : w < 1280 ? "检查器为右侧抽屉" : "检查器 320";
      if (status) status.textContent = "骨架宽度 " + w + " · 档位 " + band + " · " + side + " · " + insp;
    });
  }
  demo.querySelectorAll("[data-layout-kind] .ds-seg, [data-layout-width] .ds-seg").forEach((b) => b.addEventListener("click", update));
  collapseBtn?.addEventListener("click", () => {
    const on = collapseBtn.getAttribute("aria-pressed") !== "true";
    collapseBtn.setAttribute("aria-pressed", on ? "true" : "false");
    collapseBtn.textContent = on ? "展开侧栏" : "折叠侧栏";
    shellEl.classList.toggle("ds-shell-sidebar-collapsed", on);
    update();
  });
  sideToggle?.addEventListener("click", () => {
    const on = shellEl.classList.toggle("ds-shell-sidebar-open");
    sideToggle.setAttribute("aria-expanded", on ? "true" : "false");
  });
  inspToggle?.addEventListener("click", () => {
    const on = shellEl.classList.toggle("ds-shell-inspector-open");
    inspToggle.setAttribute("aria-expanded", on ? "true" : "false");
  });
  shellEl.querySelectorAll(".ds-shell-nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      shellEl.querySelectorAll(".ds-shell-nav-item").forEach((x) => x.removeAttribute("aria-current"));
      item.setAttribute("aria-current", "page");
      shellEl.classList.remove("ds-shell-sidebar-open");
    });
  });
  window.addEventListener("resize", update);
  update();
});

// Terminal / Log
const terminals = new Map();
document.querySelectorAll("[data-term]").forEach((el) => {
  const ctl = mountTerminal(el);
  terminals.set(el.id, ctl);
  el.querySelector("[data-term-stop]")?.addEventListener("click", () => {
    if (el.getAttribute("data-state") === "running") ctl.setState("done");
  });
  el.querySelector("[data-term-download]")?.addEventListener("click", () => {
    const text = [...el.querySelectorAll(".ds-term-line")].map((l) => l.textContent).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = el.querySelector(".ds-term-title")?.textContent || "log.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  });
});
const liveTerm = terminals.get("term-live");
const liveRoot = document.getElementById("term-live");
const liveSeed = liveRoot ? liveRoot.querySelector("[data-term-lines]").innerHTML : "";
const extraLines = [
  { time: "10:17:04", level: "run", text: "检查组件样式" },
  { time: "10:17:05", level: "ok", text: "间距都在阶梯上" },
  { time: "10:17:05", text: "检查图标" },
  { time: "10:17:06", level: "info", text: "图标已接入" },
  { time: "10:17:06", level: "run", text: "生成预览" },
  { time: "10:17:07", level: "ok", text: "预览已更新" },
];
let extraAt = 0;
let liveTimer = 0;
function nextLiveLine() {
  if (!liveTerm) return;
  liveTerm.append(extraLines[extraAt % extraLines.length]);
  extraAt += 1;
}
function replayLive() {
  if (!liveTerm || !liveRoot) return;
  clearInterval(liveTimer);
  liveRoot.querySelector("[data-term-lines]").innerHTML = liveSeed;
  extraAt = 0;
  liveTerm.setState("running");
  liveTerm.follow();
  liveTimer = setInterval(() => {
    nextLiveLine();
    if (extraAt >= extraLines.length) {
      clearInterval(liveTimer);
      liveTerm.setState("done");
    }
  }, 900);
}
document.querySelector("[data-term-append]")?.addEventListener("click", () => {
  if (!liveTerm || !liveRoot) return;
  if (liveRoot.getAttribute("data-state") !== "running") liveTerm.setState("running");
  nextLiveLine();
});
document.querySelector("[data-term-replay]")?.addEventListener("click", replayLive);
const pausedRoot = document.getElementById("term-paused");
if (pausedRoot) pausedRoot.querySelector(".ds-term-body").scrollTop = 0;

// Kuro skeletal character demos
document.querySelectorAll("[data-kuro-demo]").forEach((demo) => {
  const host = demo.querySelector("[data-kuro-host]");
  if (!host || host.dataset.kuroMounted === "1") return;
  host.dataset.kuroMounted = "1";
  const kuro = mountKuro(host, { status: "idle", size: 176, showRig: false, interactive: true });
  const statusBtns = [...demo.querySelectorAll("[data-kuro-status]")];
  const poseBtns = [...demo.querySelectorAll("[data-kuro-pose]")];
  const rigSwitch = demo.querySelector("[data-kuro-rig]");
  const pokeBtn = demo.querySelector("[data-kuro-poke]");

  statusBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const s = btn.getAttribute("data-kuro-status");
      kuro.setStatus(s);
      statusBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      poseBtns.forEach((b) => b.setAttribute("aria-pressed", "false"));
    });
  });

  poseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.getAttribute("data-kuro-pose");
      kuro.setPose(p);
      poseBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      statusBtns.forEach((b) => b.setAttribute("aria-pressed", "false"));
    });
  });

  rigSwitch?.addEventListener("click", () => {
    requestAnimationFrame(() => {
      kuro.setShowRig(rigSwitch.getAttribute("aria-checked") === "true");
    });
  });

  pokeBtn?.addEventListener("click", () => kuro.poke());
});

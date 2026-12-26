import { bindOnce } from "./bind.js";
import "./overlay-fit.js";
import { swapIcon } from "./icon-motion.js";
import { icon, iconHTML } from "./icons.js";
import { ledHTML } from "./_shared.js";

function reduced(root) {
  return document.documentElement.classList.contains("ds-reduced")
    || root?.closest?.(".ds")?.classList.contains("ds-reduced")
    || window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
}

/** Sliding pill for nav / segmented / tabs */
export function mountPillGroup(root, { itemSel, selectedAttr = "aria-selected", pillClass = "ds-nav-pill", onChange } = {}) {
  return bindOnce(root, "mountPillGroup", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  let pill = root.querySelector("." + pillClass.split(" ").join("."));
  if (!pill) {
    pill = document.createElement("span");
    pill.className = pillClass;
    pill.setAttribute("aria-hidden", "true");
    root.insertBefore(pill, root.firstChild);
  }
  const items = () => [...root.querySelectorAll(itemSel)];
  function layout(animate) {
    const sel = items().find((el) => el.getAttribute(selectedAttr) === "true") || items()[0];
    if (!sel) return;
    const pr = root.getBoundingClientRect();
    const sr = sel.getBoundingClientRect();
    const left = sr.left - pr.left;
    const width = sr.width;
    if (!animate || reduced(root)) pill.style.transition = "none";
    else pill.style.transition = "";
    pill.style.left = left + "px";
    pill.style.width = width + "px";
  }
  items().forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      items().forEach((b) => b.setAttribute(selectedAttr, b === btn ? "true" : "false"));
      layout(true);
      onChange?.(btn);
    }, { signal: __dsAc.signal });
  });
  layout(false);
  window.addEventListener("resize", () => layout(false), { signal: __dsAc.signal });
  return { layout };
  });
}

export function mountSwitch(btn) {
  btn.addEventListener("click", () => {
    if (btn.disabled) return;
    const on = btn.getAttribute("aria-checked") === "true";
    btn.setAttribute("aria-checked", on ? "false" : "true");
  });
}

export function mountCheckbox(btn) {
  btn.addEventListener("click", () => {
    if (btn.disabled) return;
    const cur = btn.getAttribute("aria-checked");
    const next = cur === "true" ? "false" : cur === "mixed" ? "true" : "true";
    btn.setAttribute("aria-checked", next === "false" ? "false" : "true");
    btn.innerHTML = next === "true"
      ? '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.3l2.6 2.6L11 4.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : "";
  });
}

export function mountRadioGroup(root) {
  const radios = [...root.querySelectorAll(".ds-radio")];
  radios.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      radios.forEach((r) => r.setAttribute("aria-checked", r === btn ? "true" : "false"));
    });
  });
}

export function mountSelect(root) {
  return bindOnce(root, "mountSelect", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const trigger = root.querySelector(".ds-select-trigger");
  const menu = root.querySelector(".ds-select-menu");
  if (!trigger || !menu) return;
  const label = trigger.querySelector("[data-select-label]");
  function setOpen(v) {
    trigger.setAttribute("aria-expanded", v ? "true" : "false");
    menu.hidden = !v;
  }
  trigger.addEventListener("click", () => {
    if (trigger.disabled) return;
    setOpen(menu.hidden);
  }, { signal: __dsAc.signal });
  menu.querySelectorAll(".ds-option").forEach((opt) => {
    opt.addEventListener("click", () => {
      if (opt.disabled) return;
      menu.querySelectorAll(".ds-option").forEach((o) => o.setAttribute("aria-selected", o === opt ? "true" : "false"));
      if (label) label.textContent = opt.textContent.trim();
      setOpen(false);
    }, { signal: __dsAc.signal });
  });
  document.addEventListener("click", (e) => {
    if (!root.contains(e.target)) setOpen(false);
  }, { signal: __dsAc.signal });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  }, { signal: __dsAc.signal });

  return {};
  });
}

export function mountTabs(root) {
  return bindOnce(root, "mountTabs", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];
  const list = root.querySelector(".ds-tabs") || root;
  mountPillGroup(list, {
    itemSel: '[role="tab"]',
    selectedAttr: "aria-selected",
    pillClass: "ds-tab-ink",
    onChange: (tab) => {
      const id = tab.getAttribute("aria-controls");
      panels.forEach((p) => { p.hidden = p.id !== id; });
    },
  });

  return {};
  });
}

export function mountAccordion(root) {
  return bindOnce(root, "mountAccordion", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  root.querySelectorAll(".ds-acc-item").forEach((item) => {
    const head = item.querySelector(".ds-acc-head");
    const panel = item.querySelector(".ds-acc-panel");
    if (!head || !panel) return;
    head.addEventListener("click", () => {
      if (head.disabled) return;
      const open = head.getAttribute("aria-expanded") === "true";
      head.setAttribute("aria-expanded", open ? "false" : "true");
      panel.hidden = open;
    }, { signal: __dsAc.signal });
  });

  return {};
  });
}

// Directory rows show folder when collapsed and folder-open when expanded.
function treeFolderIcon(row) {
  const node = row?.querySelector(":scope > .ds-tree-node");
  return node?.querySelector(':scope > svg[data-icon^="folder"], :scope > [data-icon-swap] > svg[data-icon^="folder"]') || null;
}

function swapTreeFolder(row, open, animate = true) {
  const svg = treeFolderIcon(row);
  if (!svg) return;
  const name = svg.getAttribute("data-icon");
  if (name !== "folder" && name !== "folder-open") return;
  const want = open ? "folder-open" : "folder";
  if (name !== want) swapIcon(svg, want, { animate });
}

export function mountTree(root) {
  return bindOnce(root, "mountTree", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  root.querySelectorAll("[data-tree-toggle]").forEach((btn) => {
    swapTreeFolder(btn.closest(".ds-tree-row"), btn.getAttribute("aria-expanded") === "true", false);
  });
  root.querySelectorAll("[data-tree-toggle]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const row = btn.closest(".ds-tree-row");
      const kids = row?.parentElement?.querySelector(":scope > .ds-tree-children");
      if (!kids) return;
      const open = !kids.hidden;
      kids.hidden = open;
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      btn.setAttribute("aria-label", open ? "展开" : "收起");
      swapTreeFolder(row, !open);
    }, { signal: __dsAc.signal });
  });
  root.querySelectorAll(".ds-tree-node").forEach((node) => {
    node.addEventListener("click", () => {
      if (node.getAttribute("aria-disabled") === "true") return;
      root.querySelectorAll(".ds-tree-node").forEach((n) => n.setAttribute("aria-selected", n === node ? "true" : "false"));
    }, { signal: __dsAc.signal });
  });

  return {};
  });
}

export function mountNumberInput(root) {
  return bindOnce(root, "mountNumberInput", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const input = root.querySelector("input");
  const min = Number(root.getAttribute("data-min") ?? input?.min ?? 0);
  const max = Number(root.getAttribute("data-max") ?? input?.max ?? 999);
  const step = Number(root.getAttribute("data-step") ?? input?.step ?? 1);
  function clamp(v) { return Math.min(max, Math.max(min, v)); }
  root.querySelector("[data-num-dec]")?.addEventListener("click", () => {
    if (root.classList.contains("ds-disabled") || input.disabled) return;
    input.value = String(clamp(Number(input.value || 0) - step));
  }, { signal: __dsAc.signal });
  root.querySelector("[data-num-inc]")?.addEventListener("click", () => {
    if (root.classList.contains("ds-disabled") || input.disabled) return;
    input.value = String(clamp(Number(input.value || 0) + step));
  }, { signal: __dsAc.signal });

  return {};
  });
}

export function mountTagInput(root) {
  return bindOnce(root, "mountTagInput", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const box = root.classList.contains("ds-tagbox") ? root : root.querySelector(".ds-tagbox");
  const input = box?.querySelector("input");
  if (!box || !input) return;
  function addTag(text) {
    const t = text.trim();
    if (!t) return;
    const tag = document.createElement("span");
    tag.className = "ds-tag ds-tag-neutral";
    tag.innerHTML = '<span>' + t + '</span><button type="button" class="ds-tag-x" aria-label="移除">' + iconHTML("close", 16) + '</button>';
    tag.querySelector(".ds-tag-x").addEventListener("click", () => tag.remove(), { signal: __dsAc.signal });
    box.insertBefore(tag, input);
    input.value = "";
  }
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(input.value.replace(/,/g, ""));
    } else if (e.key === "Backspace" && !input.value) {
      const tags = box.querySelectorAll(".ds-tag");
      tags[tags.length - 1]?.remove();
    }
  }, { signal: __dsAc.signal });
  box.addEventListener("click", () => input.focus(), { signal: __dsAc.signal });

  return {};
  });
}

export function mountOtp(root) {
  return bindOnce(root, "mountOtp", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const inputs = [...root.querySelectorAll(".ds-otp")];
  const hint = root.querySelector(".ds-otp-hint");
  let state = "idle";
  let timer = null;
  function setState(s, msg) {
    state = s;
    inputs.forEach((inp) => {
      inp.classList.toggle("ds-error", s === "error");
      // cells themselves never turn green on success
    });
    if (!hint) return;
    hint.className = "ds-otp-hint" + (s === "ok" ? " ds-ok" : s === "error" ? " ds-error" : s === "checking" ? " ds-info" : "");
    const led = s === "checking" ? "info" : s === "ok" ? "success" : s === "error" ? "alert" : null;
    hint.innerHTML = (led ? ledHTML(led) : "") + (msg || "");
  }
  function verify() {
    if (inputs.some((i) => !i.value)) return;
    setState("checking", "正在校验");
    clearTimeout(timer);
    timer = setTimeout(() => {
      const code = inputs.map((i) => i.value).join("");
      if (code === "123456") setState("ok", "验证通过");
      else setState("error", "验证码不正确，请重新输入");
    }, 900);
  }
  function focusAt(i) { inputs[Math.max(0, Math.min(inputs.length - 1, i))]?.focus(); }
  inputs.forEach((inp, i) => {
    inp.addEventListener("focus", () => inp.select(), { signal: __dsAc.signal });
    inp.addEventListener("input", () => {
      const digits = inp.value.replace(/\D/g, "");
      if (digits.length > 1) {
        for (let k = 0; k < digits.length && i + k < inputs.length; k++) inputs[i + k].value = digits[k];
        focusAt(i + digits.length);
        setState("idle", "");
        verify();
        return;
      }
      inp.value = digits.slice(-1);
      setState("idle", "");
      if (digits) focusAt(i + 1);
      verify();
    }, { signal: __dsAc.signal });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Backspace") {
        e.preventDefault();
        if (inp.value) inp.value = "";
        else if (i > 0) { inputs[i - 1].value = ""; focusAt(i - 1); }
        setState("idle", "");
      } else if (e.key === "ArrowLeft") { e.preventDefault(); focusAt(i - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); focusAt(i + 1); }
    }, { signal: __dsAc.signal });
  });
  root.querySelector("[data-otp-clear]")?.addEventListener("click", () => {
    inputs.forEach((i) => (i.value = ""));
    setState("idle", "");
    focusAt(0);
  }, { signal: __dsAc.signal });

  return {};
  });
}

function monthCells(y, m) {
  // Monday-first calendar, always 6 rows
  const first = new Date(y, m, 1);
  const lead = (first.getDay() + 6) % 7;
  const start = new Date(y, m, 1 - lead);
  const cells = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    cells.push({ y: d.getFullYear(), m: d.getMonth(), d: d.getDate(), inMonth: d.getMonth() === m });
  }
  return cells;
}
function dayKey(c) {
  return c.y + "-" + String(c.m + 1).padStart(2, "0") + "-" + String(c.d).padStart(2, "0");
}

export function mountDatePicker(root) {
  return bindOnce(root, "mountDatePicker", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const trigger = root.querySelector(".ds-date-trigger");
  const panel = root.querySelector(".ds-date-panel");
  const grid = root.querySelector(".ds-date-grid");
  const label = root.querySelector(".ds-date-month-label");
  const valueEl = root.querySelector("[data-date-value]");
  if (!trigger || !panel || !grid) return;
  const today = new Date();
  let ym = { y: today.getFullYear(), m: today.getMonth() };
  let selected = null;
  const mode = root.getAttribute("data-mode") || "single";
  let rangeStart = null, rangeEnd = null;

  function setOpen(v) {
    trigger.setAttribute("aria-expanded", v ? "true" : "false");
    panel.hidden = !v;
  }
  function render() {
    label.textContent = ym.y + " 年 " + (ym.m + 1) + " 月";
    grid.innerHTML = "";
    monthCells(ym.y, ym.m).forEach((cell) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ds-day ds-focus";
      btn.textContent = String(cell.d);
      btn.disabled = !cell.inMonth;
      const k = dayKey(cell);
      const isToday = dayKey({ y: today.getFullYear(), m: today.getMonth(), d: today.getDate() }) === k;
      if (isToday) btn.classList.add("ds-today");
      let isSel = false, inRange = false;
      if (mode === "single") isSel = selected && dayKey(selected) === k;
      else {
        isSel = (rangeStart && dayKey(rangeStart) === k) || (rangeEnd && dayKey(rangeEnd) === k);
        if (rangeStart && rangeEnd) {
          const a = dayKey(rangeStart), b = dayKey(rangeEnd);
          inRange = k > a && k < b;
        }
      }
      if (isSel) btn.setAttribute("aria-pressed", "true");
      else btn.setAttribute("aria-pressed", "false");
      if (inRange) btn.classList.add("ds-in-range");
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (mode === "single") {
          selected = cell;
          if (valueEl) { valueEl.textContent = dayKey(cell); valueEl.classList.remove("ds-ph"); }
          setOpen(false);
        } else {
          if (!rangeStart || (rangeStart && rangeEnd)) {
            rangeStart = cell;
            rangeEnd = null;
            if (valueEl) {
              valueEl.textContent = dayKey(rangeStart);
              valueEl.classList.remove("ds-ph");
            }
          }
          else {
            if (dayKey(cell) < dayKey(rangeStart)) { rangeEnd = rangeStart; rangeStart = cell; }
            else rangeEnd = cell;
            if (valueEl) {
              valueEl.textContent = dayKey(rangeStart) + " → " + dayKey(rangeEnd);
              valueEl.classList.remove("ds-ph");
            }
            setOpen(false);
          }
        }
        render();
      }, { signal: __dsAc.signal });
      grid.appendChild(btn);
    });
  }
  trigger.addEventListener("click", () => {
    if (trigger.disabled) return;
    setOpen(panel.hidden);
  }, { signal: __dsAc.signal });
  root.querySelector('[data-date-shift="-1"]')?.addEventListener("click", () => {
    ym = { y: ym.m === 0 ? ym.y - 1 : ym.y, m: ym.m === 0 ? 11 : ym.m - 1 };
    render();
  }, { signal: __dsAc.signal });
  root.querySelector('[data-date-shift="1"]')?.addEventListener("click", () => {
    ym = { y: ym.m === 11 ? ym.y + 1 : ym.y, m: ym.m === 11 ? 0 : ym.m + 1 };
    render();
  }, { signal: __dsAc.signal });
  document.addEventListener("click", (e) => { if (!root.contains(e.target)) setOpen(false); }, { signal: __dsAc.signal });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); }, { signal: __dsAc.signal });
  render();

  return {};
  });
}

export function mountTimePicker(root) {
  return bindOnce(root, "mountTimePicker", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const trigger = root.querySelector(".ds-time-trigger");
  const panel = root.querySelector(".ds-time-panel");
  const valueEl = root.querySelector("[data-time-value]");
  if (!trigger || !panel) return;
  let hour = 14, minute = 30;
  function setOpen(v) {
    trigger.setAttribute("aria-expanded", v ? "true" : "false");
    panel.hidden = !v;
  }
  function sync() {
    const t = String(hour).padStart(2, "0") + ":" + String(minute).padStart(2, "0");
    if (valueEl) valueEl.textContent = t;
    panel.querySelectorAll("[data-hour]").forEach((b) => b.setAttribute("aria-selected", Number(b.getAttribute("data-hour")) === hour ? "true" : "false"));
    panel.querySelectorAll("[data-minute]").forEach((b) => b.setAttribute("aria-selected", Number(b.getAttribute("data-minute")) === minute ? "true" : "false"));
  }
  trigger.addEventListener("click", () => { if (!trigger.disabled) setOpen(panel.hidden); }, { signal: __dsAc.signal });
  panel.querySelectorAll("[data-hour]").forEach((b) => b.addEventListener("click", () => { hour = Number(b.getAttribute("data-hour")); sync(); }, { signal: __dsAc.signal }));
  panel.querySelectorAll("[data-minute]").forEach((b) => b.addEventListener("click", () => { minute = Number(b.getAttribute("data-minute")); sync(); setOpen(false); }, { signal: __dsAc.signal }));
  document.addEventListener("click", (e) => { if (!root.contains(e.target)) setOpen(false); }, { signal: __dsAc.signal });
  sync();

  return {};
  });
}

export function mountCommandPalette(host) {
  return bindOnce(host, "mountCommandPalette", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const openBtn = host.querySelector("[data-cmd-open]");
  const panel = host.querySelector(".ds-cmd-panel");
  const input = host.querySelector(".ds-cmd-search");
  const list = host.querySelector(".ds-cmd-list");
  if (!panel || !list) return;
  const items = [...list.querySelectorAll(".ds-cmd")];
  let triggerEl = null;
  function setOpen(v, { restoreFocus = false } = {}) {
    panel.hidden = !v;
    if (v) {
      input.value = "";
      filter("");
      input.focus({ preventScroll: true });
    } else if (restoreFocus) {
      (triggerEl || openBtn)?.focus({ preventScroll: true });
      triggerEl = null;
    }
  }
  function filter(q) {
    const qq = q.trim().toLowerCase();
    let first = null;
    items.forEach((it) => {
      const show = !qq || it.textContent.toLowerCase().includes(qq);
      it.hidden = !show;
      it.setAttribute("aria-selected", "false");
      if (show && !first) first = it;
    });
    if (first) first.setAttribute("aria-selected", "true");
    const empty = host.querySelector("[data-cmd-empty]");
    if (empty) empty.hidden = !!first;
  }
  function moveSelection(dir) {
    const visible = items.filter((it) => !it.hidden);
    if (!visible.length) return;
    const idx = visible.findIndex((it) => it.getAttribute("aria-selected") === "true");
    const next = (idx + dir + visible.length) % visible.length;
    visible.forEach((it, i) => it.setAttribute("aria-selected", i === next ? "true" : "false"));
  }
  openBtn?.addEventListener("click", () => { triggerEl = openBtn; setOpen(true); }, { signal: __dsAc.signal });
  host.querySelector("[data-cmd-backdrop]")?.addEventListener("click", () => setOpen(false, { restoreFocus: true }), { signal: __dsAc.signal });
  input?.addEventListener("input", () => filter(input.value), { signal: __dsAc.signal });
  input?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); moveSelection(1); }
    if (e.key === "ArrowUp") { e.preventDefault(); moveSelection(-1); }
    if (e.key === "Enter") {
      const sel = list.querySelector('.ds-cmd[aria-selected="true"]');
      if (sel) setOpen(false, { restoreFocus: true });
    }
  }, { signal: __dsAc.signal });
  document.addEventListener("keydown", (e) => {
    if (panel.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false, { restoreFocus: true });
    }
  }, { signal: __dsAc.signal });
  items.forEach((it) => it.addEventListener("click", () => setOpen(false, { restoreFocus: true }), { signal: __dsAc.signal }));

  return {};
  });
}

export function mountNotification(root) {
  return bindOnce(root, "mountNotification", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const btn = root.querySelector("[data-notif-toggle]");
  const panel = root.querySelector(".ds-notif-panel");
  if (!btn || !panel) return;
  btn.addEventListener("click", () => { panel.hidden = !panel.hidden; }, { signal: __dsAc.signal });
  document.addEventListener("click", (e) => { if (!root.contains(e.target)) panel.hidden = true; }, { signal: __dsAc.signal });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      panel.hidden = true;
      btn.focus({ preventScroll: true });
    }
  }, { signal: __dsAc.signal });

  return {};
  });
}

export function mountPopconfirm(root) {
  return bindOnce(root, "mountPopconfirm", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const btn = root.querySelector("[data-popconfirm-open]");
  const panel = root.querySelector(".ds-popconfirm-panel");
  if (!btn || !panel) return;
  btn.addEventListener("click", () => { panel.hidden = !panel.hidden; }, { signal: __dsAc.signal });
  root.querySelectorAll("[data-popconfirm-close]").forEach((b) => b.addEventListener("click", () => {
    panel.hidden = true;
    btn.focus({ preventScroll: true });
  }, { signal: __dsAc.signal }));
  document.addEventListener("click", (e) => { if (!root.contains(e.target)) panel.hidden = true; }, { signal: __dsAc.signal });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      panel.hidden = true;
      btn.focus({ preventScroll: true });
    }
  }, { signal: __dsAc.signal });

  return {};
  });
}

export function mountHoverCard(root) {
  return bindOnce(root, "mountHoverCard", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const panel = root.querySelector(".ds-hovercard-panel");
  if (!panel) return;
  let t = null;
  function show() { clearTimeout(t); panel.hidden = false; }
  function hide() { t = setTimeout(() => { panel.hidden = true; }, 200); }
  root.addEventListener("mouseenter", show, { signal: __dsAc.signal });
  root.addEventListener("mouseleave", hide, { signal: __dsAc.signal });
  root.addEventListener("focusin", show, { signal: __dsAc.signal });
  root.addEventListener("focusout", hide, { signal: __dsAc.signal });

  return {};
  });
}

export function mountUpload(root) {
  return bindOnce(root, "mountUpload", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const drop = root.querySelector(".ds-drop");
  const input = root.querySelector('input[type="file"]');
  const list = root.querySelector(".ds-upload-list");
  if (!drop) return;
  function addFiles(files) {
    [...files].forEach((f) => {
      const row = document.createElement("div");
      row.className = "ds-upload-row";
      row.innerHTML = ledHTML("info") + "<span>" + f.name + "</span><span class=\"ds-mono\" style=\"margin-left:auto;font-size:12px\">UPLOADING</span>";
      list?.appendChild(row);
      setTimeout(() => {
        row.innerHTML = ledHTML("success") + "<span>" + f.name + "</span><span class=\"ds-mono\" style=\"margin-left:auto;font-size:12px\">DONE</span>";
      }, 900);
    });
  }
  drop.addEventListener("click", () => input?.click(), { signal: __dsAc.signal });
  drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("ds-dragover"); }, { signal: __dsAc.signal });
  drop.addEventListener("dragleave", () => drop.classList.remove("ds-dragover"), { signal: __dsAc.signal });
  drop.addEventListener("drop", (e) => {
    e.preventDefault();
    drop.classList.remove("ds-dragover");
    addFiles(e.dataTransfer.files);
  }, { signal: __dsAc.signal });
  input?.addEventListener("change", () => addFiles(input.files || []), { signal: __dsAc.signal });

  return {};
  });
}

export function mountComposer(root) {
  return bindOnce(root, "mountComposer", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const ta = root.querySelector("textarea");
  const menu = root.querySelector(".ds-composer-menu");
  root.querySelector("[data-composer-more]")?.addEventListener("click", () => {
    if (menu) menu.hidden = !menu.hidden;
  }, { signal: __dsAc.signal });
  document.addEventListener("click", (e) => {
    if (menu && !root.contains(e.target)) menu.hidden = true;
  }, { signal: __dsAc.signal });
  ta?.addEventListener("input", () => {
    ta.style.height = "auto";
    ta.style.height = Math.min(120, ta.scrollHeight) + "px";
  }, { signal: __dsAc.signal });

  return {};
  });
}

export function mountApproval(root) {
  return bindOnce(root, "mountApproval", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const status = root.querySelector("[data-approval-status]");
  const actions = root.querySelector(".ds-approval-actions");
  function set(s, text) {
    if (status) {
      status.className = "ds-led ds-led-" + s;
    }
    const title = root.querySelector("[data-approval-label]");
    if (title) title.textContent = text;
    if (actions) actions.hidden = s !== "off";
  }
  root.querySelector("[data-approval-ok]")?.addEventListener("click", () => set("success", "已批准"), { signal: __dsAc.signal });
  root.querySelector("[data-approval-no]")?.addEventListener("click", () => set("off", "已拒绝"), { signal: __dsAc.signal });

  return {};
  });
}

export function mountDialog(stage) {
  return bindOnce(stage, "mountDialog", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const root = stage.querySelector("[data-dialog-root]");
  const dialog = stage.querySelector(".ds-dialog");
  const backdrop = stage.querySelector(".ds-backdrop");
  let triggerEl = null;
  function setOpen(v, { restoreFocus = false } = {}) {
    if (root) root.hidden = !v;
    dialog?.setAttribute("data-open", v ? "true" : "false");
    backdrop?.setAttribute("data-open", v ? "true" : "false");
    if (v) {
      const first = dialog?.querySelector(FOCUSABLE);
      first?.focus({ preventScroll: true });
    } else if (restoreFocus && triggerEl) {
      const el = triggerEl;
      triggerEl = null;
      el.focus({ preventScroll: true });
    }
  }
  stage.querySelectorAll("[data-open-dialog]").forEach((b) =>
    b.addEventListener("click", () => { triggerEl = b; setOpen(true); }, { signal: __dsAc.signal })
  );
  stage.querySelectorAll("[data-close-dialog]").forEach((b) =>
    b.addEventListener("click", () => setOpen(false, { restoreFocus: true }), { signal: __dsAc.signal })
  );
  document.addEventListener("keydown", (e) => {
    if (!root || root.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false, { restoreFocus: true });
      return;
    }
    if (e.key === "Tab" && dialog) {
      const focusables = [...dialog.querySelectorAll(FOCUSABLE)].filter((el) => !el.hidden);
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
  }, { signal: __dsAc.signal });

  return {};
  });
}

export function mountSteps(root) {
  return bindOnce(root, "mountSteps", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const titles = ["选择方向", "配置 Tokens", "补齐组件", "发布"];
  const descs = ["确定视觉方向", "颜色、字体、圆角", "状态与用法", "写入仓库"];
  let scenario = root.getAttribute("data-scenario") || "running";
  const mountEl = root.querySelector("[data-steps-mount]");
  const view = root.querySelector("[data-steps-view]");

  function stateOf(i) {
    if (scenario === "done") return i === 3 ? "success" : "done";
    if (i < 2) return "done";
    if (i === 2) return scenario === "failed" ? "failed" : scenario === "warning" ? "warning" : "active";
    return "todo";
  }
  function ledOf(s) {
    return s === "done" ? "on" : s === "success" ? "success" : s === "active" ? "info" : s === "failed" ? "alert" : "off";
  }
  function render(vertical) {
    const wrap = document.createElement("div");
    wrap.className = "ds-steps " + (vertical ? "ds-steps-v" : "ds-steps-h");
    titles.forEach((t, i) => {
      const s = stateOf(i);
      const clickable = s === "done" || s === "success";
      const next = i < titles.length - 1 ? stateOf(i + 1) : null;
      const passed = i < titles.length - 1 && (s === "done" || s === "success") && next !== "todo";
      const step = document.createElement("div");
      step.className = "ds-step";
      const rail = document.createElement("div");
      rail.className = "ds-step-rail";
      rail.innerHTML = ledHTML(ledOf(s));
      if (i < titles.length - 1) {
        const line = document.createElement("span");
        line.className = "ds-step-line" + (passed ? " ds-passed" : "");
        line.setAttribute("aria-hidden", "true");
        rail.appendChild(line);
      }
      const body = document.createElement("div");
      body.className = "ds-step-body";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ds-step-btn ds-focus" + (clickable ? " ds-clickable" : "");
      btn.innerHTML = '<span class="ds-mono" style="font-size:12px;color:var(--textSecondary);margin-right:8px">0' + (i + 1) + '</span>' +
        '<span class="ds-step-title' + (s === "todo" ? " ds-todo" : "") + '">' + t + "</span>";
      if (clickable) btn.addEventListener("click", () => { if (view) view.textContent = "查看：" + t; }, { signal: __dsAc.signal });
      const desc = document.createElement("div");
      desc.className = "ds-step-desc" + (s === "failed" ? " ds-failed" : "");
      desc.textContent = s === "failed" ? "失败：组件说明缺少状态" : s === "warning" ? "注意：有 2 处待确认" : descs[i];
      body.appendChild(btn);
      body.appendChild(desc);
      step.appendChild(rail);
      step.appendChild(body);
      wrap.appendChild(step);
    });
    return wrap;
  }
  function refresh() {
    if (!mountEl) return;
    mountEl.innerHTML = "";
    const capH = document.createElement("div");
    capH.className = "ex-caption";
    capH.textContent = "横向";
    mountEl.appendChild(capH);
    mountEl.appendChild(render(false));
    const capV = document.createElement("div");
    capV.className = "ex-caption";
    capV.style.marginTop = "24px";
    capV.textContent = "纵向";
    mountEl.appendChild(capV);
    mountEl.appendChild(render(true));
  }
  root.querySelectorAll("[data-steps-scenario]").forEach((b) => {
    b.addEventListener("click", () => {
      scenario = b.getAttribute("data-steps-scenario");
      root.querySelectorAll("[data-steps-scenario]").forEach((x) => x.setAttribute(x.getAttribute("role") === "radio" ? "aria-checked" : "aria-pressed", x === b ? "true" : "false"));
      refresh();
    }, { signal: __dsAc.signal });
  });
  refresh();

  return {};
  });
}

export { icon, iconHTML, reduced };

// Code block: copy (shows 已复制 for 1.5s) and expand/collapse.
export function mountCodeBlock(root) {
  return bindOnce(root, "mountCodeBlock", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const btn = root.querySelector("[data-copy]");
  if (btn) {
    let timer = 0;
    btn.addEventListener("click", () => {
      const lines = [...root.querySelectorAll("[data-code-lines] > *")];
      const text = lines.map((l) => {
        const src = l.querySelector(".ds-code-src");
        const mark = l.querySelector(".ds-diff-mark");
        const prefix = mark ? (mark.textContent.trim() === "+" ? "+" : mark.textContent.trim() === "−" ? "-" : " ") : "";
        return prefix + (src ? src.textContent : l.textContent);
      }).join("\n");
      try { void navigator.clipboard?.writeText(text); } catch { /* 复制失败不影响按钮反馈 */ }
      btn.textContent = "已复制";
      clearTimeout(timer);
      timer = setTimeout(() => { btn.textContent = "复制"; }, 1500);
    }, { signal: __dsAc.signal });
  }
  const more = root.querySelector("[data-code-expand]");
  if (more) {
    const all = [...root.querySelectorAll("[data-code-lines] > *")];
    const total = all.length;
    more.addEventListener("click", () => {
      const open = more.getAttribute("aria-expanded") !== "true";
      more.setAttribute("aria-expanded", open ? "true" : "false");
      all.forEach((l, i) => { l.hidden = !open && i >= 6; });
      more.textContent = open ? "收起" : "展开全部（" + total + " 行）";
    }, { signal: __dsAc.signal });
  }

  return {};
  });
}

// Chart: legend selects a series; hovering/focusing a point shows the reading bubble.
export function mountChart(root) {
  return bindOnce(root, "mountChart", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const keys = [...root.querySelectorAll(".ds-chart-key")];
  keys.forEach((k) => {
    k.addEventListener("click", () => {
      const id = k.getAttribute("data-series");
      const next = root.getAttribute("data-series") === id ? "" : id;
      if (next) root.setAttribute("data-series", next); else root.removeAttribute("data-series");
      keys.forEach((o) => o.setAttribute("aria-pressed", next && o.getAttribute("data-series") !== next ? "false" : "true"));
    }, { signal: __dsAc.signal });
  });
  keys.forEach((o) => o.setAttribute("aria-pressed", "true"));
  const plot = root.querySelector(".ds-chart-plot");
  const tip = root.querySelector(".ds-chart-tip");
  if (!plot || !tip) return;
  const show = (pt) => {
    tip.textContent = pt.getAttribute("data-tip") || "";
    tip.style.left = pt.getAttribute("data-x") + "%";
    tip.style.top = (parseFloat(pt.getAttribute("data-y")) / 200 * plot.clientHeight) + "px";
    tip.hidden = false;
  };
  const hide = () => { tip.hidden = true; };
  root.querySelectorAll(".ds-chart-pt").forEach((pt) => {
    pt.addEventListener("mouseenter", () => show(pt), { signal: __dsAc.signal });
    pt.addEventListener("mouseleave", hide, { signal: __dsAc.signal });
    const hit = pt.querySelector(".ds-chart-hit");
    hit?.addEventListener("focus", () => show(pt), { signal: __dsAc.signal });
    hit?.addEventListener("blur", hide, { signal: __dsAc.signal });
  });

  return {};
  });
}

// Streaming text: segments appear one by one, each fades in 150ms (ds-fadein).
// Reduced motion shows the full text immediately. Not character by character.
export function mountStreamingText(root, segments, { intervalMs = 650, loopPauseMs = 0 } = {}) {
  return bindOnce(root, "mountStreamingText", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const out = root.querySelector("[data-stream-text]") || root;
  let timers = [];
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  function showAll() {
    clear();
    out.textContent = "";
    segments.forEach((seg) => {
      const s = document.createElement("span");
      s.textContent = seg;
      out.appendChild(s);
    });
  }
  function play() {
    clear();
    if (reduced(root)) { showAll(); return; }
    out.textContent = "";
    segments.forEach((seg, i) => {
      timers.push(setTimeout(() => {
        if (reduced(root)) { showAll(); return; }
        const s = document.createElement("span");
        s.className = "ds-fadein";
        s.textContent = seg;
        out.appendChild(s);
      }, i * intervalMs));
    });
    if (loopPauseMs > 0) {
      timers.push(setTimeout(play, segments.length * intervalMs + loopPauseMs));
    }
  }
  // If reduced motion is switched on mid-stream, show the full text at once.
  const host = root.closest(".ds") || document.body;
  new MutationObserver(() => { if (reduced(root)) showAll(); }).observe(host, { attributes: true, attributeFilter: ["class"] });
  play();
  return { play, showAll };
  });
}

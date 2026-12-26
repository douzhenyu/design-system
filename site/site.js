import { icon, toggleIconSwap } from "../src/components/icons.js";

const root = document.documentElement;

function currentTheme() {
  return root.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function syncThemeButton() {
  const btn = document.querySelector("[data-theme-toggle]");
  if (!btn) return;
  const light = currentTheme() === "light";
  btn.textContent = light ? "深色" : "浅色";
  btn.setAttribute("aria-pressed", light ? "true" : "false");
  btn.setAttribute("aria-label", light ? "切换到深色" : "切换到浅色");
}

document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
  const next = currentTheme() === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("ds-site-theme", next); } catch (e) {}
  syncThemeButton();
});
syncThemeButton();

export function hydrateIcons(scope = document) {
  scope.querySelectorAll("[data-icon]").forEach((el) => {
    if (el.tagName !== "BUTTON" && el.tagName !== "SPAN") return;
    if (el.querySelector("svg[data-icon]")) return;
    const name = el.getAttribute("data-icon");
    const size = Number(el.getAttribute("data-size") || 18);
    const svg = icon(name, size);
    const rot = el.getAttribute("data-rotate");
    if (rot) svg.style.transform = "rotate(" + rot + "deg)";
    if (el.tagName === "SPAN" && el.childNodes.length === 0 && !el.className) el.replaceWith(svg);
    else el.appendChild(svg);
  });
}

hydrateIcons();

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (e) {}
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  area.remove();
}

document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-copy]");
  if (!btn) return;
  const sel = btn.getAttribute("data-copy");
  const src = sel ? document.querySelector(sel) : null;
  const text = (src ? src.textContent : btn.getAttribute("data-copy-text") || "").trim();
  if (!text) return;
  try {
    await copyText(text);
    const label = btn.querySelector("[data-copy-label]");
    const prev = label ? label.textContent : btn.textContent;
    if (label) label.textContent = "已复制";
    else btn.textContent = "已复制";
    btn.setAttribute("data-copied", "true");
    setTimeout(() => {
      if (label) label.textContent = prev;
      else btn.textContent = prev;
      btn.removeAttribute("data-copied");
    }, 1600);
  } catch (err) {
    const label = btn.querySelector("[data-copy-label]");
    const prev = label ? label.textContent : btn.textContent;
    if (label) label.textContent = "复制失败";
    else btn.textContent = "复制失败";
    setTimeout(() => {
      if (label) label.textContent = prev === "复制失败" ? "复制" : prev;
      else btn.textContent = prev === "复制失败" ? "复制" : prev;
    }, 1600);
  }
});

const SWAP_LABEL = {
  bell: "通知，点击切换关闭状态",
  "bell-off": "通知已关闭，点击恢复",
  folder: "文件夹，点击切换打开状态",
  "folder-open": "文件夹已打开，点击收起",
};
const SWAP_TEXT = { bell: "通知", "bell-off": "通知关闭", folder: "文件夹", "folder-open": "打开的文件夹" };

export function bindIconSwap(scope = document) {
  scope.querySelectorAll("[data-icon-swap]").forEach((cell) => {
    if (cell.dataset.swapBound) return;
    cell.dataset.swapBound = "1";
    const toggle = () => {
      const svg = cell.querySelector("svg[data-icon]");
      if (!svg) return;
      const next = toggleIconSwap(svg);
      const name = next.getAttribute("data-icon");
      const en = cell.querySelector(".site-icon-name");
      const zh = cell.querySelector(".site-icon-label");
      if (en) en.textContent = name;
      if (zh) zh.textContent = SWAP_TEXT[name] || zh.textContent;
      cell.setAttribute("aria-pressed", name.endsWith("-off") || name.endsWith("-open") ? "true" : "false");
      cell.setAttribute("aria-label", SWAP_LABEL[name] || name);
    };
    cell.addEventListener("click", toggle);
    cell.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        toggle();
      }
    });
  });
}

bindIconSwap();

const GROUPS = [
  { id: "base", label: "基础" },
  { id: "form", label: "表单与选择" },
  { id: "feedback", label: "浮层与提示" },
  { id: "data", label: "数据与面板" },
  { id: "inputx", label: "输入扩展" },
  { id: "navx", label: "导航与结构" },
  { id: "fb2", label: "通知与确认" },
  { id: "show", label: "代码与图表" },
  { id: "ai", label: "AI 与角色" },
];

async function mountComponents() {
  const grid = document.getElementById("comp-grid");
  if (!grid) return;
  const side = document.getElementById("comp-side");
  const search = document.getElementById("comp-search");
  const result = document.getElementById("comp-result");
  let group = "all";

  try {
    const res = await fetch("../examples/index.html");
    if (!res.ok) throw new Error(String(res.status));
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, "text/html");
    const panels = [...doc.querySelectorAll("section.ex-panel[data-component]")].filter((p) => {
      const id = p.getAttribute("data-component");
      return id !== "icons" && id !== "layout";
    });
    for (const panel of panels) {
      const groupEl = panel.closest(".ex-group");
      const gid = groupEl ? groupEl.id : "";
      const title = panel.querySelector("h3")?.textContent?.trim() || panel.getAttribute("data-component");
      const body = panel.querySelector(".ex-panel-b");
      const card = document.createElement("article");
      card.className = "site-comp";
      card.dataset.group = gid;
      card.dataset.name = (title + " " + panel.getAttribute("data-component")).toLowerCase();
      card.id = panel.id;
      const head = document.createElement("header");
      head.className = "site-comp-h";
      const h = document.createElement("h3");
      h.textContent = title;
      const link = document.createElement("a");
      link.href = "../examples/index.html#" + panel.id;
      link.textContent = "打开参照";
      head.append(h, link);
      const box = document.createElement("div");
      box.className = "site-comp-b";
      if (body) box.append(...[...body.childNodes].map((n) => document.importNode(n, true)));
      card.append(head, box);
      grid.append(card);
    }
  } catch (err) {
    grid.innerHTML = '<p class="site-empty">组件参照没有加载。请用本地静态服务器打开本页，或直接查看 <a href="../examples/index.html">组件参照</a>。</p>';
    return;
  }

  const counts = { all: grid.querySelectorAll(".site-comp").length };
  for (const g of GROUPS) counts[g.id] = grid.querySelectorAll('.site-comp[data-group="' + g.id + '"]').length;

  if (side) {
    const all = document.createElement("button");
    all.type = "button";
    all.dataset.group = "all";
    all.setAttribute("aria-pressed", "true");
    all.innerHTML = '<span>全部</span><span class="site-count">' + counts.all + "</span>";
    side.append(all);
    for (const g of GROUPS) {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.group = g.id;
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = "<span>" + g.label + '</span><span class="site-count">' + (counts[g.id] || 0) + "</span>";
      side.append(b);
    }
    side.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-group]");
      if (!btn) return;
      group = btn.dataset.group;
      side.querySelectorAll("button[data-group]").forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      apply();
    });
  }

  function apply() {
    const q = (search?.value || "").trim().toLowerCase();
    let shown = 0;
    grid.querySelectorAll(".site-comp").forEach((card) => {
      const okGroup = group === "all" || card.dataset.group === group;
      const okText = !q || card.dataset.name.includes(q) || card.textContent.toLowerCase().includes(q);
      const on = okGroup && okText;
      card.hidden = !on;
      if (on) shown += 1;
    });
    if (result) result.textContent = shown + " 个组件";
    let empty = grid.querySelector(".site-empty-filter");
    if (shown === 0) {
      if (!empty) {
        empty = document.createElement("p");
        empty.className = "site-empty site-empty-filter";
        empty.textContent = "没有匹配的组件。";
        grid.append(empty);
      }
    } else if (empty) empty.remove();
  }
  search?.addEventListener("input", apply);
  apply();

  await import("../examples/examples.js");
  dedupeIcons(document);
  hydrateIcons(grid);
}

const ICONS = [
  ["bold", "加粗", "text"],
  ["italic", "斜体", "text"],
  ["underline", "下划线", "text"],
  ["undo", "撤销", "text"],
  ["redo", "重做", "text"],
  ["copy", "复制", "action"],
  ["trash", "删除", "action"],
  ["check", "确认", "action"],
  ["close", "关闭", "action"],
  ["search", "搜索", "action"],
  ["plus", "添加", "action"],
  ["minus", "减少", "action"],
  ["more", "更多", "action"],
  ["download", "下载", "action"],
  ["upload", "上传", "action"],
  ["chevron", "展开", "nav"],
  ["settings", "设置", "nav"],
  ["info", "信息", "nav"],
  ["folder", "文件夹", "file"],
  ["folder-open", "打开的文件夹", "file"],
  ["file", "文件", "file"],
  ["paperclip", "附件", "file"],
  ["calendar", "日期", "time"],
  ["clock", "时间", "time"],
  ["bell", "通知", "comm"],
  ["bell-off", "通知关闭", "comm"],
  ["send", "发送", "comm"],
  ["at", "提及", "comm"],
  ["terminal", "终端", "tool"],
  ["square", "停止", "tool"],
  ["play", "运行", "tool"],
  ["wrench", "工具调用", "tool"],
  ["rotate-ccw", "重新生成", "tool"],
  ["bot", "Agent", "tool"],
];

const ICON_GROUPS = [
  ["all", "全部"],
  ["text", "文字与编辑"],
  ["action", "操作"],
  ["file", "文件"],
  ["time", "时间"],
  ["comm", "通知与发送"],
  ["nav", "导航"],
  ["tool", "工具"],
  ["state", "状态图标"],
];

function mountIcons() {
  const grid = document.getElementById("icon-grid");
  if (!grid) return;
  const side = document.getElementById("icon-side");
  const search = document.getElementById("icon-search");
  const result = document.getElementById("icon-result");
  let group = "all";

  for (const [name, label, cat] of ICONS) {
    const cell = document.createElement("div");
    cell.className = "site-icon-cell";
    cell.tabIndex = 0;
    cell.dataset.cat = cat;
    cell.dataset.state = name === "bell-off" || name === "folder-open" ? "1" : "0";
    cell.dataset.name = (name + " " + label).toLowerCase();
    const swap = name === "bell" || name === "folder";
    if (swap) {
      cell.setAttribute("data-icon-swap", "");
      cell.setAttribute("role", "button");
      cell.setAttribute("aria-pressed", "false");
      cell.setAttribute("aria-label", name === "bell" ? "通知，点击切换关闭状态" : "文件夹，点击切换打开状态");
      cell.title = "点击切换";
    }
    cell.innerHTML = '<span data-icon="' + name + '" data-size="32"></span><span class="site-icon-name">' + name + '</span><span class="site-icon-label">' + label + "</span>";
    grid.append(cell);
  }
  hydrateIcons(grid);
  bindIconSwap(grid);

  const countOf = (id) => {
    if (id === "all") return ICONS.length;
    if (id === "state") return ICONS.filter((x) => x[0] === "bell-off" || x[0] === "folder-open").length;
    return ICONS.filter((x) => x[2] === id).length;
  };
  if (side) {
    for (const [id, label] of ICON_GROUPS) {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.group = id;
      b.setAttribute("aria-pressed", id === "all" ? "true" : "false");
      b.innerHTML = "<span>" + label + '</span><span class="site-count">' + countOf(id) + "</span>";
      side.append(b);
    }
    side.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-group]");
      if (!btn) return;
      group = btn.dataset.group;
      side.querySelectorAll("button[data-group]").forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      apply();
    });
  }
  function apply() {
    const q = (search?.value || "").trim().toLowerCase();
    let shown = 0;
    grid.querySelectorAll(".site-icon-cell").forEach((cell) => {
      const okGroup = group === "all" || (group === "state" ? cell.dataset.state === "1" : cell.dataset.cat === group);
      const okText = !q || cell.dataset.name.includes(q);
      const on = okGroup && okText;
      cell.hidden = !on;
      if (on) shown += 1;
    });
    if (result) result.textContent = shown + " 个图标";
  }
  search?.addEventListener("input", apply);
  apply();
}

function mountDocs() {
  const nav = document.querySelector(".site-doc-nav");
  if (!nav) return;
  const links = [...nav.querySelectorAll("a[href^='#']")];
  const set = () => {
    let current = links[0];
    for (const a of links) {
      const el = document.getElementById(a.getAttribute("href").slice(1));
      if (el && el.getBoundingClientRect().top <= 80) current = a;
    }
    links.forEach((a) => {
      if (a === current) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  };
  window.addEventListener("scroll", set, { passive: true });
  set();
}

mountComponents();
mountIcons();
mountDocs();

function dedupeIcons(scope = document) {
  scope.querySelectorAll("svg[data-icon]").forEach((svg) => {
    const parent = svg.parentElement;
    if (!parent || parent.tagName === "svg") return;
    const svgs = [...parent.children].filter((c) => c.tagName === "svg" && c.hasAttribute("data-icon"));
    if (svgs.length > 1 && svgs[0] !== svg) svg.remove();
  });
}

async function mountHomeControls() {
  if (!document.querySelector("[data-switch]")) return;
  if (document.getElementById("comp-grid")) return;
  const { mountSwitch } = await import("../src/components/interactions.js");
  document.querySelectorAll("[data-switch]").forEach(mountSwitch);
}
mountHomeControls();

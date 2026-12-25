import { bindOnce } from "./bind.js";
/**
 * Hover and keyboard-focus motion for the icons, and state swaps for bell and folder. Uses Kubai Line Icons' motion runtime (kubai-motion.js, unmodified)
 * and each icon's own fx definition. See components/icons.md.
 */
import { attach, replace } from "./kubai-motion.js";
import { iconHTML } from "./icons.js";

// fx of each icon, copied from Kubai Line (undo = undo-2, redo = redo-2, close = x,
// chevron = chevron-down, more = more-horizontal, at = at-sign).
export const ICON_FX = {
  "bold": {"t":"beat","on":"all","o":[12,12]},
  "italic": {"t":"keys","on":"all","o":[12,21],"r":[7],"ms":260},
  "underline": {"t":"draw","on":["rule"]},
  "undo": {"t":"keys","on":"all","x":[-1.2,0.25]},
  "redo": {"t":"keys","on":"all","x":[1.2,-0.25]},
  "copy": [{"t":"keys","on":["front"],"x":[1],"y":[1]},{"t":"keys","on":["back"],"x":[-0.9],"y":[-0.9]}],
  "trash": {"t":"keys","on":["lid"],"o":[20.5,5.1],"y":[-1.6,-1.3],"r":[-12,-10]},
  "check": {"t":"draw","on":["check"]},
  "close": {"t":"rotate","on":["x"],"deg":90,"o":[12,12]},
  "chevron": {"t":"keys","on":"all","x":[0,0],"y":[1.6,-0.3]},
  "calendar": {"t":"variable","on":["d0","d1","d2","d3","d4","d5"],"mode":"cumulative","step":110},
  "clock": {"t":"rotate","on":["min"],"deg":360,"o":[12,12]},
  "folder": [{"t":"keys","on":["front"],"o":[12,21],"gy":[0.5],"ms":300},{"t":"bounce","on":"all","o":[12,22],"amp":0.5}],
  "search": {"t":"orbit","on":"all","R":0.9},
  "plus": {"t":"rotate","on":["plus"],"deg":90,"o":[12,12]},
  "minus": {"t":"keys","on":["minus"],"o":[12,12],"sx":[0.55],"ms":260},
  "send": {"t":"keys","on":"all","x":[3.5,-3.5],"y":[-3.5,3.5],"a":[0,0],"s":[0.62,0.62]},
  "bell": [{"t":"wiggle","on":["body","rim"],"o":[12,2],"deg":8},{"t":"wiggle","on":["clapper"],"o":[12,2],"deg":11,"delay":50}],
  "info": {"t":"bounce","on":["dot","stem"],"by":true,"amp":1.1,"o":[12,17.75]},
  "upload": {"t":"draw","on":["shaft","head"]},
  "more": {"t":"variable","on":["d0","d1","d2"],"mode":"iterative"},
  "at": {"t":"draw","on":["ring","tail"]},
  "bell-off": [{"t":"draw","on":["slash"]},{"t":"keys","on":["body","rim","clapper"],"o":[12,2],"r":[7,-3],"ms":300}],
  "folder-open": {"t":"bounce","on":"all","o":[12,22]},
  "paperclip": {"t":"keys","on":"all","y":[1,-0.3]},
  "file": {"t":"bounce","on":"all","o":[12,23],"amp":0.5},
  "terminal": {"t":"keys","on":["cursor"],"a":[0,1,0,1],"ms":720},
  "square": {"t":"rotate","on":"all","deg":90,"dip":0.08},
  "play": {"t":"keys","on":"all","x":[1.2],"ms":420},
  "wrench": {"t":"keys","on":"all","o":[15.6,8.3],"r":[7,-3],"ms":380},
  "download": {"t":"draw","on":["shaft","head"]},
  "rotate-ccw": {"t":"rotate","on":"all","deg":-360,"dip":0.07},
  "settings": {"t":"rotate","on":"all","deg":90},
  "bot": {"t":"keys","on":["eyes"],"o":[12,14],"sy":[0.1,1,0.1],"ms":420},
};

// Interactive or display parents whose hover also plays the icon inside them.
const HOSTS = [
  "button", "a[href]", "summary", "label", "[role=button]", "[role=tab]", "[role=option]",
  "[role=menuitem]", "[role=treeitem]", "[tabindex]",
  ".ds-drop", ".ds-tree-node", ".ds-tree-toggle", ".ds-acc-head", ".ds-iconbtn", ".ds-numbtn",
  ".ds-round", ".ds-tag-x", ".ds-toast-x", ".ds-cmd", ".ds-option", ".ex-icon-cell",
  ".ex-icon-size", ".ex-icon-state", "[data-icon-hover]"
].join(", ");

const mounted = new WeakMap();
let listening = false;

function reducedMotion(el) {
  if (document.documentElement.classList.contains("ds-reduced")) return true;
  if (document.body?.classList.contains("ds-reduced")) return true;
  if (el.closest?.(".ds-reduced")) return true;
  try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; }
}

function motionOf(svg) {
  let m = mounted.get(svg);
  if (m) return m;
  const name = svg.getAttribute("data-icon");
  const fx = ICON_FX[name];
  if (!fx || !svg.querySelector("[data-l]")) return null;
  m = attach(svg, fx);
  mounted.set(svg, m);
  return m;
}

function iconsFor(target) {
  if (!(target instanceof Element)) return [];
  const set = new Set();
  const own = target.closest("svg[data-icon]");
  if (own) set.add(own);
  const host = target.closest(HOSTS);
  if (host) host.querySelectorAll("svg[data-icon]").forEach((s) => set.add(s));
  return [...set];
}

function enter(svg) {
  const m = motionOf(svg);
  if (!m || reducedMotion(svg)) return;
  svg.__dsHover = true;
  m.hover(true);
}

function leave(svg) {
  const m = mounted.get(svg);
  svg.__dsHover = false;
  if (m) m.hover(false);
}

function onOver(e) {
  const next = iconsFor(e.target);
  const prev = iconsFor(e.relatedTarget);
  for (const s of next) if (!prev.includes(s) && !s.__dsHover) enter(s);
}

function onOut(e) {
  const prev = iconsFor(e.target);
  const next = iconsFor(e.relatedTarget);
  for (const s of prev) if (!next.includes(s) && s.__dsHover) leave(s);
}

function isKeyboardFocus(el) {
  if (!(el instanceof Element)) return false;
  try { return el.matches(":focus-visible"); } catch { return false; }
}

function onFocusIn(e) {
  const target = e.target;
  if (!isKeyboardFocus(target)) return;
  for (const s of iconsFor(target)) playIconMotion(s);
}

/** Start hover and keyboard-focus binding for every icon on the page, including icons added later. */
export function mountIconMotion(root = document) {
  const doc = root?.ownerDocument || document;
  const el = (!root || root === document) ? document.documentElement : root;
  return bindOnce(el, "icon-motion", ({ on }) => {
    on(doc, "pointerover", onOver, true);
    on(doc, "pointerout", onOut, true);
    on(doc, "focusin", onFocusIn, true);
    return {};
  });
}

/** Play one icon's hover motion once (for example from a keyboard shortcut or a demo). */
export function playIconMotion(svg) {
  const m = motionOf(svg);
  if (m && !reducedMotion(svg)) m.play();
}

// ---- State swaps (bell <-> bell-off, folder <-> folder-open) ----------------------------------
// Same rules as Kubai Line's gallery: the icon is replaced with Kubai's magic replace (shared parts
// stay, changed parts scale out and in, a slash draws on or off), then the state reached acts out:
// bell-off plays its enter motion; bell, reached from bell-off (swap.play 700), plays its own motion
// once the replace is done; folder and folder-open only play the replace.
// swap of each icon, copied from Kubai Line.
export const ICON_SWAP = {
  "bell": "bell-off",
  "bell-off": { "icon": "bell", "play": 700 },
  "folder": "folder-open",
  "folder-open": "folder",
};

// enter of each icon (motion played when switching to it), copied from Kubai Line.
export const ICON_ENTER = {
  "bell-off": { "t": "keys", "on": ["body", "rim", "clapper"], "o": [12, 2], "r": [7, -3], "ms": 300 },
};

const pending = new WeakMap();

function swapTarget(name) {
  const sw = ICON_SWAP[name];
  if (!sw) return null;
  return typeof sw === "string" ? { icon: sw } : sw;
}

/**
 * Swap an icon <svg> (made by icon()) to targetName with Kubai's swap transition.
 * Returns the <svg> that shows the new state (a new element when animated, the same one when not).
 * Without a target, or when the icon has no swap, it goes to the icon's own swap partner.
 * Reduced motion (prefers-reduced-motion: reduce or .ds-reduced) swaps at once, with no animation.
 */
export function swapIcon(svg, targetName, { animate = true } = {}) {
  if (!(svg instanceof Element) || svg.tagName.toLowerCase() !== "svg") return svg;
  // A newer swap may have replaced this element meanwhile: follow the host's current icon.
  let host = svg.parentElement?.hasAttribute("data-icon-swap") ? svg.parentElement : null;
  if (host) svg = host.querySelector(":scope > svg[data-icon]") || svg;
  const from = svg.getAttribute("data-icon");
  const sw = swapTarget(from);
  const target = targetName || sw?.icon;
  if (!target || target === from || !svg.parentElement) return svg;
  const size = Number(svg.getAttribute("width")) || 18;
  const markup = iconHTML(target, size);
  const timer = pending.get(svg);
  if (timer) { clearTimeout(timer); pending.delete(svg); }

  if (!animate || reducedMotion(svg) || !svg.querySelector("[data-l]")) {
    const tpl = document.createElement("template");
    tpl.innerHTML = markup;
    const next = tpl.content.firstElementChild;
    // keep per-instance attributes the caller may have set (rotation, inline styles)
    const rot = svg.style.transform;
    svg.replaceWith(next);
    if (rot) next.style.transform = rot;
    return next;
  }

  if (!host) {
    host = document.createElement("span");
    host.setAttribute("data-icon-swap", "");
    host.style.cssText = "display:inline-flex;flex:none;position:relative;line-height:0";
    svg.replaceWith(host);
    host.appendChild(svg);
  }
  // drop anything left over from an interrupted replace
  host.querySelectorAll(":scope > svg").forEach((s) => { if (s !== svg) s.remove(); });
  for (const e of svg.querySelectorAll("[data-l]")) {
    ["visibility"].forEach((a) => e.style.removeProperty(a));
  }
  const next = replace(host, markup);
  next.__dsHover = svg.__dsHover;

  // the state reached acts out: its enter motion, or its own motion once the swap is done
  const rule = sw && sw.icon === target ? sw : null;
  const act = ICON_ENTER[target] ?? (rule?.play ? ICON_FX[target] : null);
  if (act) {
    // Kubai's replace keeps running until ms + 280 (about 700ms) and starts the incoming parts at
    // opacity 0. attach() treats parts at opacity 0 as hidden, so the follow-up motion waits until
    // the replace has finished and cleared them (same 700ms Kubai uses for bell-off -> bell).
    const id = setTimeout(() => {
      pending.delete(next);
      if (next.isConnected && !reducedMotion(next)) attach(next, act).play();
    }, Math.max(rule?.play ?? 0, 720));
    pending.set(next, id);
  }
  return next;
}

/** Swap an icon to its Kubai swap partner (bell <-> bell-off, folder <-> folder-open). */
export function toggleIconSwap(svg) {
  if (!(svg instanceof Element)) return svg;
  const host = svg.parentElement?.hasAttribute("data-icon-swap") ? svg.parentElement : null;
  if (host) svg = host.querySelector(":scope > svg[data-icon]") || svg;
  const sw = swapTarget(svg.getAttribute("data-icon"));
  return sw ? swapIcon(svg, sw.icon) : svg;
}

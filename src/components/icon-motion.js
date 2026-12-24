/**
 * Hover motion for the 22 icons. Uses Kubai Line Icons' motion runtime (kubai-motion.js, unmodified)
 * and each icon's own fx definition. See components/icons.md.
 */
import { attach } from "./kubai-motion.js";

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

/** Start hover binding for every icon on the page, including icons added later. */
export function mountIconMotion(root = document) {
  if (listening || typeof document === "undefined") return;
  listening = true;
  const doc = root.ownerDocument || root;
  doc.addEventListener("pointerover", onOver, true);
  doc.addEventListener("pointerout", onOut, true);
}

/** Play one icon's hover motion once (for example from a keyboard shortcut or a demo). */
export function playIconMotion(svg) {
  const m = motionOf(svg);
  if (m && !reducedMotion(svg)) m.play();
}

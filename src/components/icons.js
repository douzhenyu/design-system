/** Inline stroke icons used by the reference demos. See components/icons.md and src/icons/*.svg. */
const PATHS = {
  bold: "M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z",
  italic: "M10 5h8M6 19h8M14 5l-4 14",
  underline: "M7 4v7a5 5 0 0 0 10 0V4M5 20h14",
  undo: "M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12",
  redo: "M15 7l5 5-5 5M20 12H10a6 6 0 0 0 0 12",
  copy: "M9 9h10v10H9zM5 15V5h10",
  trash: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13",
  check: "M5 12l4 4L19 6",
  close: "M6 6l12 12M18 6L6 18",
  chevron: "M6 9l6 6 6-6",
  calendar: "M7 4v2M17 4v2M4 9h16M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
  clock: "M12 7v5l3 2M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z",
  folder: "M3 7h6l2 2h10v10H3z",
  search: "M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM20 20l-3.5-3.5",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  send: "M4 12l16-8-6 16-2-6-8-2z",
  bell: "M6 9a6 6 0 1 1 12 0c0 4 2 5 2 5H4s2-1 2-5M10 19a2 2 0 0 0 4 0",
  info: "M12 8h.01M11 12h1v5h1M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z",
  upload: "M12 16V7M8 10l4-4 4 4M5 19h14",
  more: "M6 12h.01M12 12h.01M18 12h.01",
  at: "M12 7a5 5 0 1 0 0.001 10A5 5 0 0 0 12 7zm0-3a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm5 8v1.5a2.5 2.5 0 0 0 5 0V12a8 8 0 1 0-3.1 6.3",
};

export function icon(name, size = 18) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.style.display = "block";
  svg.style.flex = "none";
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", PATHS[name] || PATHS.info);
  svg.appendChild(path);
  return svg;
}

export function iconHTML(name, size = 18) {
  const d = PATHS[name] || PATHS.info;
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;flex:none"><path d="' + d + '"/></svg>';
}

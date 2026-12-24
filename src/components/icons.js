/** Inline stroke icons used by the reference demos. See components/icons.md and src/icons/*.svg. */
const PATHS = {
  bold: "M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z",
  italic: "M10 5h8M6 19h8M14 5l-4 14",
  underline: "M7 4v7a5 5 0 0 0 10 0V4M5 20h14",
  undo: "M9 5.5 4 10.5 9 15.5M4 10.5h10a4.5 4.5 0 0 1 0 9H8",
  redo: "M15 5.5 20 10.5 15 15.5M20 10.5H10a4.5 4.5 0 0 0 0 9h6",
  copy: "M8 8h12v12H8zM16 8V4H4v12h4",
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
  bell: "M5 16.5C5.2 15.2 6 14.2 6 10a6 6 0 0 1 12 0c0 4.2.8 5.2 1 6.5zM10.2 19.1a1.8 1.8 0 0 0 3.6 0",
  info: "M12 8h.01M11 12h1v5h1M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z",
  upload: "M12 16V7M8 10l4-4 4 4M5 19h14",
  more: "M6 12h.01M12 12h.01M18 12h.01",
  at: "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM15.5 8.5v5a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.3 6.75",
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

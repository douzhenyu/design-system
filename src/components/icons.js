/**
 * Inline stroke icons used by the reference demos. Kubai Line Icons, 24x24, stroke 1.5, outline,
 * with Kubai's motion layers (data-l) so they play their hover animation.
 * See components/icons.md and src/icons/*.svg.
 */
import { mountIconMotion, swapIcon, toggleIconSwap, ICON_SWAP } from "./icon-motion.js";

const ICONS = {
  "bold": '<g data-l="all"><g data-l="B"><path d="M5 12H13.5A4.5 4.5 0 0 0 13.5 3H5V21H14.5A4.5 4.5 0 0 0 14.5 12H5" pathLength="1"/></g></g>',
  "italic": '<g data-l="all"><g data-l="I"><path d="M9.5 3L21.25 3M14.5 3L9.5 21M2.75 21L14.5 21" pathLength="1"/></g></g>',
  "underline": '<g data-l="all"><g data-l="U"><path d="M5 3V9A7 7 0 0 0 19 9V3" pathLength="1"/></g><g data-l="rule"><path d="M3.75 21.25L20.25 21.25" pathLength="1"/></g></g>',
  "undo": '<g data-l="all"><g data-l="arrow"><path d="M2.75 9L15.25 9A6 6 0 0 1 15.25 21L10 21M8.25 14.5L2.75 9L8.25 3.5" pathLength="1"/></g></g>',
  "redo": '<g data-l="all"><g data-l="arrow"><path d="M21.25 9L8.75 9A6 6 0 0 0 8.75 21L14 21M15.75 3.5L21.25 9L15.75 14.5" pathLength="1"/></g></g>',
  "copy": '<defs><mask id="copy-m0" maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36"><rect x="-6" y="-6" width="36" height="36" fill="#fff"/><g data-l="front"><path d="M8.75 13.7C8.75 11.657 8.75 10.361 9.555 9.555C10.361 8.75 11.657 8.75 13.7 8.75L16.3 8.75C18.343 8.75 19.639 8.75 20.445 9.555C21.25 10.361 21.25 11.657 21.25 13.7L21.25 16.3C21.25 18.343 21.25 19.639 20.445 20.445C19.639 21.25 18.343 21.25 16.3 21.25L13.7 21.25C11.657 21.25 10.361 21.25 9.555 20.445C8.75 19.639 8.75 18.343 8.75 16.3Z" fill="#000" stroke="#000" stroke-width="4.5" stroke-linejoin="round" pathLength="1"/></g></mask></defs><g data-l="all"><g mask="url(#copy-m0)"><g data-l="back"><path d="M2.75 7.7C2.75 5.657 2.75 4.361 3.555 3.555C4.361 2.75 5.657 2.75 7.7 2.75L10.3 2.75C12.343 2.75 13.639 2.75 14.445 3.555C15.25 4.361 15.25 5.657 15.25 7.7L15.25 10.3C15.25 12.343 15.25 13.639 14.445 14.445C13.639 15.25 12.343 15.25 10.3 15.25L7.7 15.25C5.657 15.25 4.361 15.25 3.555 14.445C2.75 13.639 2.75 12.343 2.75 10.3Z" pathLength="1"/></g></g><g data-l="front"><path d="M8.75 13.7C8.75 11.657 8.75 10.361 9.555 9.555C10.361 8.75 11.657 8.75 13.7 8.75L16.3 8.75C18.343 8.75 19.639 8.75 20.445 9.555C21.25 10.361 21.25 11.657 21.25 13.7L21.25 16.3C21.25 18.343 21.25 19.639 20.445 20.445C19.639 21.25 18.343 21.25 16.3 21.25L13.7 21.25C11.657 21.25 10.361 21.25 9.555 20.445C8.75 19.639 8.75 18.343 8.75 16.3Z" pathLength="1"/></g></g>',
  "trash": '<g data-l="all"><g data-l="can"><path d="M4.75 8.5L4.75 19.5C4.75 20.229 5.04 20.929 5.555 21.445C6.071 21.96 6.771 22.25 7.5 22.25L16.5 22.25C17.229 22.25 17.929 21.96 18.445 21.445C18.96 20.929 19.25 20.229 19.25 19.5L19.25 8.5" pathLength="1"/></g><g data-l="r1"><path d="M9.925 11L9.925 18.75" pathLength="1"/></g><g data-l="r2"><path d="M14.075 11L14.075 18.75" pathLength="1"/></g><g data-l="lid"><path d="M9 5L9 2.75C9 2.485 9.105 2.23 9.293 2.043C9.48 1.855 9.735 1.75 10 1.75L14 1.75C14.265 1.75 14.52 1.855 14.707 2.043C14.895 2.23 15 2.485 15 2.75L15 5M3.75 5L20.25 5" pathLength="1"/></g></g>',
  "check": '<g data-l="all"><g data-l="check"><path d="M2.74 11.787L9.241 18.288L21.24 5.112" pathLength="1"/></g></g>',
  "close": '<g data-l="all"><g data-l="x"><path d="M3.75 3.75L20.25 20.25M20.25 3.75L3.75 20.25" pathLength="1"/></g></g>',
  "chevron": '<g data-l="all"><g data-l="chev"><path d="M4 8L12 16L20 8" pathLength="1"/></g></g>',
  "calendar": '<g data-l="all"><g data-l="box"><path d="M2.75 10.4C2.75 7.242 2.75 5.24 3.995 3.995C5.24 2.75 7.242 2.75 10.4 2.75L13.6 2.75C16.758 2.75 18.76 2.75 20.005 3.995C21.25 5.24 21.25 7.242 21.25 10.4L21.25 13.6C21.25 16.758 21.25 18.76 20.005 20.005C18.76 21.25 16.758 21.25 13.6 21.25L10.4 21.25C7.242 21.25 5.24 21.25 3.995 20.005C2.75 18.76 2.75 16.758 2.75 13.6Z" pathLength="1"/></g><g data-l="band"><path d="M3.5 8.15L20.5 8.15" pathLength="1"/></g><g data-l="d0" data-vc="0"><path d="M6.66 12.487A0.84 0.84 0 1 1 8.34 12.487A0.84 0.84 0 1 1 6.66 12.487Z" fill="currentColor" stroke="none"/></g><g data-l="d1" data-vc="1"><path d="M11.16 12.487A0.84 0.84 0 1 1 12.84 12.487A0.84 0.84 0 1 1 11.16 12.487Z" fill="currentColor" stroke="none"/></g><g data-l="d2" data-vc="2"><path d="M15.66 12.487A0.84 0.84 0 1 1 17.34 12.487A0.84 0.84 0 1 1 15.66 12.487Z" fill="currentColor" stroke="none"/></g><g data-l="d3" data-vc="3"><path d="M6.66 16.913A0.84 0.84 0 1 1 8.34 16.913A0.84 0.84 0 1 1 6.66 16.913Z" fill="currentColor" stroke="none"/></g><g data-l="d4" data-vc="4"><path d="M11.16 16.913A0.84 0.84 0 1 1 12.84 16.913A0.84 0.84 0 1 1 11.16 16.913Z" fill="currentColor" stroke="none"/></g><g data-l="d5" data-vc="5"><path d="M15.66 16.913A0.84 0.84 0 1 1 17.34 16.913A0.84 0.84 0 1 1 15.66 16.913Z" fill="currentColor" stroke="none"/></g></g>',
  "clock": '<g data-l="all"><g data-l="face"><path d="M1.75 12A10.25 10.25 0 1 1 22.25 12A10.25 10.25 0 1 1 1.75 12Z" pathLength="1"/></g><g data-l="min"><path d="M12 12L12 5.5" pathLength="1"/></g><g data-l="hour"><path d="M12 12L16.3 14.5" pathLength="1"/></g></g>',
  "folder": '<g data-l="all"><g data-l="folder"><path d="M1.75 6.035C1.75 4.679 1.75 3.819 2.285 3.285C2.819 2.75 3.679 2.75 5.035 2.75L7.602 2.75C8.138 2.75 8.521 2.75 8.829 2.898C9.137 3.046 9.376 3.345 9.711 3.763L10.76 5.074C10.983 5.353 11.142 5.553 11.347 5.651C11.553 5.75 11.808 5.75 12.165 5.75L16.85 5.75C19.079 5.75 20.493 5.75 21.371 6.629C22.25 7.507 22.25 8.921 22.25 11.15L22.25 14.95C22.25 17.55 22.25 19.2 21.225 20.225C20.2 21.25 18.55 21.25 15.95 21.25L8.05 21.25C5.45 21.25 3.8 21.25 2.775 20.225C1.75 19.2 1.75 17.55 1.75 14.95Z" pathLength="1"/></g><g data-l="front"><path d="M6.25 9.25L17.75 9.25" pathLength="1"/></g></g>',
  "search": '<g data-l="all"><g data-l="lens"><path d="M2.25 11A8.75 8.75 0 1 1 19.75 11A8.75 8.75 0 1 1 2.25 11Z" pathLength="1"/></g><g data-l="handle"><path d="M17.187 17.187L21.25 21.25" pathLength="1"/></g></g>',
  "plus": '<g data-l="all"><g data-l="plus"><path d="M12 2.75L12 21.25M2.75 12L21.25 12" pathLength="1"/></g></g>',
  "minus": '<g data-l="all"><g data-l="minus"><path d="M2.75 12L21.25 12" pathLength="1"/></g></g>',
  "send": '<g data-l="all"><g data-l="plane"><path d="M5.356 12.209C2.877 11.487 1.866 11.193 1.824 10.338C1.782 9.484 2.759 9.092 5.156 8.13L18.361 2.832C20.296 2.055 21.18 1.7 21.74 2.26C22.3 2.82 21.946 3.704 21.17 5.64L15.876 18.848C14.916 21.243 14.524 22.22 13.67 22.179C12.816 22.137 12.521 21.127 11.797 18.65L10.478 14.134C10.421 13.938 10.381 13.8 10.29 13.71C10.2 13.619 10.062 13.579 9.866 13.522Z" pathLength="1"/></g><g data-l="fold"><path d="M10.34 13.66L17.331 6.669" pathLength="1"/></g></g>',
  "bell": '<g data-l="all"><g data-l="body"><path d="M4.75 10C4.75 5.996 7.996 2.75 12 2.75L12 2.75C16.004 2.75 19.25 5.996 19.25 10L19.25 16L4.75 16Z" pathLength="1"/></g><g data-l="rim"><path d="M2.75 16L21.25 16" pathLength="1"/></g><g data-l="clapper"><path d="M10 19.35C10 19.279 10 19.043 10.146 18.896C10.293 18.75 10.528 18.75 10.6 18.75L13.4 18.75C13.472 18.75 13.707 18.75 13.854 18.896C14 19.043 14 19.279 14 19.35L14 19.75C14 20.855 13.105 21.75 12 21.75L12 21.75C10.895 21.75 10 20.855 10 19.75Z" fill="currentColor" stroke="none"/></g></g>',
  "info": '<g data-l="all"><g data-l="ring"><path d="M1.75 12A10.25 10.25 0 1 1 22.25 12A10.25 10.25 0 1 1 1.75 12Z" pathLength="1"/></g><g data-l="dot"><path d="M10.638 6.25A1.362 1.362 0 1 1 13.362 6.25A1.362 1.362 0 1 1 10.638 6.25Z" fill="currentColor" stroke="none"/></g><g data-l="stem"><path d="M12 10.5L12 18.25" pathLength="1"/></g></g>',
  "upload": '<g data-l="all"><g data-l="tray"><path d="M2.75 14.5L2.75 18C2.75 18.862 3.092 19.689 3.702 20.298C4.311 20.908 5.138 21.25 6 21.25L18 21.25C18.862 21.25 19.689 20.908 20.298 20.298C20.908 19.689 21.25 18.862 21.25 18L21.25 14.5" pathLength="1"/></g><g data-l="shaft"><path d="M12 16.2L12 2.75" pathLength="1"/></g><g data-l="head"><path d="M6.5 8.25L12 2.75L17.5 8.25" pathLength="1"/></g></g>',
  "more": '<g data-l="all"><g data-l="d0" data-vc="0"><path d="M2.5 12A1.5 1.5 0 1 1 5.5 12A1.5 1.5 0 1 1 2.5 12Z" fill="currentColor" stroke="none"/></g><g data-l="d1" data-vc="1"><path d="M10.5 12A1.5 1.5 0 1 1 13.5 12A1.5 1.5 0 1 1 10.5 12Z" fill="currentColor" stroke="none"/></g><g data-l="d2" data-vc="2"><path d="M18.5 12A1.5 1.5 0 1 1 21.5 12A1.5 1.5 0 1 1 18.5 12Z" fill="currentColor" stroke="none"/></g></g>',
  "at": '<g data-l="all"><g data-l="ring"><path d="M7.75 12A4.25 4.25 0 1 1 16.25 12A4.25 4.25 0 1 1 7.75 12Z" pathLength="1"/></g><g data-l="tail"><path d="M16.25 7.75V12A3 3 0 0 0 22.25 12A10.25 10.25 0 1 0 17.125 20.877" pathLength="1"/></g></g>',
  "bell-off": "<defs><mask id=\"bell-off-m0\" maskUnits=\"userSpaceOnUse\" x=\"-6\" y=\"-6\" width=\"36\" height=\"36\"><rect x=\"-6\" y=\"-6\" width=\"36\" height=\"36\" fill=\"#fff\"/><g data-l=\"slash\"><path d=\"M3.03 1.97L22.03 20.97\" fill=\"none\" stroke=\"#000\" stroke-width=\"3\" stroke-linecap=\"round\" pathLength=\"1\"/></g></mask><mask id=\"bell-off-m1\" maskUnits=\"userSpaceOnUse\" x=\"-6\" y=\"-6\" width=\"36\" height=\"36\"><rect x=\"-6\" y=\"-6\" width=\"36\" height=\"36\" fill=\"#fff\"/><g data-l=\"slash\"><path d=\"M3.03 1.97L22.03 20.97\" fill=\"none\" stroke=\"#000\" stroke-width=\"3\" stroke-linecap=\"round\" pathLength=\"1\"/></g></mask><mask id=\"bell-off-m2\" maskUnits=\"userSpaceOnUse\" x=\"-6\" y=\"-6\" width=\"36\" height=\"36\"><rect x=\"-6\" y=\"-6\" width=\"36\" height=\"36\" fill=\"#fff\"/><g data-l=\"slash\"><path d=\"M3.03 1.97L22.03 20.97\" fill=\"none\" stroke=\"#000\" stroke-width=\"3\" stroke-linecap=\"round\" pathLength=\"1\"/></g></mask></defs><g data-l=\"all\"><g mask=\"url(#bell-off-m0)\"><g data-l=\"body\"><path d=\"M5.975 5.967C7.276 4.027 9.489 2.75 12 2.75L12 2.75C16.004 2.75 19.25 5.996 19.25 10L19.25 16M18.1 16L4.75 16L4.75 10C4.75 7.98 5.576 6.154 6.908 4.839\" pathLength=\"1\"/></g></g><g mask=\"url(#bell-off-m1)\"><g data-l=\"rim\"><path d=\"M2.75 16L18.1 16\" pathLength=\"1\"/></g></g><g mask=\"url(#bell-off-m2)\"><g data-l=\"clapper\"><path d=\"M10 19.35C10 19.279 10 19.043 10.146 18.896C10.293 18.75 10.528 18.75 10.6 18.75L13.4 18.75C13.472 18.75 13.707 18.75 13.854 18.896C14 19.043 14 19.279 14 19.35L14 19.75C14 20.855 13.105 21.75 12 21.75L12 21.75C10.895 21.75 10 20.855 10 19.75Z\" fill=\"currentColor\" stroke=\"none\"/></g></g><g data-l=\"slash\"><path d=\"M3.03 3.03L20.97 20.97\" pathLength=\"1\"/></g></g>",
  "folder-open": "<g data-l=\"all\"><g data-l=\"folder\"><path d=\"M1.75 6.035C1.75 4.679 1.75 3.819 2.285 3.285C2.819 2.75 3.679 2.75 5.035 2.75L7.602 2.75C8.138 2.75 8.521 2.75 8.829 2.898C9.137 3.046 9.376 3.345 9.711 3.763L10.76 5.074C10.983 5.353 11.142 5.553 11.347 5.651C11.553 5.75 11.808 5.75 12.165 5.75L14.975 5.75C16.74 5.75 17.859 5.75 18.554 6.446C19.25 7.141 19.25 8.26 19.25 10.025L19.25 10.75L20.102 10.75C20.989 10.75 21.505 10.75 21.775 11.108C22.045 11.466 21.904 11.963 21.66 12.815L20.043 18.476C19.715 19.621 19.495 20.393 18.927 20.821C18.359 21.25 17.556 21.25 16.365 21.25L8.05 21.25C5.45 21.25 3.8 21.25 2.775 20.225C1.75 19.2 1.75 17.55 1.75 14.95Z\" pathLength=\"1\"/></g><g data-l=\"front\"><path d=\"M19.25 10.75H4.75L2.24 19.536\" pathLength=\"1\"/></g></g>",
};

let maskSeq = 0;

// copy and bell-off use masks; give every instance its own mask ids so repeated icons on one page stay valid.
function inner(name) {
  const markup = Object.prototype.hasOwnProperty.call(ICONS, name) ? ICONS[name] : ICONS.info;
  if (!/id="(copy|bell-off)-m\d"/.test(markup)) return markup;
  maskSeq += 1;
  return markup.replace(/id="(copy|bell-off)-m(\d)"/g, 'id="ds-$1-m$2-' + maskSeq + '"')
    .replace(/url\(#(copy|bell-off)-m(\d)\)/g, 'url(#ds-$1-m$2-' + maskSeq + ')');
}

function key(name) {
  return Object.prototype.hasOwnProperty.call(ICONS, name) ? name : "info";
}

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
  svg.setAttribute("data-icon", key(name));
  svg.setAttribute("data-variant", "outline");
  svg.setAttribute("data-s", "1.5");
  svg.style.display = "block";
  svg.style.flex = "none";
  svg.style.overflow = "visible";
  svg.innerHTML = inner(name);
  return svg;
}

export function iconHTML(name, size = 18) {
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-icon="' + key(name) + '" data-variant="outline" data-s="1.5" style="display:block;flex:none;overflow:visible">' + inner(name) + '</svg>';
}

export { mountIconMotion, swapIcon, toggleIconSwap, ICON_SWAP };

if (typeof document !== "undefined") mountIconMotion();

import { iconHTML } from "../src/components/icons.js";

export function iconInner(name, size = 18) {
  const html = iconHTML(name, size);
  const openEnd = html.indexOf(">");
  return html.slice(openEnd + 1, html.lastIndexOf("</svg>"));
}

export function iconSvgAttrs(name, size = 18, rotate) {
  const style = { display: "block", flex: "none", overflow: "visible" };
  if (rotate) style.transform = "rotate(" + rotate + "deg)";
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    "data-icon": name,
    "data-variant": "outline",
    "data-s": "1.5",
    style,
  };
}

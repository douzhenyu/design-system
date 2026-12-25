import { h } from "vue";
import { iconInner, iconSvgAttrs } from "../../icon-glyph.js";

export function IconGlyph(props) {
  const name = props.name;
  const size = props.size ?? 18;
  const attrs = iconSvgAttrs(name, size, props.rotate);
  return h("svg", {
    width: attrs.width,
    height: attrs.height,
    viewBox: attrs.viewBox,
    fill: attrs.fill,
    stroke: attrs.stroke,
    "stroke-width": attrs.strokeWidth,
    "stroke-linecap": attrs.strokeLinecap,
    "stroke-linejoin": attrs.strokeLinejoin,
    "aria-hidden": attrs["aria-hidden"],
    "data-icon": attrs["data-icon"],
    "data-variant": attrs["data-variant"],
    "data-s": attrs["data-s"],
    style: attrs.style,
    innerHTML: iconInner(name, size),
  });
}

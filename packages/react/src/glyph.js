import { createElement as h } from "react";
import { iconInner, iconSvgAttrs } from "../../icon-glyph.js";

export function IconGlyph({ name, size = 18, rotate }) {
  return h("svg", {
    ...iconSvgAttrs(name, size, rotate),
    dangerouslySetInnerHTML: { __html: iconInner(name, size) },
  });
}

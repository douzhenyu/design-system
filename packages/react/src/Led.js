import { createElement as h } from "react";
import { cx } from "./utils.js";

const KINDS = new Set(["on", "off", "success", "info", "alert", "warn"]);

export function Led({ kind = "off", className, ...rest }) {
  const k = KINDS.has(kind) ? kind : "off";
  return h("span", {
    ...rest,
    className: cx("ds-led", "ds-led-" + k, className),
    "aria-hidden": "true",
  });
}

export function LedStrip({ lit = 0, count = 12, currentKind, className, ...rest }) {
  const kids = [];
  for (let i = 0; i < count; i++) {
    let k = "off";
    if (i < lit) k = "on";
    if (currentKind && i === lit) k = currentKind;
    kids.push(h(Led, { key: i, kind: k }));
  }
  return h("span", { ...rest, className: cx("ds-led-strip", className) }, kids);
}

export function Tag({ tone, glow, children, className, led, ...rest }) {
  return h("span", {
    ...rest,
    className: cx(
      "ds-tag",
      tone && "ds-tag-" + tone,
      glow && "ds-cglow",
      glow && tone && "ds-cglow-" + tone,
      className,
    ),
  }, led ? h(Led, { kind: led }) : null, children);
}

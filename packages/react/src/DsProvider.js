import { createElement as h, forwardRef } from "react";
import { cx } from "./utils.js";

/**
 * Optional root. Adds class "ds". theme="light" sets data-theme="light".
 * reduced adds class ds-reduced. You can also put className="ds" on your own root.
 */
export const DsProvider = forwardRef(function DsProvider(props, ref) {
  const { theme, reduced, className, as = "div", children, ...rest } = props;
  return h(as, {
    ...rest,
    ref,
    className: cx("ds", reduced && "ds-reduced", className),
    "data-theme": theme === "light" ? "light" : undefined,
  }, children);
});

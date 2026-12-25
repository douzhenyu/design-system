import { createElement as h, forwardRef, useEffect, useRef } from "react";
import { cx, useControllable } from "./utils.js";
import { Led, Tag } from "./Led.js";
import { IconGlyph } from "./glyph.js";
import { mountSlider } from "../../../src/components/slider.js";

function mergeRefs(...refs) {
  return (value) => {
    for (const r of refs) {
      if (typeof r === "function") r(value);
      else if (r) r.current = value;
    }
  };
}

export const Button = forwardRef(function Button(props, ref) {
  const { variant = "primary", loading, className, children, disabled, type = "button", ...rest } = props;
  return h("button", {
    ...rest,
    ref,
    type,
    disabled: disabled || loading || undefined,
    className: cx("ds-btn", "ds-btn-" + variant, loading && "ds-btn-loading", "ds-focus", className),
  }, loading ? h("span", { className: "ds-spin" }) : null, children);
});

export const Input = forwardRef(function Input(props, ref) {
  const { error, className, ...rest } = props;
  return h("input", {
    ...rest,
    ref,
    className: cx("ds-input", "ds-focus", error && "ds-error", className),
  });
});

export function Field({ label, hint, error, className, children, ...rest }) {
  return h("label", { ...rest, className: cx("ds-field", className) },
    label ? h("span", null, label) : null,
    children,
    hint || error ? h("div", { className: cx("ds-hint", error && "ds-error") }, error || hint) : null,
  );
}

export const Textarea = forwardRef(function Textarea(props, ref) {
  const { error, className, ...rest } = props;
  return h("textarea", {
    ...rest,
    ref,
    className: cx("ds-textarea", "ds-focus", error && "ds-error", className),
  });
});

export const Card = forwardRef(function Card(props, ref) {
  const { pressed, onPressedChange, className, children, as = "button", ...rest } = props;
  const [val, setVal] = useControllable(pressed, false, onPressedChange);
  const isBtn = as === "button";
  return h(as, {
    ...rest,
    ref,
    type: isBtn ? (rest.type || "button") : undefined,
    className: cx("ds-card", "ds-focus", className),
    "aria-pressed": isBtn ? (val ? "true" : "false") : undefined,
    onClick: (e) => {
      rest.onClick?.(e);
      if (isBtn) setVal(!val);
    },
  }, children);
});

/** Badge uses Tag markup (ds-tag), matching examples. */
export function Badge({
  tone = "neutral",
  glow,
  led,
  onClose,
  className,
  children,
  ...rest
}) {
  const ledKind = led || (tone === "success" ? "success" : tone === "info" ? "info" : tone === "danger" ? "alert" : null);
  const doGlow = glow ?? (tone === "success" || tone === "info" || tone === "danger");
  return h("span", {
    ...rest,
    className: cx(
      "ds-tag",
      tone && "ds-tag-" + tone,
      doGlow && "ds-cglow",
      doGlow && tone && tone !== "neutral" && "ds-cglow-" + tone,
      className,
    ),
  },
    ledKind ? h(Led, { kind: ledKind }) : null,
    children,
    onClose ? h("button", {
      type: "button",
      className: "ds-tag-x",
      "aria-label": "关闭",
      title: "关闭",
      "data-icon": "close",
      "data-size": "16",
      onClick: onClose,
    }, h(IconGlyph, { name: "close", size: 16 })) : null,
  );
}

export function Avatar({ name, src, size, className, ...rest }) {
  const initials = (name || "?").trim().slice(0, 2);
  return h("span", {
    ...rest,
    className: cx("ds-avatar", size && "ds-avatar-" + size, className),
    title: name,
  }, src ? h("img", { src, alt: name || "" }) : initials);
}

/** Progress is an LED strip (ds-progress-row + ds-led-strip), not a bar. */
export function Progress({ value = 0, max = 12, count, className, ...rest }) {
  const total = count ?? max ?? 12;
  const lit = Math.max(0, Math.min(total, Math.round(Number(value))));
  const leds = [];
  for (let i = 0; i < total; i++) {
    leds.push(h(Led, { key: i, kind: i < lit ? "on" : "off" }));
  }
  return h("div", {
    ...rest,
    className: cx("ds-progress-row", className),
    role: "progressbar",
    "aria-valuenow": lit,
    "aria-valuemin": 0,
    "aria-valuemax": total,
  },
    h("span", { className: "ds-led-strip" }, leds),
    h("span", { className: "ds-mono", style: { fontSize: 12 } }, lit + "/" + total),
  );
}

export function EmptyState({ title, description, action, className, children, ...rest }) {
  return h("div", { ...rest, className: cx("ds-empty", className) },
    h(Led, { kind: "off" }),
    title ? h("div", { className: "ds-empty-title" }, title) : null,
    description ? h("div", null, description) : null,
    action || children,
  );
}

export const Switch = forwardRef(function Switch(props, ref) {
  const { checked, defaultChecked = false, onCheckedChange, className, disabled, ...rest } = props;
  const [on, setOn] = useControllable(checked, defaultChecked, onCheckedChange);
  return h("button", {
    ...rest,
    ref,
    type: "button",
    role: "switch",
    disabled,
    "aria-checked": on ? "true" : "false",
    className: cx("ds-switch", "ds-focus", className),
    onClick: (e) => {
      rest.onClick?.(e);
      if (!disabled) setOn(!on);
    },
  });
});

const CHECK_SVG = h("svg", { width: 14, height: 14, viewBox: "0 0 14 14", "aria-hidden": "true" },
  h("path", { d: "M3 7.3l2.6 2.6L11 4.4", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }));

export const Checkbox = forwardRef(function Checkbox(props, ref) {
  const { checked, defaultChecked = false, indeterminate, onCheckedChange, className, disabled, ...rest } = props;
  const [on, setOn] = useControllable(checked, defaultChecked, onCheckedChange);
  const aria = indeterminate ? "mixed" : on ? "true" : "false";
  return h("button", {
    ...rest,
    ref,
    type: "button",
    role: "checkbox",
    disabled,
    "aria-checked": aria,
    className: cx("ds-check", "ds-focus", className),
    onClick: (e) => {
      rest.onClick?.(e);
      if (!disabled) setOn(!on);
    },
  }, on && !indeterminate ? CHECK_SVG : null);
});

export const Radio = forwardRef(function Radio(props, ref) {
  const { checked, className, disabled, ...rest } = props;
  return h("button", {
    ...rest,
    ref,
    type: "button",
    role: "radio",
    disabled,
    "aria-checked": checked ? "true" : "false",
    className: cx("ds-radio", "ds-focus", className),
  });
});

export function RadioGroup({ value, defaultValue, onValueChange, className, children, ...rest }) {
  const [val, setVal] = useControllable(value, defaultValue, onValueChange);
  return h("div", {
    ...rest,
    className: cx("ds-radio-group", className),
    role: "radiogroup",
    onClick: (e) => {
      rest.onClick?.(e);
      const btn = e.target.closest?.(".ds-radio");
      if (!btn || btn.disabled) return;
      const v = btn.getAttribute("data-value") ?? btn.value;
      if (v != null) setVal(v);
    },
  }, typeof children === "function" ? children({ value: val, setValue: setVal }) : children);
}

export const Slider = forwardRef(function Slider(props, ref) {
  const {
    value, defaultValue = 40, min = 0, max = 100, disabled, onChange, className, showValue = true, ...rest
  } = props;
  const [val, setVal] = useControllable(value, defaultValue, onChange);
  const rootRef = useRef(null);
  const apiRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountSlider(el, {
      value: val,
      min,
      max,
      disabled: !!disabled,
      onChange: (v) => setVal(v),
    });
    apiRef.current = api;
    return () => api?.destroy?.();
  }, [min, max, disabled]);

  useEffect(() => {
    if (apiRef.current && value !== undefined) {
      apiRef.current.setValue?.(value, false);
    }
  }, [value]);

  return h("div", {
    ...rest,
    ref: mergeRefs(rootRef, ref),
    className: cx("ds-slider", disabled && "ds-disabled", className),
    "data-slider-root": "",
  },
    h("div", { className: "ds-slider-track", "data-slider-track": "" },
      h("div", { className: "ds-slider-rail" }),
      h("div", { className: "ds-slider-fill", "data-slider-fill": "" }),
      h("button", {
        type: "button",
        className: "ds-slider-thumb ds-focus",
        "data-slider-thumb": "",
        role: "slider",
        "aria-valuemin": min,
        "aria-valuemax": max,
        "aria-valuenow": val,
        "aria-disabled": disabled ? "true" : undefined,
        disabled: disabled || undefined,
      }),
    ),
    showValue ? h("div", { className: "ds-slider-value", "data-slider-value": "" }, val + "%") : null,
  );
});

export { Tag };

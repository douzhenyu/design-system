import { createElement as h, forwardRef, useEffect, useRef, useState, useMemo } from "react";
import { cx, useControllable } from "./utils.js";
import { Led } from "./Led.js";
import {
  mountDatePicker,
  mountTimePicker,
  mountCommandPalette,
  mountNumberInput,
  mountTagInput,
  mountOtp,
  mountAccordion,
  mountTree,
  mountSteps,
  mountCodeBlock,
  mountChart,
  mountStreamingText,
  mountNotification,
  mountPopconfirm,
  mountHoverCard,
  mountUpload,
  mountComposer,
  mountApproval,
} from "../../../src/components/interactions.js";
import { mountTerminal } from "../../../src/components/terminal.js";
import { mountToolbar } from "../../../src/components/toolbar.js";

function mergeRefs(...refs) {
  return (value) => {
    for (const r of refs) {
      if (typeof r === "function") r(value);
      else if (r) r.current = value;
    }
  };
}

/* ---------- Tooltip / Popover / Popconfirm / HoverCard ---------- */
export function Tooltip({ content, children, className, ...rest }) {
  return h("span", { ...rest, className: cx("ds-tooltip-wrap", className) },
    children,
    h("span", { className: "ds-tooltip", role: "tooltip" }, content),
  );
}

export function Popover({ open, defaultOpen = false, onOpenChange, content, children, className, ...rest }) {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  return h("span", { ...rest, className: cx("ds-popover-wrap", className) },
    typeof children === "function"
      ? children({ open: isOpen, setOpen })
      : h("button", {
          type: "button",
          className: "ds-btn ds-btn-secondary ds-focus",
          "aria-expanded": isOpen ? "true" : "false",
          onClick: () => setOpen(!isOpen),
        }, children),
    h("div", { className: "ds-popover", hidden: !isOpen, role: "dialog" }, content),
  );
}

export function Popconfirm({
  title = "确认？", confirmText = "确认", cancelText = "取消",
  onConfirm, onCancel, children, className, ...rest
}) {
  const rootRef = useRef(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [open]);
  return h("span", { ...rest, ref: rootRef, className: cx("ds-popconfirm", className), "data-popconfirm": "" },
    h("button", {
      type: "button",
      className: "ds-btn ds-btn-danger ds-focus",
      "aria-expanded": open ? "true" : "false",
      onClick: () => setOpen((o) => !o),
    }, children || "删除"),
    h("div", { className: "ds-popconfirm-panel", hidden: !open, role: "dialog" },
      h("div", null, title),
      h("div", { className: "ds-popconfirm-actions" },
        h("button", {
          type: "button",
          className: "ds-btn ds-btn-secondary ds-focus",
          onClick: () => { setOpen(false); onCancel?.(); },
        }, cancelText),
        h("button", {
          type: "button",
          className: "ds-btn ds-btn-danger ds-focus",
          onClick: () => { setOpen(false); onConfirm?.(); },
        }, confirmText),
      ),
    ),
  );
}

export function HoverCard({ content, children, className, ...rest }) {
  const [open, setOpen] = useState(false);
  return h("span", {
    ...rest,
    className: cx("ds-hovercard-wrap", className),
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false),
  },
    children,
    h("div", { className: "ds-hovercard", hidden: !open, role: "dialog" }, content),
  );
}

/* ---------- Toast / Notification ---------- */
export function Toast({ tone, title, description, className, onClose, ...rest }) {
  return h("div", {
    ...rest,
    className: cx("ds-toast", tone && "ds-toast-" + tone, className),
    role: "status",
  },
    tone ? h(Led, { kind: tone === "danger" ? "alert" : tone === "success" ? "success" : tone === "warning" ? "warn" : "info" }) : null,
    h("div", { className: "ds-toast-body" },
      title ? h("div", { className: "ds-toast-title" }, title) : null,
      description ? h("div", { className: "ds-toast-desc" }, description) : null,
    ),
    onClose ? h("button", {
      type: "button",
      className: "ds-iconbtn ds-focus",
      "aria-label": "关闭",
      onClick: onClose,
    }, "×") : null,
  );
}

export function Notification({ items = [], className, ...rest }) {
  const rootRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountNotification(el);
    return () => api?.destroy?.();
  }, [items.length]);
  return h("div", { ...rest, ref: rootRef, className: cx("ds-notif", className), "data-notif": "" },
    items.map((it, i) => h("div", {
      key: it.id ?? i,
      className: cx("ds-notif-item", it.tone && "ds-notif-" + it.tone),
    },
      h(Led, { kind: it.led || "info" }),
      h("div", null,
        h("div", { className: "ds-notif-title" }, it.title),
        it.body ? h("div", { className: "ds-notif-body" }, it.body) : null,
      ),
    )),
  );
}

/* ---------- Table / Toolbar / Accordion / Tree / Steps ---------- */
export function Table({ columns = [], rows = [], className, ...rest }) {
  return h("div", { ...rest, className: cx("ds-table-wrap", className) },
    h("table", { className: "ds-table" },
      h("thead", null, h("tr", null, columns.map((c) => h("th", { key: c.key || c }, c.label ?? c)))),
      h("tbody", null, rows.map((row, i) => h("tr", { key: row.id ?? i },
        columns.map((c) => {
          const key = c.key || c;
          return h("td", { key }, row[key]);
        }),
      ))),
    ),
  );
}

export function Toolbar({ children, className, ...rest }) {
  const rootRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountToolbar(el);
    return () => api?.destroy?.();
  }, []);
  return h("div", { ...rest, ref: rootRef, className: cx("ds-toolbar", className), "data-toolbar": "" }, children);
}

export function Accordion({ items = [], value, defaultValue, onValueChange, multiple = false, className, ...rest }) {
  const [val, setVal] = useControllable(
    value,
    defaultValue ?? (multiple ? [] : items[0]?.value),
    onValueChange,
  );
  const openSet = useMemo(() => {
    if (multiple) return new Set(Array.isArray(val) ? val : []);
    return new Set(val != null ? [val] : []);
  }, [val, multiple]);

  function toggle(v) {
    if (multiple) {
      const next = new Set(openSet);
      if (next.has(v)) next.delete(v); else next.add(v);
      setVal([...next]);
    } else {
      setVal(openSet.has(v) ? null : v);
    }
  }

  return h("div", { ...rest, className: cx("ds-accordion", className), "data-accordion": "" },
    items.map((it) => {
      const open = openSet.has(it.value);
      return h("div", { key: it.value, className: "ds-acc-item" },
        h("button", {
          type: "button",
          className: "ds-acc-trigger ds-focus",
          "aria-expanded": open ? "true" : "false",
          onClick: () => toggle(it.value),
        }, it.label, h("span", { className: "ds-acc-caret" })),
        h("div", { className: "ds-acc-panel", hidden: !open }, it.content),
      );
    }),
  );
}

export function Tree({ className, children, ...rest }) {
  return h("div", { ...rest, className: cx("ds-tree", className), "data-tree": "" }, children);
}

export function TreeNode({ label, selected, expanded, onExpandChange, onSelect, children, icon, className, ...rest }) {
  const [open, setOpen] = useControllable(expanded, true, onExpandChange);
  const hasKids = !!children;
  return h("div", rest,
    h("div", { className: "ds-tree-row" },
      hasKids
        ? h("button", {
            type: "button",
            className: "ds-tree-toggle",
            "aria-expanded": open ? "true" : "false",
            onClick: () => setOpen(!open),
          })
        : h("span", { className: "ds-tree-toggle" }),
      h("button", {
        type: "button",
        className: cx("ds-tree-node", "ds-focus", className),
        "aria-selected": selected ? "true" : "false",
        onClick: onSelect,
      }, icon, label),
    ),
    hasKids ? h("div", { className: "ds-tree-children", hidden: !open }, children) : null,
  );
}

export function Steps({ steps = [], current = 0, status = "running", className, ...rest }) {
  return h("ol", { ...rest, className: cx("ds-steps", className), "data-steps": "", "data-status": status },
    steps.map((s, i) => {
      let state = "todo";
      if (i < current) state = "done";
      if (i === current) state = status === "failed" ? "failed" : status === "warning" ? "warning" : "current";
      return h("li", {
        key: s.value ?? i,
        className: cx("ds-step", "ds-step-" + state),
        "aria-current": i === current ? "step" : undefined,
      },
        h("span", { className: "ds-step-index" }, i + 1),
        h("span", { className: "ds-step-label" }, s.label ?? s),
      );
    }),
  );
}

/* ---------- NumberInput / TagInput / OneTimeCode ---------- */
export function NumberInput({
  value, defaultValue = 0, min, max, step = 1, onChange, disabled, className, ...rest
}) {
  const [val, setVal] = useControllable(value, defaultValue, onChange);
  function clamp(n) {
    let x = Number(n);
    if (min != null && x < min) x = min;
    if (max != null && x > max) x = max;
    return x;
  }
  return h("div", { ...rest, className: cx("ds-number", className), "data-number": "" },
    h("button", {
      type: "button",
      className: "ds-number-btn ds-focus",
      disabled,
      "aria-label": "减少",
      onClick: () => setVal(clamp(Number(val) - step)),
    }, "−"),
    h("input", {
      className: "ds-input ds-focus",
      type: "number",
      value: val,
      disabled,
      min, max, step,
      onChange: (e) => setVal(clamp(e.target.value)),
    }),
    h("button", {
      type: "button",
      className: "ds-number-btn ds-focus",
      disabled,
      "aria-label": "增加",
      onClick: () => setVal(clamp(Number(val) + step)),
    }, "+"),
  );
}

export function TagInput({
  value, defaultValue = [], onChange, placeholder = "添加标签", className, ...rest
}) {
  const [tags, setTags] = useControllable(value, defaultValue, onChange);
  const [text, setText] = useState("");
  function add(t) {
    const v = t.trim();
    if (!v || tags.includes(v)) return;
    setTags([...tags, v]);
    setText("");
  }
  function remove(t) {
    setTags(tags.filter((x) => x !== t));
  }
  return h("div", { ...rest, className: cx("ds-taginput", className), "data-taginput": "" },
    tags.map((t) => h("span", { key: t, className: "ds-tag" },
      t,
      h("button", { type: "button", className: "ds-tag-remove", "aria-label": "移除", onClick: () => remove(t) }, "×"),
    )),
    h("input", {
      className: "ds-taginput-field ds-focus",
      value: text,
      placeholder,
      onChange: (e) => setText(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === ",") {
          e.preventDefault();
          add(text);
        } else if (e.key === "Backspace" && !text && tags.length) {
          remove(tags[tags.length - 1]);
        }
      },
    }),
  );
}

export function OneTimeCode({
  length = 6, value, defaultValue = "", onChange, onComplete, className, ...rest
}) {
  const [val, setVal] = useControllable(value, defaultValue, onChange);
  const digits = String(val).padEnd(length, " ").slice(0, length).split("");
  const refs = useRef([]);
  function updateAt(i, ch) {
    const arr = String(val).padEnd(length, " ").split("");
    arr[i] = ch;
    const next = arr.join("").replace(/ /g, "").slice(0, length);
    setVal(next);
    if (next.length === length) onComplete?.(next);
  }
  return h("div", { ...rest, className: cx("ds-otp", className), "data-otp": "" },
    Array.from({ length }, (_, i) => h("input", {
      key: i,
      ref: (el) => { refs.current[i] = el; },
      className: "ds-otp-cell ds-focus",
      inputMode: "numeric",
      maxLength: 1,
      value: (digits[i] || "").trim(),
      onChange: (e) => {
        const d = e.target.value.replace(/\D/g, "").slice(-1);
        updateAt(i, d);
        if (d && refs.current[i + 1]) refs.current[i + 1].focus();
      },
      onKeyDown: (e) => {
        if (e.key === "Backspace" && !digits[i]?.trim() && refs.current[i - 1]) {
          refs.current[i - 1].focus();
        }
      },
    })),
  );
}

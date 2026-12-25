import { createElement as h, useEffect, useRef, useState, useMemo } from "react";
import { cx, useControllable } from "./utils.js";
import { Led } from "./Led.js";
import { IconGlyph } from "./glyph.js";
import { mountToolbar } from "../../../src/components/toolbar.js";

export function Tooltip({ content, children, className, ...rest }) {
  return h("span", { ...rest, className: cx("ds-tip-wrap", className) },
    children,
    h("span", { className: "ds-tip", role: "tooltip" }, content),
  );
}

export function Popover({ open, defaultOpen = false, onOpenChange, content, children, className, ...rest }) {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const rootRef = useRef(null);
  useEffect(() => {
    if (!isOpen) return undefined;
    const onDoc = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, setOpen]);
  return h("div", { ...rest, ref: rootRef, className: cx("ds-pop", className), "data-popover": "" },
    typeof children === "function"
      ? children({ open: isOpen, setOpen })
      : h("button", {
          type: "button",
          className: "ds-btn ds-btn-secondary ds-focus",
          "data-popover-open": "",
          "aria-expanded": isOpen ? "true" : "false",
          onClick: () => setOpen(!isOpen),
        }, children),
    h("div", { className: "ds-menu", hidden: !isOpen, role: "menu" }, content),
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
  return h("div", { ...rest, ref: rootRef, className: cx("ds-popconfirm", className), "data-popconfirm": "" },
    h("button", {
      type: "button",
      className: "ds-btn ds-btn-danger ds-focus",
      "data-popconfirm-open": "",
      "aria-expanded": open ? "true" : "false",
      onClick: () => setOpen((o) => !o),
    }, children || "删除"),
    h("div", { className: "ds-popconfirm-panel", hidden: !open, role: "dialog" },
      h("div", null, title),
      h("div", { className: "ex-row", style: { gap: 8, marginTop: 8 } },
        h("button", {
          type: "button",
          className: "ds-btn ds-btn-secondary ds-focus",
          "data-popconfirm-close": "",
          onClick: () => { setOpen(false); onCancel?.(); },
        }, cancelText),
        h("button", {
          type: "button",
          className: "ds-btn ds-btn-danger ds-focus",
          "data-popconfirm-close": "",
          onClick: () => { setOpen(false); onConfirm?.(); },
        }, confirmText),
      ),
    ),
  );
}

export function HoverCard({ content, children, className, ...rest }) {
  const [open, setOpen] = useState(false);
  return h("div", {
    ...rest,
    className: cx("ds-hovercard", className),
    "data-hovercard": "",
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false),
  },
    children,
    h("div", { className: "ds-hovercard-panel", hidden: !open, role: "dialog" }, content),
  );
}

export function Toast({ tone, children, className, onClose, ...rest }) {
  const ledKind = tone === "danger" ? "alert" : tone === "success" ? "success" : tone === "info" ? "info" : tone === "warning" ? "off" : null;
  return h("div", {
    ...rest,
    className: cx("ds-toast", className),
    role: "status",
  },
    ledKind ? h(Led, { kind: ledKind }) : null,
    h("span", null, children),
    h("button", {
      type: "button",
      className: "ds-toast-x ds-focus",
      "aria-label": "关闭",
      title: "关闭",
      "data-icon": "close",
      "data-size": "16",
      onClick: onClose,
    }, h(IconGlyph, { name: "close", size: 16 })),
  );
}

export function Notification({
  items = [],
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  ...rest
}) {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const hasAlert = items.some((it) => it.led === "alert" || it.tone === "danger");
  return h("div", {
    ...rest,
    className: cx("ds-notif-bell", className),
    "data-notification": "",
  },
    h("button", {
      type: "button",
      className: "ds-iconbtn ds-focus",
      "data-notif-toggle": "",
      "aria-label": "通知",
      title: "通知",
      "aria-expanded": isOpen ? "true" : "false",
      onClick: () => setOpen(!isOpen),
      "data-icon": "bell",
    }, h(IconGlyph, { name: "bell", size: 18 })),
    hasAlert ? h("span", { className: "ds-notif-dot ds-led ds-led-alert", "aria-hidden": "true" }) : null,
    h("div", { className: "ds-notif-panel", hidden: !isOpen },
      items.map((it, i) => h("div", {
        key: it.id ?? i,
        className: "ds-notif-item",
      },
        h(Led, { kind: it.led || (it.tone === "danger" ? "alert" : it.tone === "success" ? "success" : "info") }),
        h("div", null,
          h("div", null, it.title),
          it.body ? h("div", { style: { fontSize: 12, color: "var(--textSecondary)" } }, it.body) : null,
        ),
      )),
    ),
  );
}

export function Table({ columns = [], rows = [], className, ...rest }) {
  return h("table", { ...rest, className },
    h("thead", null, h("tr", null, columns.map((c) => h("th", { key: c.key || c }, c.label ?? c)))),
    h("tbody", null, rows.map((row, i) => h("tr", { key: row.id ?? i, className: "ds-tr" },
      columns.map((c) => {
        const key = c.key || c;
        return h("td", { key }, row[key]);
      }),
    ))),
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

  return h("div", { ...rest, className: cx("ds-acc", className), "data-accordion": "" },
    items.map((it) => {
      const open = openSet.has(it.value);
      return h("div", { key: it.value, className: "ds-acc-item" },
        h("button", {
          type: "button",
          className: "ds-acc-head ds-focus",
          "aria-expanded": open ? "true" : "false",
          onClick: () => toggle(it.value),
        }, h("span", null, it.label), h("span", { className: "ds-acc-caret", "data-icon": "chevron", "data-size": "18", "aria-hidden": "true" }, h(IconGlyph, { name: "chevron", size: 18 }))),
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
            "data-tree-toggle": "",
            "aria-expanded": open ? "true" : "false",
            "aria-label": open ? "收起" : "展开",
            title: open ? "收起" : "展开",
            "data-icon": "chevron",
            "data-size": "16",
            onClick: () => setOpen(!open),
          }, h(IconGlyph, { name: "chevron", size: 16 }))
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

export function Steps({
  steps = [],
  current = 0,
  status = "running",
  vertical = false,
  className,
  ...rest
}) {
  return h("div", {
    ...rest,
    className: cx("ds-steps", vertical ? "ds-steps-v" : "ds-steps-h", className),
    "data-steps": "",
    "data-scenario": status,
  },
    steps.map((s, i) => {
      let state = "todo";
      if (status === "done") state = i === steps.length - 1 ? "success" : "done";
      else if (i < current) state = "done";
      else if (i === current) {
        state = status === "failed" ? "failed" : status === "warning" ? "warning" : "active";
      }
      const ledKind = state === "done" ? "on" : state === "success" ? "success" : state === "active" ? "info" : state === "failed" ? "alert" : "off";
      const next = i < steps.length - 1
        ? (status === "done" ? (i + 1 === steps.length - 1 ? "success" : "done") : (i + 1 < current ? "done" : i + 1 === current ? (status === "failed" ? "failed" : "active") : "todo"))
        : null;
      const passed = i < steps.length - 1 && (state === "done" || state === "success") && next !== "todo";
      const clickable = state === "done" || state === "success";
      return h("div", { key: s.value ?? i, className: "ds-step" },
        h("div", { className: "ds-step-rail" },
          h(Led, { kind: ledKind }),
          i < steps.length - 1 ? h("span", { className: cx("ds-step-line", passed && "ds-passed"), "aria-hidden": "true" }) : null,
        ),
        h("div", { className: "ds-step-body" },
          h("button", {
            type: "button",
            className: cx("ds-step-btn", "ds-focus", clickable && "ds-clickable"),
            disabled: !clickable,
          },
            h("span", { className: "ds-mono", style: { fontSize: 12, color: "var(--textSecondary)", marginRight: 8 } }, String(i + 1).padStart(2, "0")),
            h("span", { className: cx("ds-step-title", state === "todo" && "ds-todo") }, s.label ?? s),
          ),
          h("div", { className: cx("ds-step-desc", state === "failed" && "ds-failed") },
            state === "failed" ? (s.failedDesc || "失败") : state === "warning" ? (s.warningDesc || "注意") : (s.description || ""),
          ),
        ),
      );
    }),
  );
}

export function NumberInput({
  value, defaultValue = 0, min, max, step = 1, onChange, disabled, className, ...rest
}) {
  const [val, setVal] = useControllable(value, defaultValue, onChange);
  function clamp(n) {
    let x = Number(n);
    if (Number.isNaN(x)) x = 0;
    if (min != null && x < min) x = min;
    if (max != null && x > max) x = max;
    return x;
  }
  return h("div", {
    ...rest,
    className: cx("ds-num", disabled && "ds-disabled", className),
    "data-numfield": "",
    "data-min": min,
    "data-max": max,
    "data-step": step,
  },
    h("input", {
      className: "ds-focus",
      value: val,
      disabled,
      inputMode: "numeric",
      onChange: (e) => setVal(clamp(e.target.value)),
    }),
    h("button", {
      type: "button",
      className: "ds-numbtn",
      "data-num-dec": "",
      disabled,
      "aria-label": "减少",
      title: "减少",
      "data-icon": "minus",
      "data-size": "18",
      onClick: () => setVal(clamp(Number(val) - step)),
    }, h(IconGlyph, { name: "minus", size: 18 })),
    h("button", {
      type: "button",
      className: "ds-numbtn",
      "data-num-inc": "",
      disabled,
      "aria-label": "增加",
      title: "增加",
      "data-icon": "plus",
      "data-size": "18",
      onClick: () => setVal(clamp(Number(val) + step)),
    }, h(IconGlyph, { name: "plus", size: 18 })),
  );
}

export function TagInput({
  value, defaultValue = [], onChange, placeholder = "添加标签，回车确认", className, ...rest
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
  return h("div", { ...rest, className: cx("ds-tagbox", className), "data-tagbox": "" },
    tags.map((t) => h("span", { key: t, className: "ds-tag ds-tag-neutral" },
      t,
      h("button", {
        type: "button",
        className: "ds-tag-x",
        "aria-label": "移除",
        title: "移除",
        "data-icon": "close",
        "data-size": "16",
        onClick: () => remove(t),
      }, h(IconGlyph, { name: "close", size: 16 })),
    )),
    h("input", {
      className: "ds-focus",
      value: text,
      placeholder,
      onChange: (e) => setText(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === ",") {
          e.preventDefault();
          add(text.replace(/,/g, ""));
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
  const gapAt = Math.floor(length / 2);
  function updateAt(i, ch) {
    const arr = String(val).padEnd(length, " ").split("");
    arr[i] = ch;
    const next = arr.join("").replace(/ /g, "").slice(0, length);
    setVal(next);
    if (next.length === length) onComplete?.(next);
  }
  const cells = [];
  for (let i = 0; i < length; i++) {
    if (i === gapAt) cells.push(h("span", { key: "gap", className: "ds-otp-gap", "aria-hidden": "true" }));
    cells.push(h("input", {
      key: i,
      ref: (el) => { refs.current[i] = el; },
      className: "ds-otp ds-focus",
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
    }));
  }
  return h("div", { ...rest, className, "data-otp": "" },
    h("div", { className: "ds-otp-row" }, cells),
  );
}

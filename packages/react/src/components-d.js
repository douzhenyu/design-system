import { createElement as h, forwardRef, useEffect, useRef, useState } from "react";
import { cx, useControllable } from "./utils.js";
import { Led } from "./Led.js";
import {
  mountDatePicker,
  mountTimePicker,
  mountCommandPalette,
  mountCodeBlock,
  mountChart,
  mountStreamingText,
  mountUpload,
  mountComposer,
  mountApproval,
} from "../../../src/components/interactions.js";
import { mountTerminal } from "../../../src/components/terminal.js";

function mergeRefs(...refs) {
  return (value) => {
    for (const r of refs) {
      if (typeof r === "function") r(value);
      else if (r) r.current = value;
    }
  };
}

/* ---------- DatePicker / TimePicker ---------- */
export function DatePicker({
  mode = "single", placeholder = "选择日期", className, ...rest
}) {
  const rootRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountDatePicker(el);
    return () => api?.destroy?.();
  }, [mode]);
  return h("div", {
    ...rest,
    ref: rootRef,
    className: cx("ds-date", className),
    "data-date": "",
    "data-mode": mode,
  },
    h("button", {
      type: "button",
      className: "ds-date-trigger ds-focus",
      "aria-expanded": "false",
    }, h("span", { "data-date-value": "", className: "ds-ph" }, placeholder)),
    h("div", { className: "ds-date-panel", hidden: true },
      h("div", { className: "ds-date-head" },
        h("button", { type: "button", className: "ds-mini ds-focus", "data-date-prev": "" }, "‹"),
        h("span", { className: "ds-date-month-label" }),
        h("button", { type: "button", className: "ds-mini ds-focus", "data-date-next": "" }, "›"),
      ),
      h("div", { className: "ds-date-grid" }),
    ),
  );
}

export function TimePicker({ className, ...rest }) {
  const rootRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountTimePicker(el);
    return () => api?.destroy?.();
  }, []);
  return h("div", {
    ...rest,
    ref: rootRef,
    className: cx("ds-time", className),
    "data-time": "",
  },
    h("button", { type: "button", className: "ds-time-trigger ds-focus", "aria-expanded": "false" },
      h("span", { "data-time-value": "", className: "ds-ph" }, "选择时间")),
    h("div", { className: "ds-time-panel", hidden: true },
      h("div", { className: "ds-time-cols" },
        h("div", { className: "ds-time-col", "data-time-hours": "" }),
        h("div", { className: "ds-time-col", "data-time-minutes": "" }),
      ),
    ),
  );
}

/* ---------- CommandPalette ---------- */
export function CommandPalette({
  open, defaultOpen = false, onOpenChange, items = [], placeholder = "搜索命令…", className, ...rest
}) {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const hostRef = useRef(null);
  useEffect(() => {
    const el = hostRef.current;
    if (!el) return undefined;
    const api = mountCommandPalette(el);
    return () => api?.destroy?.();
  }, [items.length]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const panel = el.querySelector(".ds-cmd-panel");
    if (panel) panel.hidden = !isOpen;
  }, [isOpen]);

  return h("div", { ...rest, ref: hostRef, className: cx("ds-cmd-host", className), "data-cmd": "" },
    h("button", {
      type: "button",
      className: "ds-btn ds-btn-secondary ds-focus",
      "data-cmd-open": "",
      onClick: () => setOpen(true),
    }, "打开命令面板"),
    h("div", { className: "ds-cmd-panel", hidden: !isOpen },
      h("div", { className: "ds-cmd-backdrop", "data-cmd-backdrop": "", onClick: () => setOpen(false) }),
      h("div", { className: "ds-cmd", role: "dialog", "aria-modal": "true" },
        h("input", { className: "ds-cmd-search ds-focus", placeholder, "data-cmd-search": "" }),
        h("div", { className: "ds-cmd-list", role: "listbox" },
          items.map((it) => h("button", {
            key: it.value ?? it.label,
            type: "button",
            className: "ds-cmd ds-focus",
            role: "option",
            "aria-selected": "false",
            onClick: () => { it.onSelect?.(); setOpen(false); },
          }, it.label)),
        ),
        h("div", { "data-cmd-empty": "", hidden: true }, "无匹配结果"),
      ),
    ),
  );
}

/* ---------- Upload / Composer / ApprovalCard ---------- */
export function Upload({ onFiles, className, children, ...rest }) {
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountUpload(el);
    return () => api?.destroy?.();
  }, []);
  return h("div", {
    ...rest,
    ref: rootRef,
    className: cx("ds-upload", className),
    "data-upload": "",
    onDragOver: (e) => e.preventDefault(),
    onDrop: (e) => {
      e.preventDefault();
      onFiles?.(e.dataTransfer?.files);
    },
  },
    h("input", {
      ref: inputRef,
      type: "file",
      hidden: true,
      "data-upload-input": "",
      multiple: true,
      onChange: (e) => onFiles?.(e.target.files),
    }),
    children || h("button", {
      type: "button",
      className: "ds-btn ds-btn-secondary ds-focus",
      "data-upload-trigger": "",
      onClick: () => inputRef.current?.click(),
    }, "选择文件"),
  );
}

export function Composer({
  value, defaultValue = "", onChange, onSubmit, placeholder = "输入消息…", className, ...rest
}) {
  const [val, setVal] = useControllable(value, defaultValue, onChange);
  const rootRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountComposer(el);
    return () => api?.destroy?.();
  }, []);
  return h("form", {
    ...rest,
    ref: rootRef,
    className: cx("ds-composer", className),
    "data-composer": "",
    onSubmit: (e) => {
      e.preventDefault();
      onSubmit?.(val);
    },
  },
    h("textarea", {
      className: "ds-textarea ds-focus",
      "data-composer-input": "",
      value: val,
      placeholder,
      onChange: (e) => setVal(e.target.value),
    }),
    h("button", { type: "submit", className: "ds-btn ds-btn-primary ds-focus" }, "发送"),
  );
}

export function ApprovalCard({
  title, description, onApprove, onReject, className, ...rest
}) {
  const rootRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountApproval(el);
    return () => api?.destroy?.();
  }, []);
  return h("div", {
    ...rest,
    ref: rootRef,
    className: cx("ds-approval", className),
    "data-approval": "",
  },
    title ? h("div", { className: "ds-approval-title" }, title) : null,
    description ? h("div", { className: "ds-approval-desc" }, description) : null,
    h("div", { className: "ds-approval-actions" },
      h("button", {
        type: "button",
        className: "ds-btn ds-btn-secondary ds-focus",
        "data-approval-reject": "",
        onClick: onReject,
      }, "拒绝"),
      h("button", {
        type: "button",
        className: "ds-btn ds-btn-primary ds-focus",
        "data-approval-approve": "",
        onClick: onApprove,
      }, "批准"),
    ),
  );
}

/* ---------- CodeBlock / Chart / StreamingText / ThinkingTrace / MessageBubble ---------- */
export function CodeBlock({ code = "", language, className, ...rest }) {
  const rootRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountCodeBlock(el);
    return () => api?.destroy?.();
  }, [code]);
  return h("div", { ...rest, ref: rootRef, className: cx("ds-code", className), "data-code": "" },
    h("div", { className: "ds-code-head" },
      language ? h("span", { className: "ds-code-lang" }, language) : null,
      h("button", { type: "button", className: "ds-mini ds-focus", "data-code-copy": "" }, "复制"),
    ),
    h("pre", null, h("code", null, code)),
  );
}

export function Chart({ className, children, ...rest }) {
  const rootRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountChart(el);
    return () => api?.destroy?.();
  }, []);
  return h("div", { ...rest, ref: rootRef, className: cx("ds-chart", className), "data-chart": "" }, children);
}

export function StreamingText({
  segments = [], intervalMs = 650, className, ...rest
}) {
  const rootRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !segments.length) return undefined;
    const api = mountStreamingText(el, segments, { intervalMs });
    return () => api?.destroy?.();
  }, [segments, intervalMs]);
  return h("div", {
    ...rest,
    ref: rootRef,
    className: cx("ds-stream", className),
    "data-stream": "",
  }, h("span", { "data-stream-text": "" }));
}

export function ThinkingTrace({
  title = "思考过程", open: openProp, defaultOpen = true, onOpenChange, children, className, ...rest
}) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  return h("div", { ...rest, className: cx("ds-trace", className), "data-trace": "" },
    h("button", {
      type: "button",
      className: "ds-trace-head ds-focus",
      "aria-expanded": open ? "true" : "false",
      onClick: () => setOpen(!open),
    },
      h(Led, { kind: "info" }),
      h("span", null, title),
      h("span", { className: "ds-acc-caret" }),
    ),
    h("div", { className: "ds-trace-body", hidden: !open }, children),
  );
}

export function MessageBubble({ role = "other", children, meta, className, ...rest }) {
  if (role === "system") {
    return h("div", { ...rest, className: cx("ds-msg-system", className) }, children);
  }
  return h("div", {
    ...rest,
    className: cx("ds-msg", role === "user" ? "ds-msg-user" : "ds-msg-other", className),
  },
    role !== "user" ? h("span", { className: "ds-msg-side" }, h(Led, { kind: "info" })) : null,
    h("div", null,
      h("div", { className: "ds-bubble" }, children),
      meta ? h("div", { className: "ds-msg-meta" }, meta) : null,
    ),
  );
}

/* ---------- Terminal ---------- */
export const Terminal = forwardRef(function Terminal(props, ref) {
  const {
    title = "build.log",
    state = "running",
    follow = true,
    className,
    children,
    ...rest
  } = props;
  const rootRef = useRef(null);
  const apiRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountTerminal(el);
    apiRef.current = api;
    if (ref) {
      if (typeof ref === "function") ref(api);
      else ref.current = api;
    }
    return () => {
      api?.destroy?.();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.setState?.(state);
  }, [state]);

  return h("div", {
    ...rest,
    ref: rootRef,
    className: cx("ds-term", className),
    "data-term": "",
    "data-state": state,
    "data-follow": follow ? "on" : "off",
  },
    h("div", { className: "ds-term-head" },
      h("span", { className: "ds-term-title" }, title),
      h("span", { className: "ds-term-state" },
        h(Led, { kind: state === "running" ? "info" : state === "done" ? "success" : state === "error" ? "alert" : "off" }),
        h("span", { "data-term-state-text": "" }, state),
      ),
      h("span", { className: "ds-term-spacer" }),
      h("div", { className: "ds-term-actions" },
        h("button", {
          type: "button",
          className: "ds-term-follow ds-focus",
          "data-term-follow": "",
          "aria-pressed": follow ? "true" : "false",
        }, "跟随最新"),
      ),
    ),
    h("div", {
      className: "ds-term-body",
      role: "log",
      "aria-live": "polite",
      "data-term-body": "",
    },
      h("div", { "data-term-lines": "" }, children),
    ),
  );
});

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
    "data-datepicker": "",
    "data-mode": mode,
  },
    h("button", {
      type: "button",
      className: "ds-date-trigger ds-focus",
      "aria-expanded": "false",
    },
      h("span", { "data-date-value": "", className: "ds-ph" }, placeholder),
    ),
    h("div", { className: "ds-date-panel", hidden: true },
      h("div", { className: "ds-date-month" },
        h("button", {
          type: "button",
          className: "ds-iconbtn ds-focus",
          "data-date-shift": "-1",
          "aria-label": "上个月",
          title: "上个月",
        }, "‹"),
        h("span", { className: "ds-date-month-label" }),
        h("button", {
          type: "button",
          className: "ds-iconbtn ds-focus",
          "data-date-shift": "1",
          "aria-label": "下个月",
          title: "下个月",
        }, "›"),
      ),
      h("div", { className: "ds-date-week" },
        ["一", "二", "三", "四", "五", "六", "日"].map((d) => h("span", { key: d }, d)),
      ),
      h("div", { className: "ds-date-grid" }),
    ),
  );
}


export function TimePicker({ value = "14:30", className, ...rest }) {
  const rootRef = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountTimePicker(el);
    return () => api?.destroy?.();
  }, []);
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 12 }, (_, i) => i * 5);
  return h("div", {
    ...rest,
    ref: rootRef,
    className: cx("ds-time", className),
    "data-timepicker": "",
  },
    h("button", { type: "button", className: "ds-time-trigger ds-focus", "aria-expanded": "false" },
      h("span", { "data-time-value": "" }, value)),
    h("div", { className: "ds-time-panel", hidden: true },
      h("div", { className: "ds-time-col ds-noscroll" },
        hours.map((hh) => h("button", {
          key: "h" + hh,
          type: "button",
          className: "ds-topt ds-focus",
          "data-hour": String(hh),
        }, String(hh).padStart(2, "0"))),
      ),
      h("div", { className: "ds-time-col ds-noscroll" },
        minutes.map((mm) => h("button", {
          key: "m" + mm,
          type: "button",
          className: "ds-topt ds-focus",
          "data-minute": String(mm),
        }, String(mm).padStart(2, "0"))),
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

  return h("div", { ...rest, ref: hostRef, className: cx("ds-cmd-host", className), "data-command": "" },
    h("button", {
      type: "button",
      className: "ds-btn ds-btn-secondary ds-focus",
      "data-cmd-open": "",
      onClick: () => setOpen(true),
    }, "打开命令面板"),
    h("div", {
      className: "ds-cmd-panel",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "命令面板",
      hidden: !isOpen,
    },
      h("input", { className: "ds-cmd-search ds-focus", placeholder }),
      h("div", { className: "ds-cmd-list" },
        items.map((it, i) => h("button", {
          key: it.value ?? it.label,
          type: "button",
          className: "ds-cmd ds-focus",
          "aria-selected": i === 0 ? "true" : "false",
          onClick: () => { it.onSelect?.(); setOpen(false); },
        }, it.label)),
      ),
      h("div", { "data-cmd-empty": "", hidden: true }, "无匹配结果"),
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
  title = "等待批准", description, onApprove, onReject, className, ...rest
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
    h("div", { className: "ds-approval-head" },
      h(Led, { kind: "off" }),
      h("span", { className: "ds-approval-title", "data-approval-label": "" }, title),
      h("span", {
        className: "ds-led ds-led-off",
        "data-approval-status": "",
        "aria-hidden": "true",
        hidden: true,
      }),
    ),
    description ? h("div", { className: "ds-approval-body" }, description) : null,
    h("div", { className: "ds-approval-actions" },
      h("button", {
        type: "button",
        className: "ds-btn ds-btn-primary ds-focus",
        "data-approval-ok": "",
        onClick: onApprove,
      }, "批准"),
      h("button", {
        type: "button",
        className: "ds-btn ds-btn-secondary ds-focus",
        "data-approval-no": "",
        onClick: onReject,
      }, "拒绝"),
    ),
  );
}


/* ---------- CodeBlock / Chart / StreamingText / ThinkingTrace / MessageBubble ---------- */
export function CodeBlock({ code = "", language, className, ...rest }) {
  const rootRef = useRef(null);
  const lines = String(code).split("\n");
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountCodeBlock(el);
    return () => api?.destroy?.();
  }, [code]);
  return h("div", {
    ...rest,
    ref: rootRef,
    className: cx("ds-code-block", className),
    "data-code-block": "",
  },
    h("div", { className: "ds-code-head" },
      language ? h("span", { className: "ds-code ds-code-name" }, language) : null,
      h("button", {
        type: "button",
        className: "ds-code ds-code-copy ds-focus",
        "data-copy": "",
      }, "复制"),
    ),
    h("div", { className: "ds-code-body", "data-code-lines": "" },
      lines.map((line, i) => h("div", { key: i, className: "ds-code-line" },
        h("span", { className: "ds-code ds-code-ln" }, String(i + 1)),
        h("span", { className: "ds-code ds-code-src" }, line),
      )),
    ),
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

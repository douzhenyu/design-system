import { createElement as h, useEffect, useRef, useState } from "react";
import { cx, useControllable } from "./utils.js";
import { IconGlyph } from "./glyph.js";
import { mountPillGroup } from "../../../src/components/interactions.js";

function mergeRefs(...refs) {
  return (value) => {
    for (const r of refs) {
      if (typeof r === "function") r(value);
      else if (r) r.current = value;
    }
  };
}

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function List({ value, defaultValue, onValueChange, className, children, ...rest }) {
  const [val, setVal] = useControllable(value, defaultValue, onValueChange);
  return h("div", {
    ...rest,
    className: cx("ds-list", className),
    "data-list": "",
    onClick: (e) => {
      rest.onClick?.(e);
      const row = e.target.closest?.(".ds-list-row");
      if (!row || row.disabled) return;
      const v = row.getAttribute("data-value") ?? row.textContent?.trim();
      setVal(v);
    },
  }, typeof children === "function" ? children({ value: val }) : children);
}

export function ListRow({ selected, value, className, children, led, ...rest }) {
  return h("button", {
    ...rest,
    type: "button",
    "data-value": value,
    "aria-selected": selected ? "true" : "false",
    className: cx("ds-list-row", "ds-focus", className),
  }, children, led);
}

export function Navigation({ value, defaultValue, onValueChange, items = [], className, children, ...rest }) {
  const [val, setVal] = useControllable(value, defaultValue ?? items[0]?.value, onValueChange);
  const rootRef = useRef(null);
  const pillApi = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountPillGroup(el, {
      itemSel: ".ds-nav-item",
      selectedAttr: "aria-selected",
      pillClass: "ds-nav-pill",
      onChange: (btn) => {
        const v = btn.getAttribute("data-value") ?? btn.textContent?.trim();
        setVal(v);
      },
    });
    pillApi.current = api;
    return () => { api?.destroy?.(); pillApi.current = null; };
  }, [items.length]);
  useEffect(() => { pillApi.current?.layout?.(true); }, [val]);

  const kids = children || items.map((it) =>
    h("button", {
      key: it.value,
      type: "button",
      className: "ds-nav-item ds-focus",
      "data-value": it.value,
      "aria-selected": val === it.value ? "true" : "false",
      disabled: it.disabled,
    }, it.label ?? it.value),
  );

  return h("nav", {
    ...rest,
    ref: rootRef,
    className: cx("ds-nav", className),
    "data-nav": "",
  }, h("span", { className: "ds-nav-pill", "aria-hidden": "true" }), kids);
}

export function SegmentedControl({ value, defaultValue, onValueChange, items = [], className, ...rest }) {
  const [val, setVal] = useControllable(value, defaultValue ?? items[0]?.value, onValueChange);
  const rootRef = useRef(null);
  const segApi = useRef(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const api = mountPillGroup(el, {
      itemSel: ".ds-seg",
      selectedAttr: "aria-checked",
      pillClass: "ds-seg-pill",
      onChange: (btn) => setVal(btn.getAttribute("data-value") ?? btn.textContent?.trim()),
    });
    segApi.current = api;
    return () => { api?.destroy?.(); segApi.current = null; };
  }, [items.length]);
  useEffect(() => { segApi.current?.layout?.(true); }, [val]);

  return h("div", {
    ...rest,
    ref: rootRef,
    className: cx("ds-seg-group", className),
    "data-seg-group": "",
    role: "radiogroup",
  },
    h("span", { className: "ds-seg-pill", "aria-hidden": "true" }),
    items.map((it) => h("button", {
      key: it.value,
      type: "button",
      role: "radio",
      className: "ds-seg ds-focus",
      "data-value": it.value,
      "aria-checked": val === it.value ? "true" : "false",
      disabled: it.disabled,
    }, it.label ?? it.value)),
  );
}

export function Tabs({ value, defaultValue, onValueChange, items = [], className, children, ...rest }) {
  const [val, setVal] = useControllable(value, defaultValue ?? items[0]?.value, onValueChange);
  const listRef = useRef(null);
  const inkApi = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return undefined;
    const api = mountPillGroup(el, {
      itemSel: '[role="tab"]',
      selectedAttr: "aria-selected",
      pillClass: "ds-tab-ink",
      onChange: (tab) => {
        const v = tab.getAttribute("data-value") ?? tab.id?.replace(/^tabbtn-/, "");
        if (v != null) setVal(v);
      },
    });
    inkApi.current = api;
    return () => { api?.destroy?.(); inkApi.current = null; };
  }, [items.length]);
  useEffect(() => { inkApi.current?.layout?.(true); }, [val]);

  return h("div", { ...rest, className, "data-tabs": "" },
    h("div", { ref: listRef, className: "ds-tabs", role: "tablist" },
      h("span", { className: "ds-tab-ink", "aria-hidden": "true" }),
      items.map((it) => h("button", {
        key: it.value,
        type: "button",
        role: "tab",
        className: "ds-tab ds-focus",
        "data-value": it.value,
        "aria-selected": val === it.value ? "true" : "false",
        "aria-controls": "tab-" + it.value,
        id: "tabbtn-" + it.value,
        onClick: () => setVal(it.value),
      }, it.label ?? it.value)),
    ),
    items.map((it) => h("div", {
      key: "panel-" + it.value,
      role: "tabpanel",
      id: "tab-" + it.value,
      hidden: val !== it.value,
      "aria-labelledby": "tabbtn-" + it.value,
      className: "ds-tab-panel",
    }, val === it.value ? (it.content ?? children) : null)),
  );
}

export function Select({
  value, defaultValue, onValueChange, options = [], placeholder = "请选择",
  disabled, className, ...rest
}) {
  const [val, setVal] = useControllable(value, defaultValue, onValueChange);
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const selected = options.find((o) => o.value === val);

  useEffect(() => {
    if (!open) return undefined;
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
  }, [open]);

  return h("div", {
    ...rest,
    ref: rootRef,
    className: cx("ds-select", className),
    "data-select": "",
  },
    h("button", {
      type: "button",
      className: "ds-select-trigger ds-focus",
      disabled,
      "aria-expanded": open ? "true" : "false",
      onClick: () => { if (!disabled) setOpen((o) => !o); },
    }, h("span", { "data-select-label": "" }, selected?.label ?? placeholder), h(IconGlyph, { name: "chevron", size: 16 })),
    h("div", { className: "ds-select-menu", hidden: !open, role: "listbox" },
      options.map((o) => h("button", {
        key: o.value,
        type: "button",
        role: "option",
        className: "ds-option ds-focus",
        disabled: o.disabled,
        "aria-selected": val === o.value ? "true" : "false",
        onClick: () => { setVal(o.value); setOpen(false); },
      }, o.label ?? o.value)),
    ),
  );
}

export function Dialog({
  open, defaultOpen = false, onOpenChange, title, children, footer, className, ...rest
}) {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const stageRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const root = stage.querySelector("[data-dialog-root]");
    const backdrop = stage.querySelector(".ds-backdrop");
    const dialog = stage.querySelector(".ds-dialog");

    if (!isOpen) {
      if (backdrop) backdrop.dataset.open = "false";
      if (dialog) dialog.dataset.open = "false";
      if (root) root.hidden = true;
      return undefined;
    }

    if (!triggerRef.current) {
      triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    if (root) root.hidden = false;
    if (backdrop) backdrop.dataset.open = "true";
    if (dialog) {
      dialog.dataset.open = "true";
      const focusable = dialog.querySelector(FOCUSABLE);
      focusable?.focus?.({ preventScroll: true });
    }

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const focusables = [...dialog.querySelectorAll(FOCUSABLE)].filter((el) => !el.hidden);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (backdrop) backdrop.dataset.open = "false";
      if (dialog) dialog.dataset.open = "false";
      if (root) root.hidden = true;
      const prev = triggerRef.current;
      triggerRef.current = null;
      prev?.focus?.({ preventScroll: true });
    };
  }, [isOpen, setOpen]);

  return h("div", {
    ...rest,
    ref: stageRef,
    className,
    "data-dialog-stage": "",
  },
    h("div", { "data-dialog-root": "", hidden: !isOpen },
      h("div", {
        className: "ds-backdrop",
        "data-open": isOpen ? "true" : "false",
        "data-close-dialog": "",
        onClick: () => setOpen(false),
      }),
      h("div", {
        className: "ds-dialog",
        role: "dialog",
        "aria-modal": "true",
        "data-open": isOpen ? "true" : "false",
      },
        title ? h("h3", null, title) : null,
        children,
        footer,
      ),
    ),
  );
}

export function DialogTrigger({ onOpen, children, ...rest }) {
  return h("div", rest, typeof children === "function" ? children({ open: onOpen }) : children);
}

export function Drawer({
  open, defaultOpen = false, onOpenChange, side = "right", title, children, className, ...rest
}) {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const hostRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const panel = host.querySelector("[data-drawer]");
    const backdrop = host.querySelector("[data-drawer-backdrop]");
    if (panel) {
      panel.dataset.open = isOpen ? "true" : "false";
      panel.setAttribute("aria-hidden", isOpen ? "false" : "true");
      panel.classList.remove("ds-drawer-right", "ds-drawer-bottom");
      panel.classList.add(side === "bottom" ? "ds-drawer-bottom" : "ds-drawer-right");
    }
    if (backdrop) {
      backdrop.style.opacity = isOpen ? "1" : "0";
      backdrop.style.pointerEvents = isOpen ? "auto" : "none";
    }
    if (!isOpen) {
      const prev = triggerRef.current;
      triggerRef.current = null;
      prev?.focus?.({ preventScroll: true });
      return undefined;
    }
    if (!triggerRef.current) {
      triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, side, setOpen]);

  return h("div", {
    ...rest,
    ref: hostRef,
    className: cx("ds-drawer-host", className),
  },
    h("div", {
      className: "ds-drawer-backdrop",
      "data-drawer-backdrop": "",
      "data-drawer-close": "",
      onClick: () => setOpen(false),
    }),
    h("aside", {
      className: cx("ds-drawer", side === "bottom" ? "ds-drawer-bottom" : "ds-drawer-right"),
      role: "dialog",
      "aria-modal": "true",
      "data-drawer": "",
      "data-open": isOpen ? "true" : "false",
      "aria-hidden": isOpen ? "false" : "true",
    },
      title ? h("strong", null, title) : null,
      children,
      h("button", {
        type: "button",
        className: "ds-btn ds-btn-secondary ds-focus",
        "data-drawer-close": "",
        onClick: () => setOpen(false),
      }, "关闭"),
    ),
  );
}

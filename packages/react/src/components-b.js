import { createElement as h, forwardRef, useEffect, useRef, useState } from "react";
import { cx, useControllable, omit } from "./utils.js";
import {
  mountPillGroup,
  mountSelect,
  mountDialog,
  mountDatePicker,
  mountTimePicker,
  mountCommandPalette,
  mountTabs,
  mountAccordion,
  mountTree,
  mountSteps,
} from "../../../src/components/interactions.js";
import { mountDrawer } from "../../../src/components/drawer.js";
import { mountToolbar } from "../../../src/components/toolbar.js";

function mergeRefs(...refs) {
  return (value) => {
    for (const r of refs) {
      if (typeof r === "function") r(value);
      else if (r) r.current = value;
    }
  };
}

/* ---------- List / Navigation / Segmented / Tabs ---------- */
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
      itemSel: ".ds-seg-item",
      selectedAttr: "aria-selected",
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
    className: cx("ds-seg", className),
    role: "tablist",
  },
    h("span", { className: "ds-seg-pill", "aria-hidden": "true" }),
    items.map((it) => h("button", {
      key: it.value,
      type: "button",
      role: "tab",
      className: "ds-seg-item ds-focus",
      "data-value": it.value,
      "aria-selected": val === it.value ? "true" : "false",
      disabled: it.disabled,
    }, it.label ?? it.value)),
  );
}

export function Tabs({ value, defaultValue, onValueChange, items = [], className, children, ...rest }) {
  const [val, setVal] = useControllable(value, defaultValue ?? items[0]?.value, onValueChange);
  return h("div", { ...rest, className: cx("ds-tabs", className), "data-tabs": "" },
    h("div", { className: "ds-tablist", role: "tablist" },
      items.map((it) => h("button", {
        key: it.value,
        type: "button",
        role: "tab",
        className: "ds-tab ds-focus",
        "data-value": it.value,
        "aria-selected": val === it.value ? "true" : "false",
        id: "tab-" + it.value,
        onClick: () => setVal(it.value),
      }, it.label ?? it.value)),
    ),
    items.map((it) => h("div", {
      key: "panel-" + it.value,
      role: "tabpanel",
      hidden: val !== it.value,
      "aria-labelledby": "tab-" + it.value,
      className: "ds-tabpanel",
    }, val === it.value ? (it.content ?? children) : null)),
  );
}

/* ---------- Select ---------- */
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
    }, h("span", { "data-select-label": "" }, selected?.label ?? placeholder)),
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

/* ---------- Dialog ---------- */
export function Dialog({
  open, defaultOpen = false, onOpenChange, title, children, footer, className, ...rest
}) {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !isOpen) return undefined;
    // Use core focus trap / escape when open; sync data-open attrs ourselves.
    const root = stage.querySelector("[data-dialog-root]");
    const backdrop = stage.querySelector(".ds-backdrop");
    const dialog = stage.querySelector(".ds-dialog");
    if (root) root.hidden = false;
    if (backdrop) backdrop.dataset.open = "true";
    if (dialog) {
      dialog.dataset.open = "true";
      const focusable = dialog.querySelector("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
      focusable?.focus?.({ preventScroll: true });
    }
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (backdrop) backdrop.dataset.open = "false";
      if (dialog) dialog.dataset.open = "false";
      if (root) root.hidden = true;
    };
  }, [isOpen, setOpen]);

  return h("div", {
    ...rest,
    ref: stageRef,
    className: cx("ds-dialog-host", className),
    "data-dialog-stage": "",
  },
    h("div", { "data-dialog-root": "", hidden: !isOpen },
      h("div", {
        className: "ds-backdrop",
        "data-open": isOpen ? "true" : "false",
        onClick: () => setOpen(false),
      }),
      h("div", {
        className: "ds-dialog",
        role: "dialog",
        "aria-modal": "true",
        "data-open": isOpen ? "true" : "false",
      },
        title ? h("h3", { className: "ds-dialog-title" }, title) : null,
        children,
        footer,
      ),
    ),
  );
}

export function DialogTrigger({ onOpen, children, ...rest }) {
  return h("div", rest, typeof children === "function" ? children({ open: onOpen }) : children);
}

/* ---------- Drawer ---------- */
export function Drawer({
  open, defaultOpen = false, onOpenChange, side = "right", title, children, className, ...rest
}) {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const hostRef = useRef(null);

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
    if (!isOpen) return undefined;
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
      onClick: () => setOpen(false),
    }),
    h("aside", {
      className: cx("ds-drawer", side === "bottom" ? "ds-drawer-bottom" : "ds-drawer-right"),
      "data-drawer": "",
      "data-open": isOpen ? "true" : "false",
      "aria-hidden": isOpen ? "false" : "true",
    },
      title ? h("div", { className: "ds-drawer-title" }, title) : null,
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

import { defineComponent, h, ref, computed, onMounted, onBeforeUnmount, watch } from "vue";
import { cx } from "./utils.js";
import { IconGlyph } from "./glyph.js";
import { mountPillGroup } from "../../../src/components/interactions.js";

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const List = defineComponent({
  name: "DsList",
  props: { modelValue: [String, Number], class: String },
  emits: ["update:modelValue"],
  setup(props, { slots, attrs, emit }) {
    return () => h("div", {
      ...attrs,
      class: cx("ds-list", props.class),
      "data-list": "",
      onClick: (e) => {
        const row = e.target.closest?.(".ds-list-row");
        if (!row || row.disabled) return;
        emit("update:modelValue", row.getAttribute("data-value") ?? row.textContent?.trim());
      },
    }, slots.default?.({ value: props.modelValue }));
  },
});

export const ListRow = defineComponent({
  name: "DsListRow",
  props: { selected: Boolean, value: [String, Number], class: String },
  setup(props, { slots, attrs }) {
    return () => h("button", {
      ...attrs,
      type: "button",
      "data-value": props.value,
      "aria-selected": props.selected ? "true" : "false",
      class: cx("ds-list-row", "ds-focus", props.class),
    }, slots.default?.());
  },
});

export const Navigation = defineComponent({
  name: "DsNavigation",
  props: { modelValue: [String, Number], items: { type: Array, default: () => [] }, class: String },
  emits: ["update:modelValue"],
  setup(props, { slots, attrs, emit }) {
    const root = ref(null);
    let api = null;
    const val = computed(() => props.modelValue ?? props.items[0]?.value);
    onMounted(() => {
      api = mountPillGroup(root.value, {
        itemSel: ".ds-nav-item",
        selectedAttr: "aria-selected",
        pillClass: "ds-nav-pill",
        onChange: (btn) => emit("update:modelValue", btn.getAttribute("data-value") ?? btn.textContent?.trim()),
      });
    });
    onBeforeUnmount(() => api?.destroy?.());
    watch(val, () => api?.layout?.(true));
    return () => h("nav", {
      ...attrs,
      ref: root,
      class: cx("ds-nav", props.class),
      "data-nav": "",
    }, [
      h("span", { class: "ds-nav-pill", "aria-hidden": "true" }),
      slots.default?.() || props.items.map((it) => h("button", {
        key: it.value,
        type: "button",
        class: "ds-nav-item ds-focus",
        "data-value": it.value,
        "aria-selected": val.value === it.value ? "true" : "false",
        disabled: it.disabled,
      }, it.label ?? it.value)),
    ]);
  },
});

export const SegmentedControl = defineComponent({
  name: "DsSegmentedControl",
  props: { modelValue: [String, Number], items: { type: Array, default: () => [] }, class: String },
  emits: ["update:modelValue"],
  setup(props, { attrs, emit }) {
    const root = ref(null);
    let api = null;
    const val = computed(() => props.modelValue ?? props.items[0]?.value);
    onMounted(() => {
      api = mountPillGroup(root.value, {
        itemSel: ".ds-seg",
        selectedAttr: "aria-checked",
        pillClass: "ds-seg-pill",
        onChange: (btn) => emit("update:modelValue", btn.getAttribute("data-value") ?? btn.textContent?.trim()),
      });
    });
    onBeforeUnmount(() => api?.destroy?.());
    watch(val, () => api?.layout?.(true));
    return () => h("div", {
      ...attrs,
      ref: root,
      class: cx("ds-seg-group", props.class),
      "data-seg-group": "",
      role: "radiogroup",
    }, [
      h("span", { class: "ds-seg-pill", "aria-hidden": "true" }),
      props.items.map((it) => h("button", {
        key: it.value,
        type: "button",
        role: "radio",
        class: "ds-seg ds-focus",
        "data-value": it.value,
        "aria-checked": val.value === it.value ? "true" : "false",
        disabled: it.disabled,
      }, it.label ?? it.value)),
    ]);
  },
});

export const Tabs = defineComponent({
  name: "DsTabs",
  props: { modelValue: [String, Number], items: { type: Array, default: () => [] }, class: String },
  emits: ["update:modelValue"],
  setup(props, { slots, attrs, emit }) {
    const list = ref(null);
    let api = null;
    const val = computed(() => props.modelValue ?? props.items[0]?.value);
    onMounted(() => {
      api = mountPillGroup(list.value, {
        itemSel: '[role="tab"]',
        selectedAttr: "aria-selected",
        pillClass: "ds-tab-ink",
        onChange: (tab) => emit("update:modelValue", tab.getAttribute("data-value") ?? tab.id?.replace(/^tabbtn-/, "")),
      });
    });
    onBeforeUnmount(() => api?.destroy?.());
    watch(val, () => api?.layout?.(true));
    return () => h("div", { ...attrs, class: props.class, "data-tabs": "" }, [
      h("div", { ref: list, class: "ds-tabs", role: "tablist" }, [
        h("span", { class: "ds-tab-ink", "aria-hidden": "true" }),
        props.items.map((it) => h("button", {
          key: it.value,
          type: "button",
          role: "tab",
          class: "ds-tab ds-focus",
          "data-value": it.value,
          "aria-selected": val.value === it.value ? "true" : "false",
          "aria-controls": "tab-" + it.value,
          id: "tabbtn-" + it.value,
          onClick: () => emit("update:modelValue", it.value),
        }, it.label ?? it.value)),
      ]),
      props.items.map((it) => h("div", {
        key: "p-" + it.value,
        role: "tabpanel",
        id: "tab-" + it.value,
        hidden: val.value !== it.value,
        "aria-labelledby": "tabbtn-" + it.value,
        class: "ds-tab-panel",
      }, val.value === it.value ? (it.content ?? slots.default?.()) : null)),
    ]);
  },
});

export const Select = defineComponent({
  name: "DsSelect",
  props: {
    modelValue: [String, Number],
    options: { type: Array, default: () => [] },
    placeholder: { type: String, default: "请选择" },
    disabled: Boolean,
    class: String,
  },
  emits: ["update:modelValue"],
  setup(props, { attrs, emit }) {
    const open = ref(false);
    const root = ref(null);
    const selected = computed(() => props.options.find((o) => o.value === props.modelValue));
    let onDoc = null;
    let onKey = null;
    onMounted(() => {
      onDoc = (e) => { if (!root.value?.contains(e.target)) open.value = false; };
      onKey = (e) => { if (e.key === "Escape") open.value = false; };
      document.addEventListener("click", onDoc);
      document.addEventListener("keydown", onKey);
    });
    onBeforeUnmount(() => {
      if (onDoc) document.removeEventListener("click", onDoc);
      if (onKey) document.removeEventListener("keydown", onKey);
      onDoc = null;
      onKey = null;
    });
    return () => h("div", {
      ...attrs,
      ref: root,
      class: cx("ds-select", props.class),
      "data-select": "",
    }, [
      h("button", {
        type: "button",
        class: "ds-select-trigger ds-focus",
        disabled: props.disabled,
        "aria-expanded": open.value ? "true" : "false",
        onClick: () => { if (!props.disabled) open.value = !open.value; },
      }, h("span", { "data-select-label": "" }, selected.value?.label ?? props.placeholder), h(IconGlyph, { name: "chevron", size: 16 })),
      h("div", { class: "ds-select-menu", hidden: !open.value, role: "listbox" },
        props.options.map((o) => h("button", {
          key: o.value,
          type: "button",
          role: "option",
          class: "ds-option ds-focus",
          "aria-selected": props.modelValue === o.value ? "true" : "false",
          onClick: () => { emit("update:modelValue", o.value); open.value = false; },
        }, o.label ?? o.value))),
    ]);
  },
});

export const Dialog = defineComponent({
  name: "DsDialog",
  props: { open: Boolean, modelValue: Boolean, title: String, class: String },
  emits: ["update:open", "update:modelValue"],
  setup(props, { slots, attrs, emit }) {
    const inner = ref(false);
    const stage = ref(null);
    const triggerEl = ref(null);
    const isOpen = computed(() => (
      props.modelValue !== undefined ? props.modelValue
        : (props.open !== undefined ? props.open : inner.value)
    ));
    function setOpen(v) {
      inner.value = v;
      emit("update:open", v);
      emit("update:modelValue", v);
    }
    let onKey = null;
    watch(isOpen, (v, _, onCleanup) => {
      const root = stage.value?.querySelector("[data-dialog-root]");
      const backdrop = stage.value?.querySelector(".ds-backdrop");
      const dialog = stage.value?.querySelector(".ds-dialog");
      if (!v) {
        if (backdrop) backdrop.dataset.open = "false";
        if (dialog) dialog.dataset.open = "false";
        if (root) root.hidden = true;
        const prev = triggerEl.value;
        triggerEl.value = null;
        prev?.focus?.({ preventScroll: true });
        return;
      }
      if (!triggerEl.value) {
        triggerEl.value = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
      if (root) root.hidden = false;
      if (backdrop) backdrop.dataset.open = "true";
      if (dialog) {
        dialog.dataset.open = "true";
        dialog.querySelector(FOCUSABLE)?.focus?.({ preventScroll: true });
      }
      onKey = (e) => {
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
      onCleanup(() => {
        if (onKey) document.removeEventListener("keydown", onKey);
        onKey = null;
      });
    });
    onBeforeUnmount(() => {
      if (onKey) document.removeEventListener("keydown", onKey);
    });
    return () => h("div", {
      ...attrs,
      ref: stage,
      class: props.class,
      "data-dialog-stage": "",
    }, h("div", { "data-dialog-root": "", hidden: !isOpen.value }, [
      h("div", {
        class: "ds-backdrop",
        "data-open": isOpen.value ? "true" : "false",
        "data-close-dialog": "",
        onClick: () => setOpen(false),
      }),
      h("div", {
        class: "ds-dialog",
        role: "dialog",
        "aria-modal": "true",
        "data-open": isOpen.value ? "true" : "false",
      }, [
        props.title ? h("h3", null, props.title) : null,
        slots.default?.(),
        slots.footer?.(),
      ]),
    ]));
  },
});

export const DialogTrigger = defineComponent({
  name: "DsDialogTrigger",
  props: { onOpen: Function },
  setup(props, { slots, attrs }) {
    return () => h("div", attrs, slots.default?.({ open: props.onOpen }));
  },
});

export const Drawer = defineComponent({
  name: "DsDrawer",
  props: {
    open: Boolean,
    modelValue: Boolean,
    side: { type: String, default: "right" },
    title: String,
    class: String,
  },
  emits: ["update:open", "update:modelValue"],
  setup(props, { slots, attrs, emit }) {
    const inner = ref(false);
    const isOpen = computed(() => (
      props.modelValue !== undefined ? props.modelValue
        : (props.open !== undefined ? props.open : inner.value)
    ));
    function setOpen(v) {
      inner.value = v;
      emit("update:open", v);
      emit("update:modelValue", v);
    }
    let onKey = null;
    watch(isOpen, (v, _, onCleanup) => {
      if (!v) return;
      onKey = (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          setOpen(false);
        }
      };
      document.addEventListener("keydown", onKey);
      onCleanup(() => {
        if (onKey) document.removeEventListener("keydown", onKey);
        onKey = null;
      });
    });
    onBeforeUnmount(() => {
      if (onKey) document.removeEventListener("keydown", onKey);
    });
    return () => h("div", { ...attrs, class: cx("ds-drawer-host", props.class) }, [
      h("div", {
        class: "ds-drawer-backdrop",
        "data-drawer-backdrop": "",
        "data-drawer-close": "",
        onClick: () => setOpen(false),
        style: {
          opacity: isOpen.value ? "1" : "0",
          pointerEvents: isOpen.value ? "auto" : "none",
        },
      }),
      h("aside", {
        class: cx("ds-drawer", props.side === "bottom" ? "ds-drawer-bottom" : "ds-drawer-right"),
        role: "dialog",
        "aria-modal": "true",
        "data-drawer": "",
        "data-open": isOpen.value ? "true" : "false",
        "aria-hidden": isOpen.value ? "false" : "true",
      }, [
        props.title ? h("strong", null, props.title) : null,
        slots.default?.(),
        h("button", {
          type: "button",
          class: "ds-btn ds-btn-secondary ds-focus",
          "data-drawer-close": "",
          onClick: () => setOpen(false),
        }, "关闭"),
      ]),
    ]);
  },
});

import { defineComponent, h, ref, computed, onMounted, onBeforeUnmount, watch } from "vue";
import { cx } from "./utils.js";
import { Led } from "./Led.js";
import { IconGlyph } from "./glyph.js";
import { mountToolbar } from "../../../src/components/toolbar.js";

export const Tooltip = defineComponent({
  name: "DsTooltip",
  props: { content: String, class: String },
  setup(props, { slots, attrs }) {
    return () => h("span", { ...attrs, class: cx("ds-tip-wrap", props.class) }, [
      slots.default?.(),
      h("span", { class: "ds-tip", role: "tooltip" }, props.content),
    ]);
  },
});

export const Popover = defineComponent({
  name: "DsPopover",
  props: { open: Boolean, modelValue: Boolean, class: String },
  emits: ["update:open", "update:modelValue"],
  setup(props, { slots, attrs, emit }) {
    const inner = ref(false);
    const root = ref(null);
    const isOpen = computed(() => (
      props.modelValue !== undefined ? props.modelValue
        : (props.open !== undefined ? props.open : inner.value)
    ));
    function setOpen(v) {
      inner.value = v;
      emit("update:open", v);
      emit("update:modelValue", v);
    }
    let onDoc = null;
    let onKey = null;
    watch(isOpen, (v, _, onCleanup) => {
      if (!v) return;
      onDoc = (e) => { if (!root.value?.contains(e.target)) setOpen(false); };
      onKey = (e) => { if (e.key === "Escape") setOpen(false); };
      document.addEventListener("click", onDoc);
      document.addEventListener("keydown", onKey);
      onCleanup(() => {
        document.removeEventListener("click", onDoc);
        document.removeEventListener("keydown", onKey);
        onDoc = null;
        onKey = null;
      });
    });
    onBeforeUnmount(() => {
      if (onDoc) document.removeEventListener("click", onDoc);
      if (onKey) document.removeEventListener("keydown", onKey);
    });
    return () => h("div", { ...attrs, ref: root, class: cx("ds-pop", props.class), "data-popover": "" }, [
      slots.trigger?.({ open: isOpen.value, setOpen }) || h("button", {
        type: "button",
        class: "ds-btn ds-btn-secondary ds-focus",
        "data-popover-open": "",
        "aria-expanded": isOpen.value ? "true" : "false",
        onClick: () => setOpen(!isOpen.value),
      }, slots.default?.()),
      h("div", { class: "ds-menu", hidden: !isOpen.value, role: "menu" }, slots.content?.()),
    ]);
  },
});

export const Popconfirm = defineComponent({
  name: "DsPopconfirm",
  props: {
    title: { type: String, default: "确认？" },
    confirmText: { type: String, default: "确认" },
    cancelText: { type: String, default: "取消" },
    class: String,
  },
  emits: ["confirm", "cancel"],
  setup(props, { slots, attrs, emit }) {
    const open = ref(false);
    const root = ref(null);
    let onDoc = null;
    watch(open, (v, _, onCleanup) => {
      if (!v) return;
      onDoc = (e) => { if (!root.value?.contains(e.target)) open.value = false; };
      document.addEventListener("click", onDoc);
      onCleanup(() => { document.removeEventListener("click", onDoc); onDoc = null; });
    });
    onBeforeUnmount(() => { if (onDoc) document.removeEventListener("click", onDoc); });
    return () => h("div", { ...attrs, ref: root, class: cx("ds-popconfirm", props.class), "data-popconfirm": "" }, [
      h("button", {
        type: "button",
        class: "ds-btn ds-btn-danger ds-focus",
        "data-popconfirm-open": "",
        "aria-expanded": open.value ? "true" : "false",
        onClick: () => { open.value = !open.value; },
      }, slots.default?.() || "删除"),
      h("div", { class: "ds-popconfirm-panel", hidden: !open.value, role: "dialog" }, [
        h("div", null, props.title),
        h("div", { style: { display: "flex", gap: "8px", marginTop: "8px" } }, [
          h("button", {
            type: "button",
            class: "ds-btn ds-btn-secondary ds-focus",
            "data-popconfirm-close": "",
            onClick: () => { open.value = false; emit("cancel"); },
          }, props.cancelText),
          h("button", {
            type: "button",
            class: "ds-btn ds-btn-danger ds-focus",
            "data-popconfirm-close": "",
            onClick: () => { open.value = false; emit("confirm"); },
          }, props.confirmText),
        ]),
      ]),
    ]);
  },
});

export const HoverCard = defineComponent({
  name: "DsHoverCard",
  props: { class: String },
  setup(props, { slots, attrs }) {
    const open = ref(false);
    return () => h("div", {
      ...attrs,
      class: cx("ds-hovercard", props.class),
      "data-hovercard": "",
      onMouseenter: () => { open.value = true; },
      onMouseleave: () => { open.value = false; },
      onFocusin: () => { open.value = true; },
      onFocusout: () => { open.value = false; },
    }, [
      slots.default?.(),
      h("div", { class: "ds-hovercard-panel", hidden: !open.value, role: "dialog" }, slots.content?.()),
    ]);
  },
});

export const Toast = defineComponent({
  name: "DsToast",
  props: { tone: String, class: String },
  emits: ["close"],
  setup(props, { slots, attrs, emit }) {
    return () => {
      const ledKind = props.tone === "danger" ? "alert" : props.tone === "success" ? "success" : props.tone === "info" ? "info" : null;
      return h("div", { ...attrs, class: cx("ds-toast", props.class), role: "status" }, [
        ledKind ? h(Led, { kind: ledKind }) : null,
        h("span", null, slots.default?.()),
        h("button", {
          type: "button",
          class: "ds-toast-x ds-focus",
          "aria-label": "关闭",
          title: "关闭",
          "data-icon": "close",
          "data-size": "16",
          onClick: () => emit("close"),
        }, h(IconGlyph, { name: "close", size: 16 })),
      ]);
    };
  },
});

export const Notification = defineComponent({
  name: "DsNotification",
  props: { items: { type: Array, default: () => [] }, modelValue: { type: Boolean, default: undefined }, class: String },
  emits: ["update:modelValue"],
  setup(props, { attrs, emit }) {
    const inner = ref(false);
    const open = computed({
      get: () => (props.modelValue !== undefined ? props.modelValue : inner.value),
      set: (v) => {
        inner.value = v;
        emit("update:modelValue", v);
      },
    });
    const hasAlert = computed(() => props.items.some((it) => it.led === "alert" || it.tone === "danger"));
    return () => h("div", {
      ...attrs,
      class: cx("ds-notif-bell", props.class),
      "data-notification": "",
    }, [
      h("button", {
        type: "button",
        class: "ds-iconbtn ds-focus",
        "data-notif-toggle": "",
        "aria-label": "通知",
        title: "通知",
        "aria-expanded": open.value ? "true" : "false",
        onClick: () => { open.value = !open.value; },
        "data-icon": "bell",
      }, h(IconGlyph, { name: "bell", size: 18 })),
      hasAlert.value ? h("span", { class: "ds-notif-dot ds-led ds-led-alert", "aria-hidden": "true" }) : null,
      h("div", { class: "ds-notif-panel", hidden: !open.value },
        props.items.map((it, i) => h("div", { key: it.id ?? i, class: "ds-notif-item" }, [
          h(Led, { kind: it.led || (it.tone === "danger" ? "alert" : it.tone === "success" ? "success" : "info") }),
          h("div", null, [
            h("div", null, it.title),
            it.body ? h("div", { style: { fontSize: "12px", color: "var(--textSecondary)" } }, it.body) : null,
          ]),
        ])),
      ),
    ]);
  },
});

export const Table = defineComponent({
  name: "DsTable",
  props: { columns: { type: Array, default: () => [] }, rows: { type: Array, default: () => [] }, class: String },
  setup(props, { attrs }) {
    return () => h("table", { ...attrs, class: props.class }, [
      h("thead", null, h("tr", null, props.columns.map((c) => h("th", { key: c.key || c }, c.label ?? c)))),
      h("tbody", null, props.rows.map((row, i) => h("tr", { key: row.id ?? i, class: "ds-tr" },
        props.columns.map((c) => {
          const key = c.key || c;
          return h("td", { key }, row[key]);
        }),
      ))),
    ]);
  },
});

export const Toolbar = defineComponent({
  name: "DsToolbar",
  props: { class: String },
  setup(props, { slots, attrs }) {
    const root = ref(null);
    let api = null;
    onMounted(() => { api = mountToolbar(root.value); });
    onBeforeUnmount(() => api?.destroy?.());
    return () => h("div", { ...attrs, ref: root, class: cx("ds-toolbar", props.class), "data-toolbar": "" }, slots.default?.());
  },
});

export const Accordion = defineComponent({
  name: "DsAccordion",
  props: {
    items: { type: Array, default: () => [] },
    modelValue: [String, Number, Array],
    multiple: Boolean,
    class: String,
  },
  emits: ["update:modelValue"],
  setup(props, { attrs, emit }) {
    const inner = ref(props.multiple ? [] : props.items[0]?.value);
    const val = computed(() => (props.modelValue !== undefined ? props.modelValue : inner.value));
    function openSet() {
      if (props.multiple) return new Set(Array.isArray(val.value) ? val.value : []);
      return new Set(val.value != null ? [val.value] : []);
    }
    function toggle(v) {
      const set = openSet();
      if (props.multiple) {
        if (set.has(v)) set.delete(v); else set.add(v);
        const next = [...set];
        inner.value = next;
        emit("update:modelValue", next);
      } else {
        const next = set.has(v) ? null : v;
        inner.value = next;
        emit("update:modelValue", next);
      }
    }
    return () => h("div", { ...attrs, class: cx("ds-acc", props.class), "data-accordion": "" },
      props.items.map((it) => {
        const open = openSet().has(it.value);
        return h("div", { key: it.value, class: "ds-acc-item" }, [
          h("button", {
            type: "button",
            class: "ds-acc-head ds-focus",
            "aria-expanded": open ? "true" : "false",
            onClick: () => toggle(it.value),
          }, [h("span", null, it.label), h("span", { class: "ds-acc-caret", "data-icon": "chevron", "data-size": "18", "aria-hidden": "true" }, h(IconGlyph, { name: "chevron", size: 18 }))]),
          h("div", { class: "ds-acc-panel", hidden: !open }, it.content),
        ]);
      }),
    );
  },
});

export const Tree = defineComponent({
  name: "DsTree",
  props: { class: String },
  setup(props, { slots, attrs }) {
    return () => h("div", { ...attrs, class: cx("ds-tree", props.class), "data-tree": "" }, slots.default?.());
  },
});

export const TreeNode = defineComponent({
  name: "DsTreeNode",
  props: { label: String, selected: Boolean, expanded: { type: Boolean, default: true }, class: String },
  emits: ["update:expanded", "select"],
  setup(props, { slots, attrs, emit }) {
    return () => h("div", attrs, [
      h("div", { class: "ds-tree-row" }, [
        slots.default
          ? h("button", {
              type: "button",
              class: "ds-tree-toggle",
              "data-tree-toggle": "",
              "aria-expanded": props.expanded ? "true" : "false",
              "aria-label": props.expanded ? "收起" : "展开",
              title: props.expanded ? "收起" : "展开",
              "data-icon": "chevron",
              "data-size": "16",
              onClick: () => emit("update:expanded", !props.expanded),
            }, h(IconGlyph, { name: "chevron", size: 16 }))
          : h("span", { class: "ds-tree-toggle" }),
        h("button", {
          type: "button",
          class: cx("ds-tree-node", "ds-focus", props.class),
          "aria-selected": props.selected ? "true" : "false",
          onClick: () => emit("select"),
        }, [slots.icon?.(), props.label]),
      ]),
      slots.default ? h("div", { class: "ds-tree-children", hidden: !props.expanded }, slots.default?.()) : null,
    ]);
  },
});

export const Steps = defineComponent({
  name: "DsSteps",
  props: {
    steps: { type: Array, default: () => [] },
    current: { type: Number, default: 0 },
    status: { type: String, default: "running" },
    vertical: Boolean,
    class: String,
  },
  setup(props, { attrs }) {
    return () => h("div", {
      ...attrs,
      class: cx("ds-steps", props.vertical ? "ds-steps-v" : "ds-steps-h", props.class),
      "data-steps": "",
      "data-scenario": props.status,
    }, props.steps.map((s, i) => {
      let state = "todo";
      if (props.status === "done") state = i === props.steps.length - 1 ? "success" : "done";
      else if (i < props.current) state = "done";
      else if (i === props.current) {
        state = props.status === "failed" ? "failed" : props.status === "warning" ? "warning" : "active";
      }
      const ledKind = state === "done" ? "on" : state === "success" ? "success" : state === "active" ? "info" : state === "failed" ? "alert" : "off";
      const next = i < props.steps.length - 1
        ? (props.status === "done" ? (i + 1 === props.steps.length - 1 ? "success" : "done")
          : (i + 1 < props.current ? "done" : i + 1 === props.current ? (props.status === "failed" ? "failed" : "active") : "todo"))
        : null;
      const passed = i < props.steps.length - 1 && (state === "done" || state === "success") && next !== "todo";
      const clickable = state === "done" || state === "success";
      return h("div", { key: s.value ?? i, class: "ds-step" }, [
        h("div", { class: "ds-step-rail" }, [
          h(Led, { kind: ledKind }),
          i < props.steps.length - 1 ? h("span", { class: cx("ds-step-line", passed && "ds-passed"), "aria-hidden": "true" }) : null,
        ]),
        h("div", { class: "ds-step-body" }, [
          h("button", {
            type: "button",
            class: cx("ds-step-btn", "ds-focus", clickable && "ds-clickable"),
            disabled: !clickable,
          }, [
            h("span", { class: "ds-mono", style: { fontSize: "12px", color: "var(--textSecondary)", marginRight: "8px" } }, String(i + 1).padStart(2, "0")),
            h("span", { class: cx("ds-step-title", state === "todo" && "ds-todo") }, s.label ?? s),
          ]),
          h("div", { class: cx("ds-step-desc", state === "failed" && "ds-failed") },
            state === "failed" ? (s.failedDesc || "失败") : state === "warning" ? (s.warningDesc || "注意") : (s.description || "")),
        ]),
      ]);
    }));
  },
});

export const NumberInput = defineComponent({
  name: "DsNumberInput",
  props: {
    modelValue: { type: Number, default: 0 },
    min: Number,
    max: Number,
    step: { type: Number, default: 1 },
    disabled: Boolean,
    class: String,
  },
  emits: ["update:modelValue"],
  setup(props, { attrs, emit }) {
    function clamp(n) {
      let x = Number(n);
      if (Number.isNaN(x)) x = 0;
      if (props.min != null && x < props.min) x = props.min;
      if (props.max != null && x > props.max) x = props.max;
      return x;
    }
    return () => h("div", {
      ...attrs,
      class: cx("ds-num", props.disabled && "ds-disabled", props.class),
      "data-numfield": "",
      "data-min": props.min,
      "data-max": props.max,
      "data-step": props.step,
    }, [
      h("input", {
        class: "ds-focus",
        value: props.modelValue,
        disabled: props.disabled,
        inputmode: "numeric",
        onInput: (e) => emit("update:modelValue", clamp(e.target.value)),
      }),
      h("button", {
        type: "button",
        class: "ds-numbtn",
        "data-num-dec": "",
        disabled: props.disabled,
        "aria-label": "减少",
        title: "减少",
        "data-icon": "minus",
        "data-size": "18",
        onClick: () => emit("update:modelValue", clamp(Number(props.modelValue) - props.step)),
      }, h(IconGlyph, { name: "minus", size: 18 })),
      h("button", {
        type: "button",
        class: "ds-numbtn",
        "data-num-inc": "",
        disabled: props.disabled,
        "aria-label": "增加",
        title: "增加",
        "data-icon": "plus",
        "data-size": "18",
        onClick: () => emit("update:modelValue", clamp(Number(props.modelValue) + props.step)),
      }, h(IconGlyph, { name: "plus", size: 18 })),
    ]);
  },
});

export const TagInput = defineComponent({
  name: "DsTagInput",
  props: {
    modelValue: { type: Array, default: () => [] },
    placeholder: { type: String, default: "添加标签，回车确认" },
    class: String,
  },
  emits: ["update:modelValue"],
  setup(props, { attrs, emit }) {
    const text = ref("");
    function add(t) {
      const v = t.trim();
      if (!v || props.modelValue.includes(v)) return;
      emit("update:modelValue", [...props.modelValue, v]);
      text.value = "";
    }
    function remove(t) {
      emit("update:modelValue", props.modelValue.filter((x) => x !== t));
    }
    return () => h("div", { ...attrs, class: cx("ds-tagbox", props.class), "data-tagbox": "" }, [
      ...props.modelValue.map((t) => h("span", { key: t, class: "ds-tag ds-tag-neutral" }, [
        t,
        h("button", {
          type: "button",
          class: "ds-tag-x",
          "aria-label": "移除",
          title: "移除",
          "data-icon": "close",
          "data-size": "16",
          onClick: () => remove(t),
        }, h(IconGlyph, { name: "close", size: 16 })),
      ])),
      h("input", {
        class: "ds-focus",
        value: text.value,
        placeholder: props.placeholder,
        onInput: (e) => { text.value = e.target.value; },
        onKeydown: (e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            add(text.value.replace(/,/g, ""));
          } else if (e.key === "Backspace" && !text.value && props.modelValue.length) {
            remove(props.modelValue[props.modelValue.length - 1]);
          }
        },
      }),
    ]);
  },
});

export const OneTimeCode = defineComponent({
  name: "DsOneTimeCode",
  props: { length: { type: Number, default: 6 }, modelValue: { type: String, default: "" }, class: String },
  emits: ["update:modelValue", "complete"],
  setup(props, { attrs, emit }) {
    const refs = ref([]);
    const gapAt = Math.floor(props.length / 2);
    function updateAt(i, ch) {
      const arr = String(props.modelValue).padEnd(props.length, " ").split("");
      arr[i] = ch;
      const next = arr.join("").replace(/ /g, "").slice(0, props.length);
      emit("update:modelValue", next);
      if (next.length === props.length) emit("complete", next);
    }
    return () => {
      const cells = [];
      for (let i = 0; i < props.length; i++) {
        if (i === gapAt) cells.push(h("span", { key: "gap", class: "ds-otp-gap", "aria-hidden": "true" }));
        cells.push(h("input", {
          key: i,
          ref: (el) => { refs.value[i] = el; },
          class: "ds-otp ds-focus",
          inputmode: "numeric",
          maxlength: 1,
          value: (String(props.modelValue)[i] || "").trim(),
          onInput: (e) => {
            const d = e.target.value.replace(/\D/g, "").slice(-1);
            updateAt(i, d);
            if (d && refs.value[i + 1]) refs.value[i + 1].focus();
          },
          onKeydown: (e) => {
            if (e.key === "Backspace" && !(String(props.modelValue)[i] || "").trim() && refs.value[i - 1]) {
              refs.value[i - 1].focus();
            }
          },
        }));
      }
      return h("div", { ...attrs, class: props.class, "data-otp": "" }, [
        h("div", { class: "ds-otp-row" }, cells),
      ]);
    };
  },
});

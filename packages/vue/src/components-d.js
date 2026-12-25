import { defineComponent, h, ref, computed, onMounted, onBeforeUnmount, watch } from "vue";
import { cx } from "./utils.js";
import { Led } from "./Led.js";
import { IconGlyph } from "./glyph.js";
import { CHART_INNER_HTML } from "../../chart-markup.js";
import {
  mountDatePicker, mountTimePicker, mountCommandPalette, mountCodeBlock,
  mountChart, mountStreamingText, mountUpload, mountComposer, mountApproval,
} from "../../../src/components/interactions.js";
import { mountTerminal } from "../../../src/components/terminal.js";

export const DatePicker = defineComponent({
  name: "DsDatePicker",
  props: { mode: { type: String, default: "single" }, placeholder: { type: String, default: "选择日期" }, class: String },
  setup(props, { attrs }) {
    const root = ref(null);
    let api = null;
    onMounted(() => { api = mountDatePicker(root.value); });
    onBeforeUnmount(() => api?.destroy?.());
    return () => h("div", {
      ...attrs,
      ref: root,
      class: cx("ds-date", props.class),
      "data-datepicker": "",
      "data-mode": props.mode,
    }, [
      h("button", {
        type: "button",
        class: "ds-date-trigger ds-focus",
        "aria-expanded": "false",
      }, h("span", { "data-date-value": "", class: "ds-ph" }, props.placeholder), h(IconGlyph, { name: "calendar", size: 16 })),
      h("div", { class: "ds-date-panel", hidden: true }, [
        h("div", { class: "ds-date-month" }, [
          h("button", {
            type: "button",
            class: "ds-iconbtn ds-focus",
            "data-date-shift": "-1",
            "aria-label": "上个月",
            title: "上个月",
            "data-icon": "chevron",
            "data-size": "18",
          }, h(IconGlyph, { name: "chevron", size: 18, rotate: 90 })),
          h("span", { class: "ds-date-month-label" }),
          h("button", {
            type: "button",
            class: "ds-iconbtn ds-focus",
            "data-date-shift": "1",
            "aria-label": "下个月",
            title: "下个月",
            "data-icon": "chevron",
            "data-size": "18",
          }, h(IconGlyph, { name: "chevron", size: 18, rotate: -90 })),
        ]),
        h("div", { class: "ds-date-week" }, ["一", "二", "三", "四", "五", "六", "日"].map((d) => h("span", { key: d }, d))),
        h("div", { class: "ds-date-grid" }),
      ]),
      h("div", { class: "ds-date-hint" }, props.mode === "range" ? "范围：端点主色，中间 selected" : "周一起 · 选中为主色块 · 今天亮灯"),
    ]);
  },
});

export const TimePicker = defineComponent({
  name: "DsTimePicker",
  props: { value: { type: String, default: "14:30" }, class: String },
  setup(props, { attrs }) {
    const root = ref(null);
    let api = null;
    onMounted(() => { api = mountTimePicker(root.value); });
    onBeforeUnmount(() => api?.destroy?.());
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const minutes = Array.from({ length: 12 }, (_, i) => i * 5);
    return () => h("div", {
      ...attrs,
      ref: root,
      class: cx("ds-time", props.class),
      "data-timepicker": "",
    }, [
      h("button", { type: "button", class: "ds-time-trigger ds-focus", "aria-expanded": "false" },
        h("span", { "data-time-value": "" }, props.value), h(IconGlyph, { name: "clock", size: 16 })),
      h("div", { class: "ds-time-panel", hidden: true }, [
        h("div", { class: "ds-time-col ds-noscroll" },
          hours.map((hh) => h("button", {
            key: "h" + hh,
            type: "button",
            class: "ds-topt ds-focus",
            "data-hour": String(hh),
          }, String(hh).padStart(2, "0")))),
        h("div", { class: "ds-time-col ds-noscroll" },
          minutes.map((mm) => h("button", {
            key: "m" + mm,
            type: "button",
            class: "ds-topt ds-focus",
            "data-minute": String(mm),
          }, String(mm).padStart(2, "0")))),
      ]),
    ]);
  },
});

export const CommandPalette = defineComponent({
  name: "DsCommandPalette",
  props: {
    open: Boolean,
    modelValue: Boolean,
    items: { type: Array, default: () => [] },
    placeholder: { type: String, default: "搜索命令…" },
    class: String,
  },
  emits: ["update:open", "update:modelValue"],
  setup(props, { attrs, emit }) {
    const host = ref(null);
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
    let api = null;
    onMounted(() => { api = mountCommandPalette(host.value); });
    onBeforeUnmount(() => api?.destroy?.());
    watch(isOpen, (v) => {
      const panel = host.value?.querySelector(".ds-cmd-panel");
      if (panel) panel.hidden = !v;
    });
    return () => h("div", {
      ...attrs,
      ref: host,
      class: cx("ds-cmd-host", props.class),
      "data-command": "",
    }, [
      h("button", {
        type: "button",
        class: "ds-btn ds-btn-secondary ds-focus",
        "data-cmd-open": "",
        onClick: () => setOpen(true),
      }, "打开命令面板"),
      h("div", {
        class: "ds-cmd-panel",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "命令面板",
        hidden: !isOpen.value,
      }, [
        h("input", { class: "ds-cmd-search ds-focus", placeholder: props.placeholder }),
        h("div", { class: "ds-cmd-list" },
          props.items.map((it, i) => h("button", {
            key: it.value ?? it.label,
            type: "button",
            class: "ds-cmd ds-focus",
            "aria-selected": i === 0 ? "true" : "false",
            onClick: () => { it.onSelect?.(); setOpen(false); },
          }, [h(IconGlyph, { name: "search", size: 16 }), h("span", null, it.label)]))),
        h("div", { "data-cmd-empty": "", hidden: true }, "无匹配结果"),
      ]),
    ]);
  },
});

export const Upload = defineComponent({
  name: "DsUpload",
  props: { class: String },
  emits: ["files"],
  setup(props, { slots, attrs, emit }) {
    const root = ref(null);
    let api = null;
    onMounted(() => { api = mountUpload(root.value); });
    onBeforeUnmount(() => api?.destroy?.());
    return () => h("div", {
      ...attrs,
      ref: root,
      class: cx("ds-upload", props.class),
      "data-upload": "",
    }, [
      h("div", { class: "ds-drop", role: "button", tabindex: 0 }, [
        h(IconGlyph, { name: "upload", size: 20 }),
        h("div", null, "点击或拖入文件"),
        h("div", null, "支持任意类型，仅作参照演示"),
        slots.default?.(),
      ]),
      h("input", {
        type: "file",
        hidden: true,
        multiple: true,
        onChange: (e) => emit("files", e.target.files),
      }),
      h("div", { class: "ds-upload-list" }),
    ]);
  },
});

export const Composer = defineComponent({
  name: "DsComposer",
  props: { modelValue: { type: String, default: "" }, placeholder: { type: String, default: "输入消息，Enter 发送" }, class: String },
  emits: ["update:modelValue", "submit"],
  setup(props, { attrs, emit }) {
    const root = ref(null);
    let api = null;
    onMounted(() => { api = mountComposer(root.value); });
    onBeforeUnmount(() => api?.destroy?.());
    return () => h("div", {
      ...attrs,
      ref: root,
      class: cx("ds-composer-wrap", props.class),
      "data-composer": "",
    }, [
      h("div", { class: "ds-composer" }, [
        h("textarea", {
          rows: 2,
          placeholder: props.placeholder,
          value: props.modelValue,
          onInput: (e) => emit("update:modelValue", e.target.value),
          onKeydown: (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              emit("submit", props.modelValue);
            }
          },
        }),
        h("div", { class: "ds-composer-actions" }, [
          h("button", {
            type: "button",
            class: "ds-round ds-focus",
            "data-composer-more": "",
            "aria-label": "更多",
            title: "更多",
            "data-icon": "plus",
          }, h(IconGlyph, { name: "plus" })),
          h("button", {
            type: "button",
            class: "ds-round ds-focus",
            "aria-label": "提及",
            title: "提及",
            "data-icon": "at",
          }, h(IconGlyph, { name: "at" })),
          h("span", { style: { flex: 1 } }),
          h("button", {
            type: "button",
            class: "ds-btn ds-btn-primary ds-focus",
            onClick: () => emit("submit", props.modelValue),
          }, "发送"),
        ]),
        h("div", { class: "ds-composer-menu", hidden: true }, [
          h("button", { type: "button", class: "ds-option ds-focus" }, "上传文件"),
          h("button", { type: "button", class: "ds-option ds-focus" }, "插入代码"),
          h("button", { type: "button", class: "ds-option ds-focus" }, "粘贴截图"),
        ]),
      ]),
    ]);
  },
});

export const ApprovalCard = defineComponent({
  name: "DsApprovalCard",
  props: { title: { type: String, default: "等待批准" }, description: String, class: String },
  emits: ["approve", "reject"],
  setup(props, { attrs, emit }) {
    const root = ref(null);
    let api = null;
    onMounted(() => { api = mountApproval(root.value); });
    onBeforeUnmount(() => api?.destroy?.());
    return () => h("div", {
      ...attrs,
      ref: root,
      class: cx("ds-approval", props.class),
      "data-approval": "",
    }, [
      h("div", { class: "ds-approval-head" }, [
        h(Led, { kind: "off" }),
        h("span", { class: "ds-approval-title", "data-approval-label": "" }, props.title),
        h("span", {
          class: "ds-led ds-led-off",
          "data-approval-status": "",
          "aria-hidden": "true",
          hidden: true,
        }),
      ]),
      props.description ? h("div", { class: "ds-approval-body" }, props.description) : null,
      h("div", { class: "ds-approval-actions" }, [
        h("button", {
          type: "button",
          class: "ds-btn ds-btn-primary ds-focus",
          "data-approval-ok": "",
          onClick: () => emit("approve"),
        }, "批准"),
        h("button", {
          type: "button",
          class: "ds-btn ds-btn-secondary ds-focus",
          "data-approval-no": "",
          onClick: () => emit("reject"),
        }, "拒绝"),
      ]),
    ]);
  },
});

export const CodeBlock = defineComponent({
  name: "DsCodeBlock",
  props: { code: { type: String, default: "" }, language: String, class: String },
  setup(props, { attrs }) {
    const root = ref(null);
    let api = null;
    onMounted(() => { api = mountCodeBlock(root.value); });
    onBeforeUnmount(() => api?.destroy?.());
    watch(() => props.code, () => {
      api?.destroy?.();
      api = mountCodeBlock(root.value);
    });
    return () => {
      const lines = String(props.code).split("\n");
      return h("div", {
        ...attrs,
        ref: root,
        class: cx("ds-code-block", props.class),
        "data-code-block": "",
      }, [
        h("div", { class: "ds-code-head" }, [
          props.language ? h("span", { class: "ds-code ds-code-name" }, props.language) : null,
          h("button", {
            type: "button",
            class: "ds-code ds-code-copy ds-focus",
            "data-copy": "",
          }, "复制"),
        ]),
        h("div", { class: "ds-code-body", "data-code-lines": "" },
          lines.map((line, i) => h("div", { key: i, class: "ds-code-line" }, [
            h("span", { class: "ds-code ds-code-ln" }, String(i + 1)),
            h("span", { class: "ds-code ds-code-src" }, line),
          ]))),
      ]);
    };
  },
});

export const Chart = defineComponent({
  name: "DsChart",
  props: { class: String },
  setup(props, { slots, attrs }) {
    const root = ref(null);
    let api = null;
    onMounted(() => { api = mountChart(root.value); });
    onBeforeUnmount(() => api?.destroy?.());
    return () => {
      const custom = slots.default?.();
      if (custom && custom.length) {
        return h("div", { ...attrs, ref: root, class: cx("ds-chart", props.class), "data-chart": "" }, custom);
      }
      return h("div", {
        ...attrs,
        ref: root,
        class: cx("ds-chart", props.class),
        "data-chart": "",
        innerHTML: CHART_INNER_HTML,
      });
    };
  },
});

export const StreamingText = defineComponent({
  name: "DsStreamingText",
  props: { segments: { type: Array, default: () => [] }, intervalMs: { type: Number, default: 650 }, class: String },
  setup(props, { attrs }) {
    const root = ref(null);
    let api = null;
    onMounted(() => {
      if (props.segments.length) api = mountStreamingText(root.value, props.segments, { intervalMs: props.intervalMs });
    });
    onBeforeUnmount(() => api?.destroy?.());
    return () => h("div", { ...attrs, ref: root, class: cx("ds-stream", props.class), "data-stream": "" },
      h("span", { "data-stream-text": "" }));
  },
});

export const ThinkingTrace = defineComponent({
  name: "DsThinkingTrace",
  props: {
    title: { type: String, default: "思考过程" },
    open: { type: Boolean, default: undefined },
    modelValue: { type: Boolean, default: undefined },
    class: String,
  },
  emits: ["update:open", "update:modelValue"],
  setup(props, { slots, attrs, emit }) {
    const inner = ref(true);
    const isOpen = computed(() => (
      props.modelValue !== undefined ? props.modelValue
        : (props.open !== undefined ? props.open : inner.value)
    ));
    function setOpen(v) {
      inner.value = v;
      emit("update:open", v);
      emit("update:modelValue", v);
    }
    return () => h("div", { ...attrs, class: cx("ds-trace", props.class), "data-trace": "" }, [
      h("button", {
        type: "button",
        class: "ds-trace-head ds-focus",
        "aria-expanded": isOpen.value ? "true" : "false",
        onClick: () => setOpen(!isOpen.value),
      }, [h(Led, { kind: "info" }), h("span", null, props.title), h("span", { class: "ds-acc-caret", "data-icon": "chevron", "data-size": "18", "aria-hidden": "true" }, h(IconGlyph, { name: "chevron", size: 18 }))]),
      h("div", { class: "ds-trace-body", hidden: !isOpen.value }, slots.default?.()),
    ]);
  },
});

export const MessageBubble = defineComponent({
  name: "DsMessageBubble",
  props: { role: { type: String, default: "other" }, meta: String, class: String },
  setup(props, { slots, attrs }) {
    return () => {
      if (props.role === "system") {
        return h("div", { ...attrs, class: cx("ds-msg-system", props.class) }, slots.default?.());
      }
      return h("div", {
        ...attrs,
        class: cx("ds-msg", props.role === "user" ? "ds-msg-user" : "ds-msg-other", props.class),
      }, [
        props.role !== "user" ? h("span", { class: "ds-msg-side" }, h(Led, { kind: "info" })) : null,
        h("div", null, [
          h("div", { class: "ds-bubble" }, slots.default?.()),
          props.meta ? h("div", { class: "ds-msg-meta" }, props.meta) : null,
        ]),
      ]);
    };
  },
});

export const Terminal = defineComponent({
  name: "DsTerminal",
  props: {
    title: { type: String, default: "build.log" },
    state: { type: String, default: "running" },
    follow: { type: Boolean, default: true },
    class: String,
  },
  setup(props, { slots, attrs, expose }) {
    const root = ref(null);
    let api = null;
    onMounted(() => { api = mountTerminal(root.value); });
    onBeforeUnmount(() => api?.destroy?.());
    watch(() => props.state, (s) => api?.setState?.(s));
    expose({
      append: (...a) => api?.append?.(...a),
      setState: (...a) => api?.setState?.(...a),
      clear: () => api?.clear?.(),
    });
    return () => h("div", {
      ...attrs,
      ref: root,
      class: cx("ds-term", props.class),
      "data-term": "",
      "data-state": props.state,
      "data-follow": props.follow ? "on" : "off",
    }, [
      h("div", { class: "ds-term-head" }, [
        h(IconGlyph, { name: "terminal", size: 18 }), h("span", { class: "ds-term-title" }, props.title),
        h("span", { class: "ds-term-state" }, [
          h(Led, { kind: props.state === "running" ? "info" : props.state === "done" ? "success" : props.state === "error" ? "alert" : "off" }),
          h("span", { "data-term-state-text": "" }, props.state),
        ]),
        h("span", { class: "ds-term-spacer" }),
        h("div", { class: "ds-term-actions" }, [
          h("button", {
            type: "button",
            class: "ds-term-follow ds-focus",
            "data-term-follow": "",
            "aria-pressed": props.follow ? "true" : "false",
          }, "跟随最新"),
          h("button", {
            type: "button",
            class: "ds-iconbtn ds-focus",
            "data-term-stop": "",
            "aria-label": "停止",
            title: "停止",
            "data-icon": "square",
          }, h(IconGlyph, { name: "square" })),
          h("button", {
            type: "button",
            class: "ds-iconbtn ds-focus",
            "data-term-download": "",
            "aria-label": "下载日志",
            title: "下载日志",
            "data-icon": "download",
          }, h(IconGlyph, { name: "download" })),
        ]),
      ]),
      h("div", {
        class: "ds-term-body",
        role: "log",
        "aria-live": "polite",
        "data-term-body": "",
      }, h("div", { "data-term-lines": "" }, slots.default?.())),
    ]);
  },
});

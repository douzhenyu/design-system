import { defineComponent, h, ref, computed, onMounted, onBeforeUnmount, watch } from "vue";
import { cx } from "./utils.js";
import { Led, Tag } from "./Led.js";
import { IconGlyph } from "./glyph.js";
import { mountSlider } from "../../../src/components/slider.js";

const CHECK_SVG = () => h("svg", { width: 14, height: 14, viewBox: "0 0 14 14", "aria-hidden": "true" },
  h("path", { d: "M3 7.3l2.6 2.6L11 4.4", fill: "none", stroke: "currentColor", "stroke-width": 1.8, "stroke-linecap": "round", "stroke-linejoin": "round" }));

export const Button = defineComponent({
  name: "DsButton",
  props: { variant: { type: String, default: "primary" }, loading: Boolean, disabled: Boolean, type: { type: String, default: "button" }, class: String },
  setup(props, { slots, attrs }) {
    return () => h("button", {
      ...attrs,
      type: props.type,
      disabled: props.disabled || props.loading || undefined,
      class: cx("ds-btn", "ds-btn-" + props.variant, props.loading && "ds-btn-loading", "ds-focus", props.class),
    }, [props.loading ? h("span", { class: "ds-spin" }) : null, slots.default?.()]);
  },
});

export const Input = defineComponent({
  name: "DsInput",
  props: { error: Boolean, class: String, modelValue: [String, Number], type: { type: String, default: "text" } },
  emits: ["update:modelValue"],
  setup(props, { attrs, emit }) {
    return () => h("input", {
      ...attrs,
      type: props.type,
      class: cx("ds-input", "ds-focus", props.error && "ds-error", props.class),
      value: props.modelValue ?? attrs.value,
      onInput: (e) => emit("update:modelValue", e.target.value),
    });
  },
});

export const Field = defineComponent({
  name: "DsField",
  props: { label: String, hint: String, error: [String, Boolean], class: String },
  setup(props, { slots, attrs }) {
    return () => h("label", { ...attrs, class: cx("ds-field", props.class) }, [
      props.label ? h("span", null, props.label) : null,
      slots.default?.(),
      (props.hint || props.error) ? h("div", { class: cx("ds-hint", props.error && "ds-error") }, typeof props.error === "string" ? props.error : props.hint) : null,
    ]);
  },
});

export const Textarea = defineComponent({
  name: "DsTextarea",
  props: { error: Boolean, class: String, modelValue: String },
  emits: ["update:modelValue"],
  setup(props, { attrs, emit }) {
    return () => h("textarea", {
      ...attrs,
      class: cx("ds-textarea", "ds-focus", props.error && "ds-error", props.class),
      value: props.modelValue,
      onInput: (e) => emit("update:modelValue", e.target.value),
    });
  },
});

export const Card = defineComponent({
  name: "DsCard",
  props: { pressed: Boolean, class: String, as: { type: String, default: "button" } },
  emits: ["update:pressed"],
  setup(props, { slots, attrs, emit }) {
    const inner = ref(false);
    const val = computed(() => (props.pressed !== undefined ? props.pressed : inner.value));
    return () => h(props.as, {
      ...attrs,
      type: props.as === "button" ? "button" : undefined,
      class: cx("ds-card", "ds-focus", props.class),
      "aria-pressed": props.as === "button" ? (val.value ? "true" : "false") : undefined,
      onClick: () => {
        const next = !val.value;
        inner.value = next;
        emit("update:pressed", next);
      },
    }, slots.default?.());
  },
});

export const Badge = defineComponent({
  name: "DsBadge",
  props: {
    tone: { type: String, default: "neutral" },
    glow: Boolean,
    led: String,
    class: String,
  },
  emits: ["close"],
  setup(props, { slots, attrs, emit }) {
    return () => {
      const ledKind = props.led || (props.tone === "success" ? "success" : props.tone === "info" ? "info" : props.tone === "danger" ? "alert" : null);
      const doGlow = props.glow !== undefined ? props.glow : (props.tone === "success" || props.tone === "info" || props.tone === "danger");
      return h("span", {
        ...attrs,
        class: cx(
          "ds-tag",
          props.tone && "ds-tag-" + props.tone,
          doGlow && "ds-cglow",
          doGlow && props.tone && props.tone !== "neutral" && "ds-cglow-" + props.tone,
          props.class,
        ),
      }, [
        ledKind ? h(Led, { kind: ledKind }) : null,
        slots.default?.(),
        slots.close || attrs.onClose
          ? h("button", {
              type: "button",
              class: "ds-tag-x",
              "aria-label": "关闭",
              title: "关闭",
              "data-icon": "close",
              "data-size": "16",
              onClick: () => emit("close"),
            }, h(IconGlyph, { name: "close", size: 16 }))
          : null,
      ]);
    };
  },
});

export const Avatar = defineComponent({
  name: "DsAvatar",
  props: { name: String, src: String, size: String, class: String },
  setup(props, { attrs }) {
    return () => h("span", {
      ...attrs,
      class: cx("ds-avatar", props.size && "ds-avatar-" + props.size, props.class),
      title: props.name,
    }, props.src ? h("img", { src: props.src, alt: props.name || "" }) : (props.name || "?").trim().slice(0, 2));
  },
});

export const Progress = defineComponent({
  name: "DsProgress",
  props: { value: { type: Number, default: 0 }, max: { type: Number, default: 12 }, count: Number, class: String },
  setup(props, { attrs }) {
    return () => {
      const total = props.count ?? props.max ?? 12;
      const lit = Math.max(0, Math.min(total, Math.round(Number(props.value))));
      const leds = [];
      for (let i = 0; i < total; i++) leds.push(h(Led, { key: i, kind: i < lit ? "on" : "off" }));
      return h("div", {
        ...attrs,
        class: cx("ds-progress-row", props.class),
        role: "progressbar",
        "aria-valuenow": lit,
        "aria-valuemin": 0,
        "aria-valuemax": total,
      }, [
        h("span", { class: "ds-led-strip" }, leds),
        h("span", { class: "ds-mono", style: { fontSize: "12px" } }, lit + "/" + total),
      ]);
    };
  },
});

export const EmptyState = defineComponent({
  name: "DsEmptyState",
  props: { title: String, description: String, class: String },
  setup(props, { slots, attrs }) {
    return () => h("div", { ...attrs, class: cx("ds-empty", props.class) }, [
      h(Led, { kind: "off" }),
      props.title ? h("div", { class: "ds-empty-title" }, props.title) : null,
      props.description ? h("div", null, props.description) : null,
      slots.action?.() || slots.default?.(),
    ]);
  },
});

export const Switch = defineComponent({
  name: "DsSwitch",
  props: { modelValue: Boolean, disabled: Boolean, class: String },
  emits: ["update:modelValue"],
  setup(props, { attrs, emit }) {
    return () => h("button", {
      ...attrs,
      type: "button",
      role: "switch",
      disabled: props.disabled,
      "aria-checked": props.modelValue ? "true" : "false",
      class: cx("ds-switch", "ds-focus", props.class),
      onClick: () => { if (!props.disabled) emit("update:modelValue", !props.modelValue); },
    });
  },
});

export const Checkbox = defineComponent({
  name: "DsCheckbox",
  props: { modelValue: Boolean, indeterminate: Boolean, disabled: Boolean, class: String },
  emits: ["update:modelValue"],
  setup(props, { attrs, emit }) {
    return () => h("button", {
      ...attrs,
      type: "button",
      role: "checkbox",
      disabled: props.disabled,
      "aria-checked": props.indeterminate ? "mixed" : props.modelValue ? "true" : "false",
      class: cx("ds-check", "ds-focus", props.class),
      onClick: () => { if (!props.disabled) emit("update:modelValue", !props.modelValue); },
    }, props.modelValue && !props.indeterminate ? CHECK_SVG() : null);
  },
});

export const Radio = defineComponent({
  name: "DsRadio",
  props: { checked: Boolean, disabled: Boolean, class: String, value: [String, Number] },
  setup(props, { attrs }) {
    return () => h("button", {
      ...attrs,
      type: "button",
      role: "radio",
      disabled: props.disabled,
      "data-value": props.value,
      "aria-checked": props.checked ? "true" : "false",
      class: cx("ds-radio", "ds-focus", props.class),
    });
  },
});

export const RadioGroup = defineComponent({
  name: "DsRadioGroup",
  props: { modelValue: [String, Number], class: String },
  emits: ["update:modelValue"],
  setup(props, { slots, attrs, emit }) {
    return () => h("div", {
      ...attrs,
      class: cx("ds-radio-group", props.class),
      role: "radiogroup",
      onClick: (e) => {
        const btn = e.target.closest?.(".ds-radio");
        if (!btn || btn.disabled) return;
        const v = btn.getAttribute("data-value");
        if (v != null) emit("update:modelValue", v);
      },
    }, slots.default?.({ value: props.modelValue }));
  },
});

export const Slider = defineComponent({
  name: "DsSlider",
  props: {
    modelValue: Number,
    defaultValue: { type: Number, default: 40 },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    disabled: Boolean,
    showValue: { type: Boolean, default: true },
    class: String,
  },
  emits: ["update:modelValue", "change"],
  setup(props, { attrs, emit }) {
    const root = ref(null);
    const inner = ref(props.defaultValue);
    const val = computed(() => (props.modelValue !== undefined ? props.modelValue : inner.value));
    let api = null;
    onMounted(() => {
      api = mountSlider(root.value, {
        value: val.value,
        min: props.min,
        max: props.max,
        disabled: !!props.disabled,
        onChange: (v) => {
          inner.value = v;
          emit("update:modelValue", v);
          emit("change", v);
        },
      });
    });
    onBeforeUnmount(() => { api?.destroy?.(); api = null; });
    watch(() => props.modelValue, (v) => { if (v !== undefined) api?.setValue?.(v, false); });
    return () => h("div", {
      ...attrs,
      ref: root,
      class: cx("ds-slider", props.disabled && "ds-disabled", props.class),
      "data-slider-root": "",
    }, [
      h("div", { class: "ds-slider-track", "data-slider-track": "" }, [
        h("div", { class: "ds-slider-rail" }),
        h("div", { class: "ds-slider-fill", "data-slider-fill": "" }),
        h("button", {
          type: "button",
          class: "ds-slider-thumb ds-focus",
          "data-slider-thumb": "",
          role: "slider",
          "aria-valuemin": props.min,
          "aria-valuemax": props.max,
          "aria-valuenow": val.value,
          disabled: props.disabled || undefined,
        }),
      ]),
      props.showValue ? h("div", { class: "ds-slider-value", "data-slider-value": "" }, val.value + "%") : null,
    ]);
  },
});

export { Tag };

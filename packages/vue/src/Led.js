import { defineComponent, h } from "vue";
import { cx } from "./utils.js";

const KINDS = new Set(["on", "off", "success", "info", "alert", "warn"]);

export const Led = defineComponent({
  name: "DsLed",
  props: { kind: { type: String, default: "off" }, class: String },
  setup(props, { attrs }) {
    return () => h("span", {
      ...attrs,
      class: cx("ds-led", "ds-led-" + (KINDS.has(props.kind) ? props.kind : "off"), props.class),
      "aria-hidden": "true",
    });
  },
});

export const LedStrip = defineComponent({
  name: "DsLedStrip",
  props: {
    lit: { type: Number, default: 0 },
    count: { type: Number, default: 12 },
    currentKind: String,
    class: String,
  },
  setup(props, { attrs }) {
    return () => {
      const kids = [];
      for (let i = 0; i < props.count; i++) {
        let k = "off";
        if (i < props.lit) k = "on";
        if (props.currentKind && i === props.lit) k = props.currentKind;
        kids.push(h(Led, { key: i, kind: k }));
      }
      return h("span", { ...attrs, class: cx("ds-led-strip", props.class) }, kids);
    };
  },
});

export const Tag = defineComponent({
  name: "DsTag",
  props: { tone: String, glow: Boolean, led: String, class: String },
  setup(props, { slots, attrs }) {
    return () => h("span", {
      ...attrs,
      class: cx("ds-tag", props.tone && "ds-tag-" + props.tone, props.glow && "ds-cglow", props.glow && props.tone && "ds-cglow-" + props.tone, props.class),
    }, [props.led ? h(Led, { kind: props.led }) : null, slots.default?.()]);
  },
});

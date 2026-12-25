import { defineComponent, h } from "vue";
import { cx } from "./utils.js";

export const DsProvider = defineComponent({
  name: "DsProvider",
  props: {
    theme: String,
    reduced: Boolean,
    as: { type: String, default: "div" },
    class: String,
  },
  setup(props, { slots, attrs }) {
    return () => h(props.as || "div", {
      ...attrs,
      class: cx("ds", props.reduced && "ds-reduced", props.class),
      "data-theme": props.theme === "light" ? "light" : undefined,
    }, slots.default?.());
  },
});

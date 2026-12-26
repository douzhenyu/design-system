import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { mountKuro } from "../../../src/components/kuro.js";
import { cx } from "./utils.js";

export const Kuro = defineComponent({
  name: "DsKuro",
  props: {
    status: { type: String, default: "idle" },
    pose: { type: String, default: null },
    size: { type: [Number, String], default: 160 },
    showRig: { type: Boolean, default: false },
    interactive: { type: Boolean, default: true },
    reducedMotion: { type: Boolean, default: undefined },
    ariaLabel: { type: String, default: "Kuro 角色" },
    class: String,
  },
  setup(props, { attrs }) {
    const host = ref(null);
    let api = null;
    onMounted(() => {
      if (!host.value) return;
      api = mountKuro(host.value, {
        status: props.status,
        pose: props.pose,
        size: props.size,
        showRig: props.showRig,
        interactive: props.interactive,
        reducedMotion: props.reducedMotion,
        ariaLabel: props.ariaLabel,
      });
    });
    onBeforeUnmount(() => {
      api?.destroy?.();
      api = null;
    });
    watch(() => [props.status, props.pose], ([s, p]) => {
      if (p) api?.setPose(p);
      else if (s) api?.setStatus(s);
    });
    watch(() => props.showRig, (v) => api?.setShowRig(v));
    watch(() => props.size, (v) => api?.setSize(v));
    watch(() => props.reducedMotion, (v) => api?.setReducedMotion(v));
    return () => h("div", { ...attrs, ref: host, class: cx("ds-kuro", props.class) });
  },
});

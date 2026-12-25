import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { icon as makeIcon, ICON_SWAP } from "../../../src/components/icons.js";
import { playIconMotion, swapIcon, toggleIconSwap, mountIconMotion } from "../../../src/components/icon-motion.js";
import { cx } from "./utils.js";

const VALID = new Set([16, 18, 20]);

export const Icon = defineComponent({
  name: "DsIcon",
  props: {
    name: { type: String, required: true },
    size: { type: [Number, String], default: 18 },
    title: String,
    swapTarget: String,
    playOnFocus: { type: Boolean, default: true },
    class: String,
  },
  setup(props, { expose }) {
    const host = ref(null);
    let svg = null;
    function mount() {
      const el = host.value;
      if (!el || !props.name) return;
      el.replaceChildren();
      const s = VALID.has(Number(props.size)) ? Number(props.size) : 18;
      svg = makeIcon(props.name, s);
      if (!svg) return;
      if (props.class) svg.classList.add(...props.class.split(/\s+/).filter(Boolean));
      if (props.title) svg.setAttribute("aria-label", props.title);
      const swap = props.swapTarget || ICON_SWAP[props.name];
      if (swap) svg.dataset.swapTarget = swap;
      el.appendChild(svg);
      if (props.playOnFocus) svg.addEventListener("focus", onFocus);
    }
    function onFocus() { if (svg) playIconMotion(svg); }
    function unmount() {
      if (svg && props.playOnFocus) svg.removeEventListener("focus", onFocus);
      host.value?.replaceChildren();
      svg = null;
    }
    onMounted(mount);
    onBeforeUnmount(unmount);
    watch(() => [props.name, props.size, props.class, props.title, props.swapTarget], () => { unmount(); mount(); });
    expose({
      play: () => svg && playIconMotion(svg),
      swap: (t, o) => svg && swapIcon(svg, t, o),
      toggleSwap: () => svg && toggleIconSwap(svg),
      el: () => svg,
    });
    return () => h("span", {
      ref: host,
      class: cx("ds-icon-host", props.class),
      "data-icon": props.name,
      "data-size": String(VALID.has(Number(props.size)) ? Number(props.size) : 18),
      style: { display: "inline-flex", lineHeight: 0 },
    });
  },
});

export function useIconMotion(rootRef) {
  let api = null;
  let scoped = false;
  onMounted(() => {
    const root = rootRef?.value;
    if (!root || root === document || root === document.documentElement) {
      mountIconMotion();
      scoped = false;
      return;
    }
    api = mountIconMotion(root);
    scoped = true;
  });
  onBeforeUnmount(() => {
    if (scoped) api?.destroy?.();
    api = null;
  });
}

export { playIconMotion, swapIcon, toggleIconSwap, ICON_SWAP };
